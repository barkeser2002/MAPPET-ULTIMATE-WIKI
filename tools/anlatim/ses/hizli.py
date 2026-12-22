"""VoxCPM2'yi CPU'da hızlandırır: dikkat yalnız dolu önbelleğe bakar (sonuç aynı, 8192'lik boş kuyruk okunmaz)."""
import torch, voxcpm.modules.minicpm4.model as M
A=[c for c in vars(M).values() if isinstance(c,type) and c.__module__==M.__name__ and hasattr(c,'forward_step') and 'Attention' in c.__name__][0]
def fs(self,h,position_emb,position_id,kv_cache):
    b,_=h.size(); hd=self.head_dim
    q=self.q_proj(h).view(b,1,self.num_heads,hd).transpose(1,2)
    k=self.k_proj(h).view(b,1,self.num_key_value_heads,hd).transpose(1,2)
    v=self.v_proj(h).view(b,1,self.num_key_value_heads,hd).transpose(1,2)
    if position_emb is not None: q,k=M.apply_rotary_pos_emb(q,k,*position_emb)
    K,V=kv_cache; p=int(position_id)
    K[:,:,p,:]=k.squeeze(2); V[:,:,p,:]=v.squeeze(2)
    o=torch.nn.functional.scaled_dot_product_attention(q.contiguous(),K[:,:,:p+1],V[:,:,:p+1],enable_gqa=True)
    return self.o_proj(o.transpose(1,2).reshape(b,self.num_heads*hd))
A.forward_step=lambda self,hidden_states,position_emb,position_id,kv_cache: fs(self,hidden_states,position_emb,position_id,kv_cache)
from voxcpm import VoxCPM
SURUM='7936080b41163874f38610f46f438e2c0757f9fd' # bütün derslerde aynı ses için sabit
def bf16():
    try: return 'bf16' in open('/proc/cpuinfo').read()
    except OSError: return True
def yukle(th=4):
    torch.set_num_threads(th)
    if not bf16():   # bfloat16 bilmeyen işlemcide float32 iki kat hızlı (GitHub makinelerinin bir kısmı böyle)
        import voxcpm.model.voxcpm2 as V; V.pick_runtime_dtype=lambda cihaz,d:'float32'
    from huggingface_hub import snapshot_download
    return VoxCPM.from_pretrained(snapshot_download("openbmb/VoxCPM2",revision=SURUM),load_denoiser=False,optimize=False)

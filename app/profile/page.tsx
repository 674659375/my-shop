'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [wechat, setWechat] = useState('')
  const [alipay, setAlipay] = useState('')
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)

      let { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      
      if (!prof) {
        const newCode = Math.random().toString(36).slice(2, 8).toUpperCase()
        const { data: newProf } = await supabase.from('profiles').insert({ 
          id: user.id, 
          invite_code: newCode 
        }).select().single()
        prof = newProf
      }

      if (prof) {
        setProfile(prof)
        setWechat(prof.wechat_qr || '')
        setAlipay(prof.alipay_qr || '')
      }
      setLoading(false)
    }
    loadData()
  }, [])

  async function saveQRs() {
    const { error } = await supabase.from('profiles').update({
      wechat_qr: wechat,
      alipay_qr: alipay
    }).eq('id', user.id)

    if (error) alert('保存失败：' + error.message)
    else alert('收款码保存成功！')
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#1976d2' }}>加载中...</div>

  const inviteLink = typeof window !== 'undefined' ? `${window.location.origin}/login?ref=${profile?.invite_code}` : ''

  return (
    // 整体背景：浅蓝渐变
    <div style={{ background: 'linear-gradient(180deg, #e0f0ff 0%, #f5f9ff 300px, #f3f4f6 100%)', minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '20px 10px' }}>
      
      {/* 手机壳容器 */}
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#ffffff', minHeight: '80vh', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 80, 200, 0.08)', fontFamily: 'sans-serif', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        
        {/* 顶部导航 */}
        <div style={{ padding: '20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center' }}>
          <Link href="/" style={{ color: '#1976d2', textDecoration: 'none', fontSize: 16, fontWeight: 'bold' }}>← 返回首页</Link>
          <h2 style={{ margin: '0 auto', fontSize: 18, color: '#333' }}>个人中心</h2>
          <div style={{ width: '60px' }}></div> {/* 占位为了居中 */}
        </div>

        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* 资产卡片 */}
          <div style={{ background: 'linear-gradient(135deg, #1976d2, #2196f3)', padding: '20px', borderRadius: '16px', color: '#fff', boxShadow: '0 8px 20px rgba(25, 118, 210, 0.3)' }}>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.8 }}>我的资产</p >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px', marginTop: '10px' }}>
              <span style={{ fontSize: 36, fontWeight: 'bold' }}>{profile?.balance || 0}</span>
              <span style={{ fontSize: 14 }}>积分</span>
            </div>
          </div>

          {/* 交易按钮 */}
          <div style={{ display: 'flex', gap: '15px' }}>
            <Link href="/buy" style={{ flex: 1, padding: '15px', background: '#e6f7ff', border: '1px solid #90caf9', borderRadius: '12px', textDecoration: 'none', color: '#1565c0', textAlign: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>🛒 求购</h3>
            </Link>
            <Link href="/sell" style={{ flex: 1, padding: '15px', background: '#fff1f0', border: '1px solid #ffcdd2', borderRadius: '12px', textDecoration: 'none', color: '#c62828', textAlign: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>💰 出售</h3>
            </Link>
          </div>

          {/* 收款码设置 */}
          <div style={{ background: '#fafafa', padding: '20px', borderRadius: '16px', border: '1px solid #eee' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: 16, color: '#333' }}>💳 我的收款码</h3>
            <p style={{ fontSize: 13, color: '#888', marginBottom: '15px' }}>卖积分时，买家会看到这个</p >
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input placeholder="微信收款码图片链接（暂填文字）" value={wechat} onChange={e => setWechat(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: 14 }} />
              <input placeholder="支付宝收款码图片链接（暂填文字）" value={alipay} onChange={e => setAlipay(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: 14 }} />
              <button onClick={saveQRs} style={{ marginTop: '10px', padding: '12px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '8px', fontSize: 15, fontWeight: 'bold', cursor: 'pointer' }}>保存收款码</button>
            </div>
          </div>

          {/* 邀请码 */}
          <div style={{ background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)', padding: '20px', borderRadius: '16px', border: '1px solid #90caf9' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: 16, color: '#1565c0' }}>🎁 邀请好友</h3>
            <p style={{ margin: '0 0 10px 0', fontSize: 14, color: '#555' }}>你的专属邀请码：<strong style={{ fontSize: 20, color: '#0d47a1' }}>{profile?.invite_code}</strong></p >
            <input readOnly value={inviteLink} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.7)', fontSize: 13, color: '#555', marginTop: '5px' }} />
          </div>

        </div>
      </div>
    </div>
  )
}

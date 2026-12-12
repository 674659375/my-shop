'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SellPage() {
  const [points, setPoints] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submitRequest() {
    if (!points || Number(points) <= 0) return alert('请输入正确的积分数量')
    setLoading(true)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('请先登录')
      router.push('/login')
      return
    }

    const { data: prof } = await supabase.from('profiles').select('wechat_qr, alipay_qr').eq('id', user.id).single()
    if (!prof || (!prof.wechat_qr && !prof.alipay_qr)) {
      alert('请先到“个人中心”填写您的收款码，否则买家无法给您付款！')
      router.push('/profile')
      return
    }

    const { error } = await supabase.from('sell_requests').insert({
      seller_id: user.id,
      points_to_sell: Number(points)
    })

    if (error) {
      alert('发布失败：' + error.message)
    } else {
      alert('出售挂单成功！请等待客服为您匹配买家。')
      router.push('/profile') 
    }
    setLoading(false)
  }

  return (
    <div style={{ background: '#f3f4f6', minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '20px 10px' }}>
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#ffffff', borderRadius: '24px', padding: '20px' }}>
        
        <div style={{ display: 'flex', marginBottom: '20px' }}>
          <Link href="/profile" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 'bold' }}>← 返回</Link>
          <h2 style={{ margin: '0 auto', paddingRight: '60px' }}>出售积分</h2>
        </div>

        <div style={{ background: '#fff1f0', padding: '20px', borderRadius: '16px' }}>
          <label style={{ display: 'block', marginBottom: 10, fontWeight: 'bold' }}>我想卖多少积分？</label>
          <input 
            type="number" 
            value={points} 
            onChange={e => setPoints(e.target.value)} 
            placeholder="例如：1000"
            style={{ width: '100%', padding: '12px', fontSize: 16, borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
          <p style={{ color: '#c62828', fontSize: 20, fontWeight: 'bold', marginTop: 15 }}>预计可得：{points || 0} 元</p >
        </div>

        <button 
          onClick={submitRequest} 
          disabled={loading}
          style={{ width: '100%', marginTop: 20, padding: 16, background: '#e53935', color: 'white', border: 'none', borderRadius: 12, fontSize: 18, fontWeight: 'bold' }}
        >
          {loading ? '提交中...' : '确认发布出售'}
        </button>
      </div>
    </div>
  )
}

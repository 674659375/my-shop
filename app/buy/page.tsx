'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function BuyPage() {
  const [money, setMoney] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const points = money ? (Number(money) * 1.15).toFixed(2) : '0.00'

  async function submitRequest() {
    if (!money || Number(money) <= 0) return alert('请输入正确的金额')
    setLoading(true)
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      alert('请先登录')
      router.push('/login')
      return
    }

    const { error } = await supabase.from('buy_requests').insert({
      buyer_id: user.id,
      amount_money: Number(money),
      points_to_get: Number(points)
    })

    if (error) {
      alert('发布失败：' + error.message)
    } else {
      alert('求购发布成功！请等待客服为您匹配卖家。')
      router.push('/profile')
    }
    setLoading(false)
  }

  return (
    <div style={{ background: 'linear-gradient(180deg, #e0f0ff 0%, #f5f9ff 300px, #f3f4f6 100%)', minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '20px 10px' }}>
      
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#ffffff', minHeight: '80vh', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 80, 200, 0.08)', fontFamily: 'sans-serif', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ padding: '20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center' }}>
          <Link href="/profile" style={{ color: '#1976d2', textDecoration: 'none', fontSize: 16, fontWeight: 'bold' }}>← 返回</Link>
          <h2 style={{ margin: '0 auto', fontSize: 18, color: '#333', paddingRight: '60px' }}>求购积分</h2>
        </div>

        <div style={{ padding: '30px 20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <label style={{ display: 'block', marginBottom: 15, fontSize: 16, fontWeight: 'bold', color: '#333' }}>我想花多少钱？ (元)</label>
            <input 
              type="number" 
              value={money} 
              onChange={e => setMoney(e.target.value)} 
              placeholder="请输入金额，例如：100"
              style={{ width: '100%', padding: '15px', fontSize: 18, borderRadius: '8px', border: '2px solid #cbd5e1', outline: 'none', boxSizing: 'border-box' }}
            />
            
            <div style={{ marginTop: 20, padding: 15, background: '#e6f7ff', borderRadius: 8 }}>
              <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>平台福利比例：1 元 = 1.15 积分</p >
              <p style={{ margin: '10px 0 0 0', color: '#1976d2', fontSize: 24, fontWeight: 'bold' }}>
                预计可得：{points} 积分
              </p >
            </div>
          </div>

          <button 
            onClick={submitRequest} 
            disabled={loading}
            style={{ padding: 16, background: 'linear-gradient(90deg, #1976d2, #2196f3)', color: 'white', border: 'none', borderRadius: 12, fontSize: 18, fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 8px 20px rgba(25, 118, 210, 0.3)' }}
          >
            {loading ? '提交中...' : '确认发布求购'}
          </button>
        </div>
      </div>
    </div>
  )
}

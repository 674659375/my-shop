'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [phone, setPhone] = useState('') // 改成手机号
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // 注册功能
  async function signUp() {
    if (!phone || !password) return setMsg('请填写手机号和密码')
    
    setLoading(true)
    setMsg('')

    // 核心技巧：把手机号伪装成邮箱格式去注册，绕过短信验证
    const fakeEmail = `${phone}@phone.com` 

    const { data: authData, error: authError } = await supabase.auth.signUp({ 
      email: fakeEmail, 
      password 
    })

    if (authError) {
      setMsg('注册失败：' + authError.message)
      setLoading(false)
      return
    }

    if (authData.user) {
      let invitedById = null

      if (inviteCode) {
        const { data: inviter } = await supabase
          .from('profiles')
          .select('id')
          .eq('invite_code', inviteCode.toUpperCase())
          .single()
        
        if (inviter) invitedById = inviter.id
      }

      const myNewCode = Math.random().toString(36).slice(2, 8).toUpperCase()
      
      await supabase.from('profiles').insert({
        id: authData.user.id,
        invite_code: myNewCode,
        invited_by: invitedById,
        balance: 0
      })

      setMsg('注册成功！请直接登录。')
    }
    
    setLoading(false)
  }

  // 登录功能
  async function signIn() {
    if (!phone || !password) return setMsg('请填写手机号和密码')

    setLoading(true)
    setMsg('')
    const fakeEmail = `${phone}@phone.com`
    
    const { error } = await supabase.auth.signInWithPassword({ 
      email: fakeEmail, 
      password 
    })
    
    setLoading(false)
    if (error) {
      setMsg('登录失败：手机号或密码错误')
    } else {
      setMsg('登录成功！即将跳转...')
      setTimeout(() => {
        router.push('/') 
      }, 1000)
    }
  }

  return (
    <div style={{ backgroundColor: '#f3f4f6', minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '20px 10px' }}>
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: 'var(--bg-color)', padding: '40px 20px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        
        <h1 style={{ fontSize: 24, marginBottom: 20 }}>注册 / 登录</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="tel" 
            placeholder="请输入手机号" 
            value={phone} 
            onChange={e => setPhone(e.target.value)}
            style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
          />
          <input 
            type="password" 
            placeholder="请输入密码（至少6位）" 
            value={password} 
            onChange={e => setPassword(e.target.value)}
            style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
          />
          
          <input 
            type="text" 
            placeholder="邀请码（选填）" 
            value={inviteCode} 
            onChange={e => setInviteCode(e.target.value)}
            style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
          />

          <div style={{ display: 'flex', gap: '10px', marginTop: 10 }}>
            <button 
              onClick={signIn} 
              disabled={loading}
              style={{ flex: 1, padding: 12, background: '#333', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 16 }}
            >
              登 录
            </button>
            <button 
              onClick={signUp} 
              disabled={loading}
              style={{ flex: 1, padding: 12, background: '#fff', color: '#333', border: '1px solid #333', borderRadius: 8, cursor: 'pointer', fontSize: 16 }}
            >
              注 册
            </button>
          </div>
        </div>

        {msg && <p style={{ marginTop: 20, color: msg.includes('失败') ? 'red' : 'green', fontSize: 14 }}>{msg}</p >}
        
        <br />
        <a href=" " style={{ color: '#666', fontSize: 14 }}>← 返回首页</a >
      </div>
    </div>
  )
}

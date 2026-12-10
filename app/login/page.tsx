'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('') // 新增：邀请码输入框
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // 注册功能（加入了邀请码逻辑）
  async function signUp() {
    setLoading(true)
    setMsg('')

    // 1. 先注册账号
    const { data: authData, error: authError } = await supabase.auth.signUp({ 
      email, 
      password 
    })

    if (authError) {
      setMsg('注册失败：' + authError.message)
      setLoading(false)
      return
    }

    // 2. 如果注册成功，处理邀请码和生成个人资料
    if (authData.user) {
      let invitedById = null

      // 如果填了邀请码，去数据库查这个邀请码是谁的
      if (inviteCode) {
        const { data: inviter } = await supabase
          .from('profiles')
          .select('id')
          .eq('invite_code', inviteCode.toUpperCase())
          .single()
        
        if (inviter) {
          invitedById = inviter.id
        } else {
          // 如果邀请码填错了，虽然注册成功，但提示一下
          setMsg('注册成功，但您填写的邀请码无效，已被忽略。')
        }
      }

      // 3. 为用户创建个人资料（生成专属邀请码，绑定邀请人）
      const myNewCode = Math.random().toString(36).slice(2, 8).toUpperCase()
      
      await supabase.from('profiles').insert({
        id: authData.user.id,
        invite_code: myNewCode,
        invited_by: invitedById,
        balance: 0
      })

      if (!msg) {
        setMsg('注册成功！请直接登录。')
      }
    }
    
    setLoading(false)
  }

  // 登录功能
  async function signIn() {
    setLoading(true)
    setMsg('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setMsg('登录失败：' + error.message)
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
            type="email" 
            placeholder="请输入邮箱" 
            value={email} 
            onChange={e => setEmail(e.target.value)}
            style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
          />
          <input 
            type="password" 
            placeholder="请输入密码（至少6位）" 
            value={password} 
            onChange={e => setPassword(e.target.value)}
            style={{ padding: 12, fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
          />
          
          {/* 邀请码输入框 */}
          <input 
            type="text" 
            placeholder="邀请码（选填，没有可不填）" 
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

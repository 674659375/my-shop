'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  return (
    // 外层：增加了一个非常柔和的渐变色背景
    <div style={{ 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      padding: '20px 10px' 
    }}>
      
      {/* 手机壳容器：增加磨砂玻璃质感 */}
      <div style={{
        width: '100%',
        maxWidth: '420px', 
        backgroundColor: 'rgba(255, 255, 255, 0.85)', // 半透明白
        backdropFilter: 'blur(20px)', // 毛玻璃效果
        WebkitBackdropFilter: 'blur(20px)',
        minHeight: '80vh', 
        padding: '40px 30px',
        boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.05)', // 高级阴影
        borderRadius: '32px', 
        border: '1px solid rgba(255,255,255,0.5)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        
        {/* 第一栏：标题与登录 */}
        <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
          <h1 style={{ 
            fontSize: 34, 
            marginBottom: 8, 
            fontWeight: '800', 
            background: 'linear-gradient(90deg, #1e3a8a, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.5px'
          }}>
            AI养老项目
          </h1>
          <p style={{ color: '#64748b', marginBottom: 30, fontSize: 14, fontWeight: '500', letterSpacing: '1px' }}>安全、快捷、官方担保</p >
          
          <div>
            {user ? (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Link href="/profile" style={{ 
                  padding: '14px 40px', 
                  background: '#0f172a', 
                  color: 'white', 
                  textDecoration: 'none', 
                  borderRadius: '100px', 
                  fontWeight: '600',
                  boxShadow: '0 10px 20px -5px rgba(15, 23, 42, 0.3)',
                  transition: 'transform 0.2s'
                }}>
                  进入个人中心
                </Link>
              </div>
            ) : (
              <Link href="/login" style={{ 
                padding: '14px 40px', 
                background: '#0f172a', 
                color: 'white', 
                textDecoration: 'none', 
                borderRadius: '100px', 
                display: 'inline-block', 
                fontWeight: '600',
                boxShadow: '0 10px 20px -5px rgba(15, 23, 42, 0.3)'
              }}>
                去登录 / 注册
              </Link>
            )}
          </div>
        </div>

        {/* 第二栏：介绍 */}
        <div style={{ 
          background: 'linear-gradient(to bottom right, #ffffff, #f8fafc)', 
          padding: '24px', 
          borderRadius: '20px', 
          border: '1px solid #e2e8f0',
          boxShadow: 'inset 0 2px 4px rgba(255,255,255,1), 0 4px 6px rgba(0,0,0,0.02)'
        }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, color: '#1e293b', fontWeight: '700' }}>了解我们</h3>
          <p style={{ margin: 0, fontSize: 14, color: '#475569', lineHeight: 1.6 }}>
            我们致力于提供最安全、透明的积分担保交易。买家安心，卖家省心。平台官方人工客服全程护航，确保每一笔交易安全落地。
          </p >
        </div>

        {/* 第三栏：视频 */}
        <div>
          <h3 style={{ margin: '0 0 12px 0', fontSize: 16, color: '#1e293b', fontWeight: '700' }}>平台介绍视频</h3>
          <div style={{ 
            width: '100%', 
            height: '180px', 
            background: 'linear-gradient(135deg, #1e293b, #0f172a)', 
            borderRadius: '20px', 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center', 
            color: '#94a3b8', 
            fontSize: 14,
            boxShadow: '0 10px 20px -5px rgba(15, 23, 42, 0.2)'
          }}>
            <div>(视频预留位置)</div>
          </div>
        </div>

      </div>
    </div>
  )
}

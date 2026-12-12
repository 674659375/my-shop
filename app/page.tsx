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
    <div style={{ background: 'linear-gradient(180deg, #e0f0ff 0%, #f5f9ff 300px, #f3f4f6 100%)', minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '20px 10px' }}>
      
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#ffffff', minHeight: '80vh', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 80, 200, 0.08)', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* 改用 CSS 滚动动画，绝对兼容所有 React 版本 */}
        <div style={{ backgroundColor: '#fff8e1', color: '#d32f2f', padding: '10px 15px', fontSize: 13, fontWeight: 'bold', borderBottom: '1px solid #ffe082' }}>
          <style>{`
            @keyframes scrollText {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
            .marquee-text {
              display: inline-block;
              white-space: nowrap;
              animation: scrollText 12s linear infinite;
            }
          `}</style>
          <div style={{ overflow: 'hidden', width: '100%' }}>
            <div className="marquee-text">📢 官方提醒：请务必在平台内进行担保交易，切勿私下转账，谨防诈骗！平台客服全程为您护航。</div>
          </div>
        </div>

        <div style={{ padding: '30px 20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: 32, marginBottom: 8, fontWeight: '800', color: '#1565c0', letterSpacing: '1px' }}>AI养老项目</h1>
            <p style={{ color: '#666', marginBottom: 30, fontSize: 14, fontWeight: '500' }}>安全 · 快捷 · 官方担保</p >
            
            <div>
              {user ? (
                <Link href="/profile" style={{ padding: '14px 40px', background: 'linear-gradient(90deg, #1976d2, #2196f3)', color: 'white', textDecoration: 'none', borderRadius: '100px', fontWeight: '600', boxShadow: '0 8px 20px rgba(25, 118, 210, 0.3)', display: 'inline-block' }}>进入个人中心</Link>
              ) : (
                <Link href="/login" style={{ padding: '14px 40px', background: 'linear-gradient(90deg, #1976d2, #2196f3)', color: 'white', textDecoration: 'none', borderRadius: '100px', display: 'inline-block', fontWeight: '600', boxShadow: '0 8px 20px rgba(25, 118, 210, 0.3)' }}>去登录 / 注册</Link>
              )}
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', padding: '20px', borderRadius: '16px', color: '#fff', boxShadow: '0 10px 20px rgba(79, 172, 254, 0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 'bold' }}>🔥 平台简介</h3>
              <span style={{ fontSize: 12, background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: '10px' }}>官方认证</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, opacity: 0.9 }}>我们致力于提供最安全、透明的积分担保交易。买家安心，卖家省心。平台官方人工客服全程护航，确保每一笔交易安全落地。</p >
          </div>

          <div>
            <h3 style={{ margin: '0 0 12px 0', fontSize: 16, color: '#1565c0', fontWeight: '700' }}>平台介绍视频</h3>
            <div style={{ width: '100%', height: '180px', background: '#e3f2fd', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#1976d2', fontSize: 14, border: '2px dashed #90caf9' }}>
              <div>▶ 视频预留位置</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client";
import { Component } from "react";
import AIPulseCheck from "./AIPulseCheck";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("App crash:", error, info);
    this.setState({ errorInfo: info });
  }
  render() {
    if (this.state.hasError) {
      const errMsg = String(this.state.error?.message || "Unknown error");
      const errName = String(this.state.error?.name || "");
      const errStack = String(this.state.error?.stack || "").slice(0, 500);
      const compStack = String(this.state.errorInfo?.componentStack || "").slice(0, 500);
      const hardReload = async () => {
        try { localStorage.clear(); } catch(e){}
        try {
          if ('caches' in window) {
            const names = await caches.keys();
            await Promise.all(names.map(n => caches.delete(n)));
          }
        } catch(e){}
        window.location.replace(window.location.pathname + "?v=" + Date.now());
      };
      return (
        <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#09090b",color:"#fafafa",padding:32,fontFamily:"sans-serif",textAlign:"center" }}>
          <div style={{ fontSize:40,marginBottom:16 }}>⚠</div>
          <h2 style={{ fontSize:20,fontWeight:600,marginBottom:8 }}>Something went wrong</h2>
          <p style={{ color:"#a1a1aa",maxWidth:400,lineHeight:1.6,fontSize:14,marginBottom:8 }}>{errName}: {errMsg}</p>
          <pre style={{ textAlign:"left",maxWidth:600,width:"100%",overflow:"auto",fontSize:10,color:"#71717a",background:"#18181b",padding:12,borderRadius:8,marginBottom:8,whiteSpace:"pre-wrap",wordBreak:"break-all" }}>{errStack}</pre>
          <pre style={{ textAlign:"left",maxWidth:600,width:"100%",overflow:"auto",fontSize:10,color:"#a78bfa",background:"#18181b",padding:12,borderRadius:8,marginBottom:16,whiteSpace:"pre-wrap" }}>{compStack || "Component stack loading..."}</pre>
          <button onClick={hardReload} style={{ padding:"12px 28px",background:"linear-gradient(135deg,#7c3aed,#9333ea)",border:"none",borderRadius:10,color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer" }}>Clear Cache & Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Home() {
  return (
    <ErrorBoundary>
      <AIPulseCheck />
    </ErrorBoundary>
  );
}

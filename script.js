/* style.css - shared across all pages */
:root{
  --bg:#0b0420;   /* deep purple/black */
  --accent:#8a4fff; /* purple */
  --muted:#bfc9d6;
  --card:#0f1220;
  --glass: rgba(255,255,255,0.04);
}

*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial;color:#e6eef6;background:var(--bg);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.container{max-width:1100px;margin:0 auto;padding:24px}

/* Header */
header{
  position:fixed;top:0;left:0;right:0;background:linear-gradient(90deg,rgba(0,0,0,0.45),rgba(10,8,18,0.6));
  backdrop-filter: blur(6px);
  z-index:100;box-shadow:0 6px 20px rgba(0,0,0,0.6)
}
.header-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 24px;max-width:1100px;margin:0 auto}
.brand{display:flex;align-items:center;gap:12px;color:#fff}
.brand .logo{width:46px;height:46px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:#fff}
.brand .brand-text{line-height:1}
.brand .brand-text .title{font-weight:700;color:var(--muted)}
.brand .brand-text .sub{font-size:12px;color:#cbdaf0;margin-top:2px}

/* nav */
nav{display:flex;gap:12px;align-items:center}
nav a{color:#dbeaf8;padding:8px 12px;border-radius:8px;font-weight:600}
nav a.active, nav a:hover{background:var(--glass);color:var(--accent)}
#navToggle{display:none;background:transparent;border:0;color:#fff;font-size:22px}

/* Hero */
.hero{padding:120px 0 40px 0;background:linear-gradient(180deg,#12061b 0%, #0b0420 60%)}
.hero .hero-inner{display:grid;grid-template-columns:1fr 380px;gap:28px;align-items:center}
.hero .left h1{font-size:36px;color:#fff;margin-bottom:10px}
.hero .left p{color:#c9d7e8;line-height:1.6;margin-bottom:14px}
.btn{display:inline-block;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer}
.btn-primary{background:var(--accent);color:#fff;box-shadow:0 8px 30px rgba(138,79,255,0.18)}
.btn-outline{border:2px solid var(--accent);color:var(--accent);background:transparent;padding:8px 12px}

/* Cards & grids */
.card{background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));border-radius:12px;padding:16px;box-shadow:0 10px 30px rgba(0,0,0,0.6);color:#dbeaf8}
.grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:18px}

/* images */
.hero-img{width:100%;height:260px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,255,255,0.03)}
.thumb{width:100%;height:180px;object-fit:cover;border-radius:8px}

/* page sections */
.page{padding:36px 0;color:#d7e9f6}
.section-title{font-size:22px;color:#fff;margin-bottom:8px}

/* testimonials */
.testimonials{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:12px}
.testimonial{display:flex;gap:12px;align-items:flex-start;padding:12px;background:rgba(255,255,255,0.02);border-radius:10px}
.testimonial img{width:64px;height:64px;border-radius:8px;object-fit:cover}

/* footer */
footer{margin-top:36px;background:#05030b;padding:22px;color:#97a9bf;text-align:center}

/* responsive */
@media(max-width:920px){
  .hero .hero-inner{grid-template-columns:1fr}
  nav{display:none}
  #navToggle{display:block}
}

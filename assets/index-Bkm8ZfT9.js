var jh=Object.defineProperty;var Ch=(e,t,a)=>t in e?jh(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var Tt=(e,t,a)=>Ch(e,typeof t!="symbol"?t+"":t,a);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();const Kd="anggota-app:auth",Fl="anggota-app:token",Ol="anggota-app:refresh-token",Gd="anggota-app:token-expiry",qh=1e12,_d=new Set,Ir={authenticated:!1,role:"anggota",profile:{name:"Anggota Pramuka",email:null,kwardaId:null,kwardaName:null}};function wo(e){const t=(e==null?void 0:e.authenticated)===!0;_d.forEach(a=>{try{a(t)}catch(r){console.error("[Auth] Listener error",r)}})}function sn(){try{const e=window.localStorage.getItem(Kd);if(!e)return{...Ir};if(e==="true")return{...Ir,authenticated:!0};const t=JSON.parse(e);return{...Ir,...t,profile:{...Ir.profile,...(t==null?void 0:t.profile)??{}}}}catch(e){return console.warn("[Auth] Failed reading state from storage",e),{...Ir}}}function Bl(e){try{window.localStorage.setItem(Kd,JSON.stringify(e))}catch(t){console.warn("[Auth] Failed persisting auth state",t)}}function Mh(){try{window.localStorage.removeItem(Kd)}catch(e){console.warn("[Auth] Failed clearing auth state",e)}}function Ih(e,{relative:t=!1}={}){if(e==null)return null;const a=Number(e);return Number.isFinite(a)?t||a<=1e6?Date.now()+a*1e3:a>qh?a:a*1e3:null}function Dh(e,t){const a=Ih(e,t);if(!a)return null;try{return window.localStorage.setItem(Gd,String(a)),a}catch(r){return console.warn("[Auth] Failed storing token expiry",r),null}}function Vc(){try{const e=window.localStorage.getItem(Gd);if(!e)return null;const t=Number(e);return Number.isFinite(t)?t:null}catch(e){return console.warn("[Auth] Failed reading token expiry",e),null}}function Rh(){try{window.localStorage.removeItem(Gd)}catch(e){console.warn("[Auth] Failed clearing token expiry",e)}}const fe={isAuthenticated(){return sn().authenticated===!0},login(e={}){var r,n,s,l;const t=sn(),a={authenticated:!0,role:e.role??t.role??Ir.role,profile:{...t.profile,...e.profile??{},name:e.name??((r=e.profile)==null?void 0:r.name)??((n=t.profile)==null?void 0:n.name)??Ir.profile.name,email:e.email??((s=e.profile)==null?void 0:s.email)??((l=t.profile)==null?void 0:l.email)??Ir.profile.email}};return Bl(a),wo(a),a},logout(){Mh(),this.clearToken(),this.clearRefreshToken(),this.clearTokenExpiry(),wo(Ir)},getRole(){return sn().role??Ir.role},getUserName(){var t;return((t=sn().profile)==null?void 0:t.name)??null},getKwarda(){var t,a,r;const e=sn();return{id:((t=e.profile)==null?void 0:t.kwardaId)??null,name:((a=e.profile)==null?void 0:a.kwardaName)??((r=e.profile)==null?void 0:r.kwarda)??null}},getProfile(){return{...sn().profile}},setProfile(e={}){const t=sn(),a={...t,profile:{...t.profile,...e}};return Bl(a),wo(a),a.profile},isApproved(){var t;return((t=sn().profile)==null?void 0:t.approved)??!0},setApproved(e){const t=sn(),a={...t,profile:{...t.profile,approved:e}};return Bl(a),wo(a),a},setToken(e){try{window.localStorage.setItem(Fl,e)}catch(t){console.warn("[Auth] Failed storing token",t)}},getToken(){try{return window.localStorage.getItem(Fl)}catch(e){return console.warn("[Auth] Failed retrieving token",e),null}},clearToken(){try{window.localStorage.removeItem(Fl)}catch(e){console.warn("[Auth] Failed clearing token",e)}},setRefreshToken(e){try{window.localStorage.setItem(Ol,e)}catch(t){console.warn("[Auth] Failed storing refresh token",t)}},getRefreshToken(){try{return window.localStorage.getItem(Ol)}catch(e){return console.warn("[Auth] Failed retrieving refresh token",e),null}},clearRefreshToken(){try{window.localStorage.removeItem(Ol)}catch(e){console.warn("[Auth] Failed clearing refresh token",e)}},clearTokenExpiry(){Rh()},setTokenExpiry(e,t={}){return Dh(e,t)},getTokenExpiry(){return Vc()},isTokenExpired(){const e=Vc();return e?Date.now()>=e:!1},subscribe(e){return _d.add(e),()=>{_d.delete(e)}}},Jc="/login";class Fh{constructor({routes:t,onRouteChange:a}){this.routes=t.map(r=>({...r,matcher:Bh(r.path)})),this.onRouteChange=a,this.currentPath=window.location.pathname+window.location.search,this.handleLinkClick=this.handleLinkClick.bind(this),this.handlePopState=this.handlePopState.bind(this)}init(){document.addEventListener("click",this.handleLinkClick),window.addEventListener("popstate",this.handlePopState),this.resolve(this.currentPath,{replace:!0,silent:!0})}destroy(){document.removeEventListener("click",this.handleLinkClick),window.removeEventListener("popstate",this.handlePopState)}async navigate(t,a={}){return this.resolve(t,a)}async resolve(t,{replace:a=!1,silent:r=!1}={}){const n=Oh(t),s=n.pathname,l=n.search,i=this.normalizePath(s),d=this.matchRoute(i),c=this.matchRoute("*"),f=d??c;if(!f){console.warn(`Route for path "${s}" not found and fallback missing.`);return}const h=await this.guardRoute(f.route,i,f.params);if(h&&h!==i){const p=h.includes("?")?h:`${h}${l}`;return this.resolve(p,{replace:!0})}const y=i+l;if(r||(a?window.history.replaceState({},f.route.title??"",y):y!==window.location.pathname+window.location.search&&window.history.pushState({},f.route.title??"",y)),this.currentPath=y,typeof this.onRouteChange=="function"){const p={params:f.params,searchParams:n.searchParams,path:s,fullPath:y,url:n},w=await f.route.render(p);await this.onRouteChange(w,{path:s,fullPath:y,title:f.route.title??"",requiresAuth:f.route.requiresAuth??!1,layout:f.route.layout??"default",params:f.params,searchParams:n.searchParams,url:n})}}async guardRoute(t,a,r={}){const n=t.requiresAuth??!1;if(n&&!fe.isAuthenticated())return a===Jc?a:Jc;if(n&&fe.isAuthenticated()&&a!=="/waiting-approval"&&a!=="/verify-email"&&fe.getRole()!=="member"&&!fe.isApproved())return"/waiting-approval";if(typeof t.guard=="function"){const s=await t.guard({path:a,params:r});if(typeof s=="string"&&s!==a)return s}return a}normalizePath(t){if(!t||t==="/")return"/";const a=t.replace(/\/+$/,"");return a===""?"/":a}matchRoute(t){for(const a of this.routes){if(a.path==="*")return{route:a,params:{}};const r=a.matcher(t);if(r.matched)return{route:a,params:r.params}}return null}handlePopState(){const t=window.location.pathname+window.location.search;this.resolve(t,{replace:!0,silent:!0})}handleLinkClick(t){const a=t.target.closest("a[data-link]");if(!a)return;const r=a.getAttribute("href");!r||r.startsWith("http")||(t.preventDefault(),this.navigate(r))}}function Oh(e){return e instanceof URL?e:typeof e=="string"?e.startsWith("http")?new URL(e):new URL(e,window.location.origin):new URL(window.location.pathname+window.location.search,window.location.origin)}function Bh(e){if(e==="*")return()=>({matched:!0,params:{}});const t=[],a=e.replace(/\/+/g,"/").replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&").replace(/:(\w+)/g,(n,s)=>(t.push(s),"([^/]+)")),r=new RegExp(`^${a}$`);return n=>{const s=r.exec(n);return s?{matched:!0,params:t.reduce((i,d,c)=>(i[d]=decodeURIComponent(s[c+1]),i),{})}:{matched:!1,params:{}}}}const Yc=[{id:"main",label:"",requiresAuth:!1,items:[{label:"Home",path:"/",slot:"primary"},{label:"Produk",slot:"primary",children:[{label:"Katalog Produk",path:"/products"},{label:"Kategori Produk",path:"/categories"}]},{label:"Informasi",slot:"primary",children:[{label:"Informasi Publik",path:"/informasi"},{label:"Topik",path:"/topik"}]}]}],vf=[{label:"Dashboard",description:"",path:"/dashboard",icon:"ri-home-5-line",role:["umum","anggota","mitra","super_admin","admin_kga","admin_kwarda"]},{label:"Manajemen User",description:"",path:"#",icon:"ri-team-line",role:["super_admin","admin_kga","admin_kwarda"],child:[{label:"Anggota",description:"",path:"/dashboard/users/anggota",role:["super_admin","admin_kga","admin_kwarda"]},{label:"Umum",description:"",path:"/dashboard/users/umum",role:["super_admin","admin_kga"]},{label:"Mitra",description:"",path:"/dashboard/users/mitra",role:["super_admin","admin_kga"]},{label:"Admin Kwarda",description:"",path:"/dashboard/users/kwarda",role:["super_admin","admin_kga"]},{label:"Admin KGA",description:"",path:"/dashboard/users/admin",role:["super_admin"]}]},{label:"Manajemen Transaksi",description:"",path:"#",icon:"ri-exchange-dollar-line",role:["admin_kga","super_admin","admin_kwarda"],child:[{label:"Pesanan Anggota",description:"",path:"/dashboard/orders/manage",role:["admin_kga","admin_kwarda","super_admin"]},{label:"Pesanan Mitra",description:"",path:"/dashboard/orders/mitra",role:["admin_kga","super_admin"]},{label:"Pesanan Umum",description:"",path:"/dashboard/orders/umum",role:["admin_kga","super_admin"]},{label:"Invoice Mitra",description:"",path:"/dashboard/invoice/mitra_to_kga",role:["admin_kga","super_admin"]},{label:"Invoice Pengguna Umum",description:"",path:"/dashboard/invoice/umum_to_kga",role:["admin_kga","super_admin"]},{label:"Pembayaran ke KGA",description:"",path:"/dashboard/invoice/kwarda_to_kga",role:["admin_kwarda"]},{label:"Pembayaran Anggota",description:"",path:"/dashboard/orders/payment",role:["admin_kwarda"]},{label:"Bidding",description:"",path:"/dashboard/bidding/manage",role:["admin_kga","super_admin"]},{label:"Penerimaan Barang",description:"",path:"/dashboard/pesanan",role:["admin_kga","super_admin","admin_kwarda"]},{label:"Pembayaran Kwarda",description:"",path:"/dashboard/kga/konfirmasi-pembayaran-kwarda",role:["admin_kga","super_admin"]},{label:"Konfirmasi Tagihan Mitra",description:"",path:"/dashboard/kga/konfirmasi-tagihan-mitra",role:["admin_kga","super_admin"]}]},{label:"Laporan",description:"",path:"#",icon:"ri-bar-chart-2-line",role:["admin_kwarda","admin_kga","super_admin"],child:[{label:"Laporan Penjualan Anggota",description:"",path:"/dashboard/laporan/kga-penjualan-anggota",role:["admin_kga","super_admin"]},{label:"Laporan Penjualan Mitra",description:"",path:"/dashboard/laporan/kga-penjualan-mitra",role:["admin_kga","super_admin"]},{label:"Laporan Pembelian KGA",description:"",path:"/dashboard/laporan/pembelian-kga",role:["admin_kga","super_admin"]}]},{label:"Manajemen Produk",description:"",path:"#",icon:"ri-price-tag-3-line",role:["admin_kwarda","admin_kga","super_admin"],child:[{label:"Produk Anggota",description:"",path:"/dashboard/product/anggota",role:["admin_kga","super_admin"]},{label:"Produk Umum",description:"",path:"/dashboard/product/umum",role:["admin_kga","super_admin"]},{label:"Produk Mitra",description:"",path:"/dashboard/product/mitra",role:["admin_kga","super_admin"]},{label:"Produk Kwarda",description:"",path:"/dashboard/product/kwarda",role:["admin_kwarda"]},{label:"Laporan Stok Kwarda",description:"",path:"/dashboard/product/kwarda-stock-report",role:["admin_kwarda"]},{label:"Kategori Produk",description:"",path:"/dashboard/taxonomy/product",role:["admin_kga","super_admin"]},{label:"Kategori Produk Mitra",description:"",path:"/dashboard/taxonomy/product_mitra",role:["admin_kga","super_admin"]}]},{label:"Manajemen Stok",description:"",icon:"ri-stack-line",path:"/dashboard/product/manajemen-stok-kga",role:["admin_kga","super_admin"]},{label:"Informasi",description:"",path:"#",icon:"ri-information-line",role:["admin_kga","super_admin"],child:[{label:"Informasi Publik",description:"",path:"/dashboard/post/informasi",role:["admin_kga","super_admin"]},{label:"Topik Informasi",description:"",path:"/dashboard/taxonomy/informasi",role:["admin_kga","super_admin"]}]},{label:"Laporan",description:"",path:"#",icon:"ri-bar-chart-line",role:["mitra"],child:[{label:"Laporan Pembelian Mitra",description:"",path:"/dashboard/laporan/pembelian-mitra",role:["mitra"]},{label:"Laporan Penjualan Mitra",description:"",path:"/dashboard/laporan/penjualan-mitra",role:["mitra"]},{label:"Laporan Stok",description:"",path:"/dashboard/mitra/laporan-stok",role:["mitra"]}]},{label:"Daftar Pesanan",description:"",path:"#",icon:"ri-file-list-line",role:["mitra"],child:[{label:"Bidding",description:"",path:"/dashboard/bidding",role:["mitra"]},{label:"Pesanan",description:"",path:"/dashboard/pesanan",role:["mitra"]}]},{label:"Pesanan Anda",description:"",path:"/dashboard/orders",icon:"ri-shopping-cart-line",role:["umum","anggota","mitra"]},{label:"Manajemen Stok",description:"",path:"/dashboard/product/mitra-stock",icon:"ri-stack-line",role:["mitra"]},{label:"Pengaturan",description:"",path:"#",icon:"ri-settings-3-line",role:["admin_kga","admin_kwarda","super_admin"],child:[{label:"Data Organisasi",description:"",path:"/dashboard/settings/data-organisasi",role:["admin_kga","admin_kwarda","super_admin"]},{label:"Manajemen Kwarda",description:"",path:"/dashboard/settings/kwarda",role:["admin_kga","super_admin"]},{label:"Pengaturan Homepage",description:"",path:"/dashboard/settings/home-hero",role:["admin_kga","super_admin"]}]},{label:"Profile",description:"",path:"/dashboard/profile",icon:"ri-user-3-line",role:["umum","anggota","mitra","super_admin","admin_kga","admin_kwarda"]}],Uh=[{label:"Beranda",path:"/",icon:"ri-compass-3-line"},{label:"Informasi",path:"/informasi",icon:"ri-newspaper-line"},{label:"Produk",path:"/products",icon:"ri-store-2-line"},{label:"Orders",path:"/dashboard/orders",icon:"ri-archive-drawer-line"},{label:"Profil",path:"/dashboard/profile",icon:"ri-user-5-line"}];function wf(e={}){const t={...e};return Array.isArray(e.children)&&(t.children=e.children.map(a=>wf(a))),t}function Hh(e=[]){return e.map(t=>wf(t))}function kf({isAuthenticated:e,role:t="member"}={}){var s;const a=Hh(((s=Yc[0])==null?void 0:s.items)??[]),r=(t??"member").toLowerCase();return(r==="anggota"||r==="mitra"||r==="umum")&&a.push({label:"Keranjang",path:"/keranjang",slot:"cart",icon:"ri-shopping-cart-line"}),[{...Yc[0],items:a}]}function Xc(e={},t){return Array.isArray(e.role)?e.role.includes(t):!0}function Kh(e="member"){const t=e??"member";return vf.reduce((a,r)=>{if(!Xc(r,t))return a;const n={...r};if(Array.isArray(r.child)){const s=r.child.filter(l=>Xc(l,t)).map(l=>({...l}));if(!s.length&&(!n.path||n.path==="#"))return a;s.length?n.child=s:delete n.child}return a.push(n),a},[])}function Sf(e,t){if(!e||!Array.isArray(t))return null;for(const a of t){if(a.path===e&&a.label)return a.label;if(Array.isArray(a.child)){const r=Sf(e,a.child);if(r)return r}}return null}function Gh(e){return Sf(e,vf)}function zh(e="member"){const t=new Set(["super_admin","admin_kga","admin_kwarda"]);return Uh.map(a=>a.label==="Orders"&&t.has(e)?{...a,path:"/dashboard/orders/manage"}:{...a})}const Wh=[{slug:"perlengkapan-utama",name:"Perlengkapan Utama",description:"Seragam resmi, atribut, dan identitas anggota untuk kegiatan upacara.",image:"https://gerakin.id/media/1.png"},{slug:"peralatan-kegiatan",name:"Peralatan Kegiatan",description:"Perlengkapan penunjang aktivitas lapangan, kemah, dan pelatihan.",image:"https://gerakin.id/media/2.png"},{slug:"merchandise-resmi",name:"Merchandise Resmi",description:"Produk eksklusif untuk mendukung kampanye dan souvenir wilayah.",image:"https://gerakin.id/media/3.png"}],Lf=[{slug:"kelengkapan",name:"Kelengkapan Anggota",description:"Tips pemilihan atribut, perawatan seragam, dan tata cara pemakaian.",image:"https://gerakin.id/media/11.png"},{slug:"lapangan",name:"Aktivitas Lapangan",description:"Pembahasan logistik dan perlengkapan untuk kegiatan luar ruang.",image:"https://gerakin.id/media/12.png"},{slug:"digital",name:"Transformasi Digital",description:"Inisiatif digitalisasi dan kolaborasi marketplace antar wilayah.",image:"https://gerakin.id/media/13.png"}],zd=[{id:"art001",slug:"peresmian-marketplace-anggota",title:"Peresmian Marketplace Anggota Nasional",excerpt:"Platform digital kolaborasi antar Kwarda resmi diluncurkan untuk mendukung distribusi produk.",body:["Marketplace anggota menjadi kanal tunggal untuk pengadaan seragam, perlengkapan kegiatan, dan merchandise resmi antar wilayah.","Setiap Kwarda mendapatkan dashboard untuk memantau permintaan dan status pengiriman secara real-time.","Tahap berikutnya akan menambahkan fitur integrasi pembayaran dan tracking logistik nasional."],publishedAt:"2025-11-01",topicSlug:"digital",categorySlug:"merchandise-resmi",author:"Tim Pusat Pramuka",image:"https://gerakin.id/media/4.png",readTime:"4 menit"},{id:"art002",slug:"program-kemitraan-produksi-daerah",title:"Program Kemitraan Produksi Daerah",excerpt:"Kwarda kini dapat mendaftarkan mitra produksi lokal untuk mempercepat distribusi merchandise.",body:["Program kemitraan membuka peluang bagi pelaku usaha lokal untuk menjadi pemasok resmi dengan standar mutu terukur.","Tim verifikasi akan melakukan audit ringan dan pendampingan branding sebelum mitra diaktifkan.","Setiap pesanan akan tetap tervalidasi melalui marketplace agar kualitas antar wilayah seragam."],publishedAt:"2025-10-25",topicSlug:"lapangan",categorySlug:"merchandise-resmi",author:"Divisi Kemitraan",image:"https://sdkasihan.sch.id/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-30-at-11.37.53-1.jpeg",readTime:"5 menit"},{id:"art003",slug:"panduan-verifikasi-keanggotaan-digital",title:"Panduan Verifikasi Keanggotaan Digital",excerpt:"Lengkapi data anggota dan dokumen pendukung untuk percepatan verifikasi daring.",body:["Proses verifikasi kini dilakukan secara digital menggunakan tanda tangan elektronik dan unggah dokumen resmi.","Anggota dapat memantau status permohonan secara langsung melalui halaman menunggu persetujuan.","Kwarda diimbau menyiapkan tim validasi untuk memastikan SLA verifikasi maksimal 3 hari kerja."],publishedAt:"2025-10-18",topicSlug:"kelengkapan",categorySlug:"perlengkapan-utama",author:"Sekretariat Nasional",image:"https://gerakin.id/media/5.png",readTime:"3 menit"},{id:"art004",slug:"kurikulum-kegiatan-lapangan-2025",title:"Kurikulum Kegiatan Lapangan 2025",excerpt:"Modul latihan terbaru menekankan aspek keselamatan, literasi digital, dan kolaborasi wilayah.",body:["Fokus utama kurikulum adalah membangun kesiapan anggota menghadapi kegiatan berisiko dengan SOP yang jelas.","Setiap modul dilengkapi daftar perlengkapan minimal dan panduan mitigasi cuaca ekstrem.","Materi digital dapat diunduh dan dimodifikasi sesuai kebutuhan Kwarda masing-masing."],publishedAt:"2025-09-30",topicSlug:"lapangan",categorySlug:"peralatan-kegiatan",author:"Pusat Pendidikan dan Latihan",image:"https://gerakin.id/media/6.png",readTime:"6 menit"}];zd.slice(0,3).map(e=>({id:e.id,title:e.title,excerpt:e.excerpt,date:e.publishedAt,link:`/informasi/${e.slug}`,image:e.image}));const Vh=[{id:"kwarda-aceh",nama:"Aceh"},{id:"kwarda-sumut",nama:"Sumatera Utara"},{id:"kwarda-sumbar",nama:"Sumatera Barat"},{id:"kwarda-riau",nama:"Riau"},{id:"kwarda-kepri",nama:"Kepulauan Riau"},{id:"kwarda-sumsel",nama:"Sumatera Selatan"},{id:"kwarda-babel",nama:"Bangka Belitung"},{id:"kwarda-jabar",nama:"Jawa Barat"},{id:"kwarda-jateng",nama:"Jawa Tengah"},{id:"kwarda-diy",nama:"DI Yogyakarta"},{id:"kwarda-jatim",nama:"Jawa Timur"},{id:"kwarda-banten",nama:"Banten"},{id:"kwarda-dki",nama:"DKI Jakarta"},{id:"kwarda-bali",nama:"Bali"},{id:"kwarda-ntb",nama:"Nusa Tenggara Barat"},{id:"kwarda-ntt",nama:"Nusa Tenggara Timur"},{id:"kwarda-kalbar",nama:"Kalimantan Barat"},{id:"kwarda-kaltim",nama:"Kalimantan Timur"},{id:"kwarda-kalsel",nama:"Kalimantan Selatan"},{id:"kwarda-kalteng",nama:"Kalimantan Tengah"},{id:"kwarda-sulsel",nama:"Sulawesi Selatan"},{id:"kwarda-sulteng",nama:"Sulawesi Tengah"},{id:"kwarda-sulut",nama:"Sulawesi Utara"},{id:"kwarda-sultra",nama:"Sulawesi Tenggara"},{id:"kwarda-pabar",nama:"Papua Barat"},{id:"kwarda-papua",nama:"Papua"}],Ul={id:"kwarda-jabar",nama:"Jawa Barat",officeName:"Kwartir Daerah Jawa Barat",address:"Gedung Kwarda Jawa Barat Lt.2, Jl. Ciawi No.3, Kota Bandung, Jawa Barat 40181",phone:"022-1234-5678",email:"pelayanan@kwardajabar.id",contactPerson:"Sekretariat Pelayanan Anggota",serviceHours:"Senin - Jumat, 09.00 - 17.00 WIB",mapLink:"https://maps.google.com/?q=Gedung+Kwarda+Jawa+Barat"},Zc={updatedAt:"2025-11-06T07:30:00+07:00",shippingEstimate:25e3,discount:2e4,items:[{id:"cart-001",productId:"pdk001",name:"Seragam Pramuka Lengkap",variant:"Ukuran M",image:"https://gerakin.id/media/1.png",price:279e3,quantity:1,stockStatus:"Tersedia"},{id:"cart-002",productId:"pdk003",name:"Merchandise Kwarda Edisi 2025",variant:"Ukuran L",image:"https://gerakin.id/media/1.png",price:12e4,quantity:2,stockStatus:"Tersedia"}]};function Jh(e){const t=e.items.reduce((l,i)=>l+i.price*i.quantity,0),a=e.discount??0,r=e.shippingEstimate??0,n=t-a+r,s=e.items.reduce((l,i)=>l+i.quantity,0);return{subtotal:t,discount:a,shippingEstimate:r,total:n,itemCount:s}}function Yh(e){const t=Wh.find(a=>a.slug===e);return Os(t??null)}function Xh(){return Os(Lf)}function Zh(e){const t=Lf.find(a=>a.slug===e);return Os(t??null)}function _f(){return Os(zd)}function Qh(e){const t=zd.find(a=>a.slug===e);return Os(t??null)}function e0(){const e=Jh(Zc);return Os({...Zc,...e})}function Os(e,t=600){return new Promise(a=>{setTimeout(()=>a(t0(e)),t)})}function t0(e){return typeof structuredClone=="function"?structuredClone(e):e===null?null:JSON.parse(JSON.stringify(e))}function a0(){return typeof fe.getRole=="function"?fe.getRole():"anggota"}function r0(){return typeof fe.getKwarda=="function"?fe.getKwarda():null}function Qc(e){if(!e)return null;const t=(e.name??e.kwardaName??e.kwarda??"").toString().trim();return t?t.toLowerCase():null}function ko(e){const t=Number(e);return Number.isFinite(t)?t:null}function Wd(e,t={}){const a=t.role??a0(),r=t.kwarda??r0(),s=Number((e==null?void 0:e.harga_kga)??(e==null?void 0:e.price)??(e==null?void 0:e.basePrice)??0),l=ko((e==null?void 0:e.harga_mitra)??(e==null?void 0:e.mitraPrice)??null);if(["mitra","admin_kga","super_admin"].includes(a))return l!==null?l:s;if(["anggota","admin_kwarda"].includes(a)){const i=Array.isArray(e==null?void 0:e.kwardaPrices)?e.kwardaPrices:[],d=Qc(r);if(d){const c=i.find(f=>Qc(f)===d&&ko(f==null?void 0:f.price)!==null);if(c)return ko(c.price)??s}for(const c of i){const f=ko(c==null?void 0:c.price);if(f!==null)return f}}return s}const n0=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});new Map(Vh.map(e=>[e.id,e.nama]));function s0(e){const t=Number(e);return Number.isFinite(t)?t:0}function Vd(e){return n0.format(s0(e))}const i0="https://gerakin.id",o0="/api/v1",kr=`${i0}${o0}`,l0={Accept:"application/json"};function d0(e={}){const t=new Headers(e.headers??{});Object.entries(l0).forEach(([r,n])=>{t.has(r)||t.set(r,n)}),e.body&&!(e.body instanceof FormData)&&t.set("Content-Type","application/json");const a=fe.getToken();return a&&t.set("Authorization",`Bearer ${a}`),t}async function c0(e){try{return await e.json()}catch{return{}}}function u0(e){const t=e||"Akses tidak sah. Silakan login kembali.",a=new Error(t);return a.isAuthError=!0,a}function Jd(e){throw console.warn("[rest/request] Invalid auth token, logging out",{message:e}),fe.logout(),window.location.hash="/login",u0(e)}function Af(){fe.isTokenExpired()&&Jd("Token telah kedaluwarsa.")}async function Te(e,t={}){Af();const a=e.startsWith("http")?e:`${kr}${e}`,r=await fetch(a,{...t,headers:d0(t)}),n=await c0(r);return r.status===401&&Jd(n==null?void 0:n.message),{response:r,payload:n}}const p0={hero:{pre_title:"Selamat datang",title:"Platform Kolaborasi Anggota Pramuka",description:"Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan."},catalog:[],infos:[]};async function f0(){try{const{response:e,payload:t}=await Te("/homepage",{method:"GET"});if(console.log("[rest/homepage] response",{status:e.status,payload:t}),!e.ok)throw new Error((t==null?void 0:t.message)??"Gagal memuat data beranda.");return t.data??p0}catch(e){throw console.error("[rest/homepage] fetch error",e),new Error(e.message||"Gagal memuat data beranda.")}}function ji(e={}){const t=new URLSearchParams;Object.entries(e).forEach(([r,n])=>{n==null||n===""||t.set(r,String(n))});const a=t.toString();return a?`?${a}`:""}async function Ad(e,t={}){const{response:a,payload:r}=await Te(`/product/${e}${ji(t)}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Gagal memuat daftar produk.");return r.data??{items:[],meta:{}}}async function Pf(e,t){const{response:a,payload:r}=await Te(`/product/${e}/${t}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Produk tidak ditemukan.");return r.data??null}async function eu(e,t={}){const a=ji(t),r=`/category/${encodeURIComponent(e)}/products${a}`,{response:n,payload:s}=await Te(r,{method:"GET"});if(!n.ok)throw new Error(s.message??"Gagal memuat produk kategori.");return s.data??{category:null,items:[],meta:{}}}async function Pd(e,t,a,r="POST"){const n=t?`/product/${e}/${t}`:`/product/${e}`,{response:s,payload:l}=await Te(n,{method:r,body:JSON.stringify(a)});if(!s.ok)throw new Error(l.message??"Gagal menyimpan produk.");return l.data}async function Nf(e,t){const{response:a,payload:r}=await Te(`/product/${e}/${t}`,{method:"DELETE"});if(!a.ok)throw new Error(r.message??"Gagal menghapus produk.");return r.data}async function m0(e,t=[]){const a=[];for(const r of t)a.push(await Nf(e,r));return a}async function $f(e={}){const{response:t,payload:a}=await Te(`/product/kwarda${ji(e)}`,{method:"GET"});if(!t.ok)throw new Error(a.message??"Gagal memuat daftar harga Kwarda.");return a.data??{items:[],meta:{}}}async function h0(e,t){const{response:a,payload:r}=await Te(`/product/kwarda/${e}`,{method:"PUT",body:JSON.stringify(t)});if(!a.ok)throw new Error(r.message??"Gagal memperbarui harga.");return r.data}async function g0(e){const{response:t,payload:a}=await Te("/product/kwarda",{method:"POST",body:JSON.stringify(e)});if(!t.ok)throw new Error(a.message??"Gagal menyimpan harga.");return a.data}async function b0(e){return e.id?h0(e.id,e):g0(e)}async function tu(e){const{response:t,payload:a}=await Te(`/product/kwarda/${e}`,{method:"DELETE"});if(!t.ok)throw new Error(a.message??"Gagal menghapus harga.");return a.data}async function Yd(e={}){const{response:t,payload:a}=await Te(`/product/mitra-stock${ji(e)}`,{method:"GET"});if(!t.ok)throw new Error(a.message??"Gagal memuat stok mitra.");return a.data??{items:[],meta:{}}}async function x0(e={}){const t=e.id??e.productMitraId,a=t?`/product/mitra-stock/${t}`:"/product/mitra-stock",r=t?"PUT":"POST",n={product_id:e.product_id??e.productId,stok:e.stok},{response:s,payload:l}=await Te(a,{method:r,body:JSON.stringify(n)});if(!s.ok)throw new Error(l.message??"Gagal menyimpan stok.");return l.data}async function os(e={}){const{response:t,payload:a}=await Te(`/search/products${ji(e)}`,{method:"GET"});if(!t.ok)throw new Error(a.message??"Gagal memuat hasil pencarian.");return a.data??{items:[],meta:{}}}function y0(e={}){return{html:`
      <section class="space-y-12">
        <header class="flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-primary-600 to-primary-500 p-8 text-white shadow-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p data-hero-pretitle class="text-sm font-medium uppercase tracking-wide text-white/80">Selamat datang</p>
            <h1 data-hero-title class="mt-2 text-3xl font-bold md:text-4xl">Platform Kolaborasi Anggota Pramuka</h1>
            <p data-hero-description class="mt-3 max-w-2xl text-base text-white/90">
              Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan.
            </p>
          </div>
          
        </header>

        <section class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold text-slate-900">Katalog Produk</h2>
            
          </div>
          <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-products>
            ${v0(3)}
          </div>
        </section>

        <section class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold text-slate-900">Informasi Terbaru</h2>
            
          </div>
          <div class="grid gap-4 md:grid-cols-2" data-infos>
            ${w0(3)}
          </div>
        </section>
      </section>
    `,afterRender:async()=>{const t=typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member",a={preTitle:document.querySelector("[data-hero-pretitle]"),title:document.querySelector("[data-hero-title]"),description:document.querySelector("[data-hero-description]")},r=document.querySelector("[data-products]"),n=document.querySelector("[data-infos]"),s=(i=[],d="member")=>{if(r){if(!i.length){r.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">
              ${d==="mitra"?"Belum ada produk mitra tersedia.":"Katalog belum tersedia."}
            </div>
          `;return}r.innerHTML=i.map(c=>L0(c)).join("")}},l=(i=[])=>{if(n){if(!i.length){n.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">
              Belum ada informasi terbaru.
            </div>
          `;return}n.innerHTML=i.map(d=>_0(d)).join("")}};try{let{hero:i,catalog:d,infos:c}=await f0();if(t==="mitra")try{const f=await os({type:"mitra",taxonomy:"product_mitra",per_page:6}),h=Array.isArray(f==null?void 0:f.items)?f.items:[];if(h.length)d=h;else{const y=(d==null?void 0:d.filter(p=>p.type==="mitra"))??[];d=y.length?y:d}if(!(d!=null&&d.length)){const y=await os({type:"mitra",per_page:6});Array.isArray(y==null?void 0:y.items)&&y.items.length&&(d=y.items)}}catch{const h=(d==null?void 0:d.filter(y=>y.type==="mitra"))??[];d=h.length?h:d}console.log("[pages/home] homepage payload",{catalog:d,infos:c}),console.log("[pages/home] catalog categories",d.map(f=>({id:f.id,slug:f.slug,categories:f.categories}))),a.preTitle&&(a.preTitle.textContent=(i==null?void 0:i.pre_title)??a.preTitle.textContent),a.title&&(a.title.textContent=(i==null?void 0:i.title)??a.title.textContent),a.description&&(a.description.textContent=(i==null?void 0:i.description)??a.description.textContent),s(d,t),l(c)}catch(i){console.error("[pages/home] Failed loading homepage data",i);const d='<div class="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">Gagal memuat data beranda.</div>';r&&(r.innerHTML=d),n&&(n.innerHTML=d)}}}}function v0(e){return Array.from({length:e}).map(()=>`
        <div class="skeleton h-80"></div>
      `).join("")}function w0(e){return Array.from({length:e}).map(()=>`
        <div class="skeleton h-64"></div>
      `).join("")}const k0=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"});function S0(e){try{return k0.format(new Date(e))}catch{return""}}function L0(e){const t=(e.categories??[]).slice(0,3),a=e.thumbnail||e.image||"/dummy/products/seragam.svg",r=Wd(e);return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <a href="${e.slug?`/product/${e.slug}`:"#"}" data-link class="relative block h-48 w-full overflow-hidden bg-slate-100">
        <img src="${a}" alt="${e.name}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
      </a>
      <div class="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Produk</p>
          <h3 class="text-xl font-semibold text-slate-900">${e.name}</h3>
        </div>
        <div class="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-500">
          ${t.length?t.map(n=>`<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">${n}</span>`).join(""):'<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">- Belum ada kategori</span>'}
        </div>
        <p class="text-2xl font-bold text-primary-600">${Vd(r)}</p>
        <a href="${e.slug?`/product/${e.slug}`:"#"}" data-link class="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Lihat detail
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function _0(e){const t=(e.categories??[]).slice(0,2);return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div class="relative h-48 w-full overflow-hidden bg-slate-100">
        <img src="${e.image||"/dummy/articles/marketplace.svg"}" alt="${e.title}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <div class="flex flex-1 flex-col gap-3 p-5">
        <div class="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          ${e.date?`<span class="text-slate-400">${S0(e.date)}</span>`:""}
          ${t.length?t.map(a=>`<span class="rounded-full bg-primary-50 px-3 py-1 text-primary-600">${a}</span>`).join(""):'<span class="rounded-full bg-slate-100 px-3 py-1 text-slate-500">- Belum ada kategori</span>'}
        </div>
        <h3 class="text-lg font-semibold text-slate-900">${e.title}</h3>
        <div class="mt-auto flex items-center gap-1 text-sm font-semibold text-primary-600">
          <a href="${e.link}" data-link class="inline-flex items-center gap-1">Lihat detail <i class="ri-arrow-right-up-line"></i></a>
        </div>
      </div>
    </article>
  `}let Jt,Go=null;function Nd(e){Jt&&e.contains(Jt)||(Jt?e.appendChild(Jt):(Jt=document.createElement("div"),Jt.id="modal-root",Jt.className="fixed inset-0 z-[210] hidden flex items-center justify-center bg-slate-900/40 px-4 py-6 backdrop-blur",Jt.innerHTML=`
      <div class="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5">
        <div class="flex flex-col gap-4 p-6">
          <div class="flex items-start gap-3">
            <div data-modal-icon class="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
              <i class="ri-error-warning-line text-xl text-red-600"></i>
            </div>
            <div class="flex-1">
              <h2 class="text-base font-semibold text-slate-900" data-modal-title>Konfirmasi</h2>
              <p class="mt-1 text-sm text-slate-600" data-modal-message></p>
            </div>
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" class="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50" data-modal-dismiss>
              Batal
            </button>
            <button type="button" class="rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500" data-modal-confirm>
              Mengerti
            </button>
          </div>
        </div>
      </div>
    `,e.appendChild(Jt),Jt.querySelector("[data-modal-dismiss]").addEventListener("click",Hl),Jt.addEventListener("click",t=>{t.target===Jt&&Hl()}),Jt.querySelector("[data-modal-confirm]").addEventListener("click",()=>{typeof Go=="function"&&Go(),Hl()})))}function Oe({title:e,message:t,confirmLabel:a="Mengerti",cancelLabel:r="Batal",showIcon:n=!0,onConfirm:s}){if(!Jt){console.warn("Modal root missing. Call mountModal(root) first.");return}Jt.querySelector("[data-modal-title]").textContent=e??"",Jt.querySelector("[data-modal-message]").innerHTML=t??"Apakah Anda yakin ingin melanjutkan tindakan ini?",Jt.querySelector("[data-modal-confirm]").innerHTML=a,Jt.querySelector("[data-modal-dismiss]").innerHTML=r;const l=Jt.querySelector("[data-modal-icon]");l&&l.classList.toggle("hidden",!n),Go=s??null,Jt.classList.remove("hidden")}function Hl(){Jt&&(Jt.classList.add("hidden"),Go=null)}function A0(e,t){if(!e.ok||(t==null?void 0:t.status)!=="success"){const a=(t==null?void 0:t.message)??"Gagal memuat data pesanan.";throw new Error(a)}return(t==null?void 0:t.data)??{}}async function zo({page:e=1,per_page:t=10,group:a="all",search:r="",statusCodes:n=[],payment_status:s,type:l,kwarda_id:i}={}){const d=new URLSearchParams;d.set("page",String(e)),d.set("per_page",String(t)),a&&d.set("group",a),Array.isArray(n)&&n.length&&d.set("status",n.join(",")),r&&d.set("search",r),s&&d.set("payment_status",s),l&&d.set("type",l),i&&d.set("kwarda_id",i);const c=await Te(`/admin/orders?${d.toString()}`);return A0(c.response,c.payload)}function P0(e,t){if(!e.ok||(t==null?void 0:t.status)!=="success"){const a=(t==null?void 0:t.message)??"Gagal memuat invoice.";throw new Error(a)}return(t==null?void 0:t.data)??{}}async function $d({type:e,status:t="all",page:a=1,per_page:r=50,month:n,year:s,user_id:l}={}){if(!e)throw new Error("Tipe invoice wajib diisi.");const i=new URLSearchParams;i.set("type",e),i.set("status",t),i.set("page",String(a)),i.set("per_page",String(r)),n&&i.set("month",String(n)),s&&i.set("year",String(s)),l&&i.set("user_id",String(l));const d=await Te(`/admin/invoice?${i.toString()}`);return P0(d.response,d.payload)}function el(e,t){if(!e.ok||(t==null?void 0:t.status)!=="success"){const a=(t==null?void 0:t.message)??"Gagal memuat invoice.";throw new Error(a)}return(t==null?void 0:t.data)??{}}async function as({type:e,status:t="unpaid",page:a=1,per_page:r=10,month:n,year:s}={}){const l=new URLSearchParams;e&&l.set("type",e),l.set("status",t),l.set("page",String(a)),l.set("per_page",String(r)),n&&l.set("month",String(n)),s&&l.set("year",String(s));const i=await Te(`/invoice?${l.toString()}`);return el(i.response,i.payload)}async function N0(e){if(!e)throw new Error("ID invoice tidak valid.");const t=await Te(`/invoice/${e}`);return el(t.response,t.payload)}async function $0(e,{file:t,note:a}={}){if(!e)throw new Error("ID invoice tidak valid.");if(!t)throw new Error("File bukti wajib diisi.");const r=new FormData;r.append("file",t),a&&r.append("note",a);const n=await Te(`/invoice/${e}/proof`,{method:"POST",body:r,headers:{}});return el(n.response,n.payload)}async function T0(e,t){if(!e||!t)throw new Error("Order ID dan tipe invoice wajib diisi.");const a=new URLSearchParams;a.set("type",t);const r=await Te(`/invoice/order/${e}?${a.toString()}`);return el(r.response,r.payload)}const au=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),E0=new Intl.NumberFormat("id-ID");function j0(){return{html:`
      <section class="space-y-10" data-dashboard-shell>
        <header class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-primary-500 p-8 text-white shadow-xl">
          <div class="absolute -right-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 rotate-12 rounded-full bg-white/10 blur-3xl md:block"></div>
          <div class="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div class="max-w-2xl space-y-2">
              <p class="text-sm font-semibold uppercase tracking-wide text-white/70" data-dash-role>Dashboard</p>
              <h1 class="text-3xl font-semibold md:text-4xl">
                Halo, <span data-dash-name>Pengguna</span>
              </h1>
              <p class="text-sm text-white/80" data-dash-helper>Memuat ringkasan...</p>
            </div>
          </div>
        </header>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-slate-900">Ringkasan Cepat</h2>
          </div>
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-stat-grid>
            ${C0(4)}
          </div>
        </section>

        <section class="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold text-slate-900">Data Terbaru</h2>
              <span class="text-xs text-slate-500">Diambil cepat (limit 5)</span>
            </div>
            <div class="space-y-3" data-primary-list>
              ${M0(3)}
            </div>
          </div>
          <aside class="space-y-4 rounded-3xl bg-white p-6 shadow-xl">
            <div class="flex items-start justify-between">
              <div>
                <h2 class="text-base font-semibold text-slate-900">Info Tambahan</h2>
                <p class="text-xs text-slate-500">Tagihan / pengumuman ringkas</p>
              </div>
              <i class="ri-information-line text-2xl text-primary-500"></i>
            </div>
            <div class="space-y-3" data-secondary-list>
              ${q0(2)}
            </div>
          </aside>
        </section>
      </section>
    `,afterRender:async()=>{const e=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member").toLowerCase(),t=document.querySelector("[data-dash-name]"),a=document.querySelector("[data-dash-helper]"),r=document.querySelector("[data-dash-id]"),n=document.querySelector("[data-dash-region]"),s=document.querySelector("[data-dash-role]"),l=document.querySelector("[data-stat-grid]"),i=document.querySelector("[data-primary-list]"),d=document.querySelector("[data-secondary-list]");if(s){const k=e&&typeof e=="string"?e.replace("_"," "):"pengguna";s.textContent=`Dashboard ${k}`}t&&(t.textContent=typeof(fe==null?void 0:fe.getName)=="function"?fe.getName():"Pengguna"),r&&(r.textContent=typeof(fe==null?void 0:fe.getId)=="function"?fe.getId():"-"),n&&(n.textContent=typeof(fe==null?void 0:fe.getKwardaName)=="function"?fe.getKwardaName():"-"),await({super_admin:()=>h(!0),admin_kga:()=>h(!1),admin_kwarda:y,mitra:p,anggota:w,umum:b}[e]??w)();async function h(k){var I,j,W,F,q;a&&(a.textContent="Ringkasan cepat pesanan & tagihan");try{const[J,P,C]=await Promise.all([zo({page:1,per_page:5,group:"active"}),$d({type:"kwarda_to_kga",status:"unpaid",per_page:5}),$d({type:"kga_to_mitra",status:"unpaid",per_page:5})]);_([{label:"Pesanan aktif",value:((I=J==null?void 0:J.meta)==null?void 0:I.total)??0,icon:"ri-shopping-bag-2-line"},{label:"Tagihan kwarda→KGA",value:((j=P==null?void 0:P.meta)==null?void 0:j.total)??((W=P==null?void 0:P.items)==null?void 0:W.length)??0,icon:"ri-bill-line"},{label:"Tagihan KGA→Mitra",value:((F=C==null?void 0:C.meta)==null?void 0:F.total)??((q=C==null?void 0:C.items)==null?void 0:q.length)??0,icon:"ri-hand-coin-line"},{label:"Role",value:k?"Super Admin":"Admin KGA",icon:"ri-shield-line"}]),i&&(i.innerHTML=S((J==null?void 0:J.items)??[])),d&&(d.innerHTML=A(((P==null?void 0:P.items)??[]).concat((C==null?void 0:C.items)??[]),!0))}catch(J){console.error("[dashboard admin_kga] load failed",J),L()}}async function y(){var k,I;a&&(a.textContent="Pesanan Kwarda terbaru");try{const j=await zo({page:1,per_page:5,group:"active"});_([{label:"Pesanan aktif",value:((k=j==null?void 0:j.meta)==null?void 0:k.total)??0,icon:"ri-briefcase-2-line"},{label:"Pesanan selesai",value:((I=j==null?void 0:j.meta)==null?void 0:I.total_completed)??0,icon:"ri-check-double-line"}]),i&&(i.innerHTML=S((j==null?void 0:j.items)??[])),d&&(d.innerHTML=Nn("Tidak ada data tambahan."))}catch(j){console.error("[dashboard kwarda] load failed",j),L()}}async function p(){var k,I,j,W;a&&(a.textContent="Proyek & tagihan mitra terbaru");try{const[F,q]=await Promise.all([as({type:"kga_to_mitra",status:"all",per_page:5}),as({type:"mitra_to_kga",status:"all",per_page:5})]);_([{label:"Invoice KGA→Mitra",value:((k=F==null?void 0:F.meta)==null?void 0:k.total)??((I=F==null?void 0:F.items)==null?void 0:I.length)??0,icon:"ri-file-list-2-line"},{label:"Invoice Mitra→KGA",value:((j=q==null?void 0:q.meta)==null?void 0:j.total)??((W=q==null?void 0:q.items)==null?void 0:W.length)??0,icon:"ri-bill-line"}]),i&&(i.innerHTML=A((F==null?void 0:F.items)??[],!1,"PSN")),d&&(d.innerHTML=A((q==null?void 0:q.items)??[],!1))}catch(F){console.error("[dashboard mitra] load failed",F),L()}}async function w(){var k,I;a&&(a.textContent="Pesanan & tagihan terbaru");try{const j=await as({type:"anggota_to_kwarda",status:"all",per_page:5});_([{label:"Tagihan aktif",value:((k=j==null?void 0:j.meta)==null?void 0:k.total)??((I=j==null?void 0:j.items)==null?void 0:I.length)??0,icon:"ri-file-text-line"}]),i&&(i.innerHTML=A((j==null?void 0:j.items)??[],!1)),d&&(d.innerHTML=Nn(""))}catch(j){console.error("[dashboard anggota] load failed",j),L()}}function b(){var I;a&&(a.textContent="Pesanan umum akan muncul di sini.");const k=(I=document.querySelector("[data-secondary-list]"))==null?void 0:I.closest("aside");k&&k.classList.add("hidden"),l&&(l.innerHTML=`
            <article class="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
              <p class="text-sm font-semibold text-slate-900">Belum ada ringkasan</p>
              <p class="text-xs text-slate-500 mt-1">Pesanan Anda akan tampil setelah checkout pertama.</p>
            </article>
          `),i&&(i.innerHTML=`
            <article class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm text-sm text-slate-600">
              Belum ada pesanan. Mulai belanja di katalog produk.
              <div class="mt-3">
                <a href="/products" data-link class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-500">
                  Lihat Produk
                  <i class="ri-arrow-right-line text-base"></i>
                </a>
              </div>
            </article>
          `)}function _(k){if(l){if(!k.length){l.innerHTML=Nn("Belum ada data.");return}l.innerHTML=k.map(I=>`
            <article class="flex flex-col justify-between gap-3 rounded-3xl border border-white/0 bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">${I.label??"-"}</p>
                  <p class="mt-1 text-2xl font-semibold text-slate-900">${typeof I.value=="number"?E0.format(I.value??0):I.value??"-"}</p>
                </div>
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <i class="${I.icon??"ri-pie-chart-line"} text-xl"></i>
                </span>
              </div>
            </article>
          `).join("")}}function S(k=[]){return k.length?k.slice(0,5).map(I=>{const j=`/dashboard/orders/manage/${I.id??I.orderId??""}`;return`
              <article class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm font-semibold text-slate-900">${I.code??I.number??I.id??"-"}</p>
                    <p class="text-xs text-slate-500">${I0(I.createdAt??I.created_at)}</p>
                  </div>
                  <span class="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-semibold text-primary-700">${I.statusLabel??I.status??"-"}</span>
                </div>
                <div class="mt-2 flex items-center justify-between text-sm text-slate-600">
                  <span>Total ${au.format(I.total??0)}</span>
                  <a href="${j}" data-link class="text-primary-600 text-xs font-semibold hover:underline">Detail</a>
                </div>
              </article>
            `}).join(""):Nn("Tidak ada pesanan terbaru.")}function A(k=[],I=!1,j=""){return k.length?k.slice(0,5).map(W=>{const F=j&&W.project_code?`${j}-${W.project_code}`:W.code??W.number??W.id??"-",q=au.format(W.total??0),J=(W.status??"").toLowerCase()==="paid"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700",P=I?`/dashboard/tagihan/${W.id??W.code??""}`:`/dashboard/invoice/detail/${W.id??W.code??""}`;return`
              <article class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div class="flex items-center justify-between">
                  <p class="text-sm font-semibold text-slate-900">${F}</p>
                  <span class="rounded-full px-3 py-1 text-[11px] font-semibold ${J}">${W.status??"-"}</span>
                </div>
                <div class="mt-2 flex items-center justify-between text-sm text-slate-600">
                  <span>${q}</span>
                  <a href="${P}" data-link class="text-primary-600 text-xs font-semibold hover:underline">Detail</a>
                </div>
              </article>
            `}).join(""):Nn("Tidak ada tagihan.")}function L(){l&&(l.innerHTML=Nn("Gagal memuat ringkasan.")),i&&(i.innerHTML=Nn("")),d&&(d.innerHTML=Nn(""))}}}}function C0(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-40 rounded-3xl"></div>').join("")}function q0(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-24 rounded-3xl"></div>').join("")}function M0(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-32 rounded-3xl"></div>').join("")}function Nn(e){return`
          <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-6 text-center text-sm text-slate-500">
      ${e??""}
          </div>
        `}function I0(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(e))}catch{return"-"}}function Tf(e,t){if(!e.ok||(t==null?void 0:t.status)!=="success"){const a=(t==null?void 0:t.message)??"Gagal memuat data pesanan.";throw new Error(a)}return(t==null?void 0:t.data)??{}}async function D0({page:e=1,per_page:t=10,group:a="all"}={}){const r=new URLSearchParams;r.set("page",String(e)),r.set("per_page",String(t)),a&&r.set("group",a);const n=await Te(`/orders?${r.toString()}`);return Tf(n.response,n.payload)}async function Wo(e){if(!e)throw new Error("ID pesanan tidak valid.");const t=await Te(`/orders/${e}`);return Tf(t.response,t.payload)}const R0={MK:"Menunggu Konfirmasi Kwarda",MG:"Menunggu Konfirmasi KGA",PG:"Proses Pengadaan",PP:"Proses Produksi",PD:"Proses Distribusi",DA:"Dalam Antrian",DK:"Dikemas",MA:"Menunggu Diambil Anggota",PA:"Pengiriman ke Alamat Anggota",PS:"Pemesanan Selesai",CB:"Dibatalkan"},xi={ORDER_PENDING_KWARDA:"MK",ORDER_PENDING_KGA:"MG",ORDER_IN_QUEUE:"DA",ORDER_AWAITING_PICKUP:"MA",ORDER_IN_TRANSIT:"PA"},F0={BT:"Belum Terbayar",PA:"Pembayaran Anggota Selesai",PK:"Pembayaran Kwarda Selesai",TP:"Terbayar Ke Mitra Sebagian",TF:"Terbayar"},Kl={active:"bg-primary-50 text-primary-600",pending:"bg-amber-50 text-amber-600",completed:"bg-emerald-50 text-emerald-600"},ru={pending:"bg-amber-50 text-amber-600",success:"bg-emerald-50 text-emerald-600"},O0=[{id:"all",label:"Semua"},{id:"active",label:"Aktif"},{id:"cancelled",label:"Dibatalkan"},{id:"completed",label:"Selesai"}];function Ci(e){if(!e)return"-";const t=String(e),a=t.toUpperCase();return R0[a]??t}function Xd(e){if(!e)return"-";const t=String(e),a=t.toUpperCase();return F0[a]??t}function B0(e){return e?e==="PS"?Kl.completed:e==="CB"?"bg-red-50 text-red-600":Kl.active:Kl.pending}function U0(e){return!e||e==="BT"?ru.pending:ru.success}const H0=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function K0(){return{html:`
      <section class="space-y-6">
        <header class="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Pesanan</p>
            <h1 class="text-2xl font-semibold text-slate-900">Riwayat Pesanan Anda</h1>
            <p class="text-sm text-slate-500">Pantau status dan kelola pesanan aktif.</p>
          </div>
          <a
            href="/dashboard"
            data-link
            class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Kembali ke dashboard
            <i class="ri-arrow-right-up-line text-base"></i>
          </a>
        </header>

        <div class="flex flex-wrap gap-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm" data-order-filter>
          ${O0.map((e,t)=>z0(e,t===0)).join("")}
        </div>

        <div class="flex flex-col gap-4" data-order-list>
          ${nu(3)}
        </div>

        <div data-order-pagination></div>
      </section>
    `,afterRender:async({navigate:e})=>{const t=document.querySelector("[data-order-list]"),a=document.querySelector("[data-order-filter]"),r=document.querySelector("[data-order-pagination]"),n={orders:[],meta:null,activeFilter:"active",page:1,perPage:6};function s(){a==null||a.querySelectorAll("button").forEach(c=>{const f=c.dataset.filterId===n.activeFilter;c.classList.remove("bg-primary-600","text-white","ring-2","ring-primary-200","bg-slate-100","text-slate-600"),f?c.classList.add("bg-primary-600","text-white","ring-2","ring-primary-200"):c.classList.add("bg-slate-100","text-slate-600")})}async function l(){t&&(t.innerHTML=nu(2)),r&&(r.innerHTML="");try{const c=await D0({page:n.page,per_page:n.perPage,group:n.activeFilter});n.orders=Array.isArray(c.items)?c.items:[],n.meta=c.meta??null,i(),r&&n.meta&&(r.innerHTML=d(n.meta))}catch(c){console.error("Gagal memuat daftar pesanan",c),t&&(t.innerHTML=V0("Tidak dapat memuat riwayat pesanan saat ini."))}}function i(){if(t){if(!n.orders.length){t.innerHTML=W0();return}t.innerHTML=n.orders.map(c=>G0(c)).join("")}}function d(c){if(!c)return"";const f=c.total??0,h=c.per_page??1,y=c.page??1,p=c.total_pages??Math.max(1,Math.ceil((f||0)/(h||1)));return f<=h?"":`
          <div class="flex flex-wrap items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
            <p>${f} pesanan • Halaman ${y} dari ${p}</p>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
                data-pagination-action="prev"
                ${y<=1?"disabled":""}
              >
                Sebelumnya
              </button>
              <button
                type="button"
                class="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
                data-pagination-action="next"
                ${y>=p?"disabled":""}
              >
                Berikutnya
              </button>
            </div>
          </div>
        `}a==null||a.addEventListener("click",c=>{const f=c.target.closest("[data-filter-id]");if(!f)return;const h=f.dataset.filterId;!h||n.activeFilter===h||(n.activeFilter=h,n.page=1,s(),l())}),r==null||r.addEventListener("click",c=>{const f=c.target.closest("[data-pagination-action]");if(!f||f.disabled)return;const h=f.dataset.paginationAction;if(h==="prev"&&n.page>1&&(n.page-=1,l()),h==="next"&&n.meta){const y=n.meta.total_pages??Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<y&&(n.page+=1,l())}}),t==null||t.addEventListener("click",c=>{const f=c.target.closest("[data-order-detail]");f&&(c.preventDefault(),e(`/dashboard/order/${f.dataset.orderDetail}`))}),s(),l()}}}function G0(e){const t=e.rejectionNote;return`
    <article class="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-sm font-semibold text-slate-900">${e.number??e.id}</p>
          <p class="text-xs text-slate-500">${J0(e.createdAt)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-full px-3 py-1 text-xs font-semibold ${B0(e.status)}">
            ${Ci(e.status??e.statusLabel)}
          </span>
          <span class="rounded-full px-3 py-1 text-xs font-semibold ${U0(e.paymentStatus)}">
            ${Xd(e.paymentStatus??e.paymentStatusLabel)}
          </span>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-slate-600">${e.itemCount??0} item • ${H0.format(e.total??0)}</p>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            data-order-detail="${e.id}"
          >
            Detail pesanan
            <i class="ri-arrow-right-line text-base"></i>
          </button>
        </div>
      </div>
      ${t?`<div class="rounded-2xl border border-red-100 bg-red-50/70 px-4 py-3 text-xs font-semibold text-red-700">
              Catatan penolakan: ${t}
            </div>`:""}
    </article>
  `}function z0(e,t){return`
    <button
      type="button"
      data-filter-id="${e.id}"
      class="rounded-full px-4 py-2 text-sm font-semibold transition ${t?"bg-primary-600 text-white ring-2 ring-primary-200":"bg-slate-100 text-slate-600"}"
    >
      ${e.label}
    </button>
  `}function nu(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-32 rounded-3xl"></div>').join("")}function W0(){return`
    <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-10 text-center">
      <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-500">
        <i class="ri-archive-line text-2xl"></i>
      </div>
      <p class="mt-4 text-base font-semibold text-slate-700">Belum ada pesanan dengan filter ini</p>
      <p class="mt-2 text-sm text-slate-500">Ubah filter atau buka katalog produk untuk melakukan pembelian.</p>
      <a href="/products" data-link class="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-500">
        Katalog Produk
        <i class="ri-arrow-right-line text-base"></i>
      </a>
    </div>
  `}function V0(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function J0(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return"-"}}function Bs(e,t){if(!e.ok){const a=(t==null?void 0:t.message)??"Gagal memuat data bidding.";throw new Error(a)}return t&&typeof t=="object"?t.data??t:{}}function Ef(e={}){const t=new URLSearchParams;return Object.entries(e).forEach(([a,r])=>{r==null||r===""||t.set(a,String(r))}),t}async function Y0(e={}){const t=Ef({page:e.page??1,per_page:e.per_page??6,status:e.status,search:e.search}),a=await Te(`/bidding?${t.toString()}`);return Bs(a.response,a.payload)}async function X0(e){if(!e)throw new Error("ID bidding tidak valid.");const t=await Te(`/bidding/${e}`);return Bs(t.response,t.payload)}async function Z0(e={}){const t=Ef({page:e.page??1,per_page:e.per_page??8,status:e.status,search:e.search}),a=await Te(`/admin/bidding?${t.toString()}`);return Bs(a.response,a.payload)}async function Q0(e){if(!e)throw new Error("ID bidding tidak valid.");const t=await Te(`/admin/bidding/${e}`);return Bs(t.response,t.payload)}async function eg(e,t={}){if(!e)throw new Error("ID bidding tidak valid.");const a=await Te(`/admin/bidding/${e}/accept`,{method:"POST",body:JSON.stringify(t)});return Bs(a.response,a.payload)}async function su(e,t,{method:a="POST"}={}){if(!e)throw new Error("ID bidding tidak valid.");const r=await Te(`/bidding/${e}/offer`,{method:a,body:JSON.stringify(t)});return Bs(r.response,r.payload)}let Et;const iu={success:"bg-primary-600 text-white",error:"bg-red-600 text-white",info:"bg-slate-800 text-white",warning:"bg-amber-500 text-white"};function jf(e){const t=e||document.body;if(console.log("[Toast] mountToast called",{hasContainer:!!Et,host:t}),Et){t&&!t.contains(Et)&&(console.log("[Toast] re-attach existing container"),t.appendChild(Et));return}Et=document.createElement("div"),Et.id="toast-root",Et.className="pointer-events-none fixed top-6 right-6 z-[350] flex w-full max-w-sm flex-col gap-3",Et.style.position="fixed",Et.style.top="24px",Et.style.right="24px",Et.style.zIndex="20000",Et.style.pointerEvents="none",Et.style.display="flex",Et.style.flexDirection="column",Et.style.gap="12px",Et.style.maxWidth="360px",Et.style.width="360px",Et.style.minHeight="1px",Et.style.background="transparent",Et.style.visibility="visible",Et.style.opacity="1",t&&t.appendChild(Et),console.log("[Toast] container created and mounted")}function ge({title:e,message:t,type:a="success",duration:r=3200}){if(console.log("[Toast] showToast called",{title:e,message:t,type:a,duration:r,hasContainer:!!Et}),!Et){const d=document.body||document.getElementById("app");jf(d)}if(!Et)return;const n=iu[a]??iu.info,s=document.createElement("div");s.className=`pointer-events-auto overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 ${n}`,s.style.pointerEvents="auto",s.style.opacity="1",s.style.visibility="visible",s.style.display="block",s.style.minWidth="260px",s.style.maxWidth="360px",s.style.padding="12px 14px",s.style.position="relative",s.style.zIndex="21000",s.innerHTML=`
    <div class="flex items-start gap-3 p-4">
      <i class="ri-information-line text-lg"></i>
      <div class="flex-1">
        <p class="text-sm font-semibold">${e??""}</p>
        ${t?`<p class="mt-1 text-sm font-medium">${t}</p>`:""}
      </div>
      <button type="button" aria-label="Tutup" class="text-lg transition hover:opacity-80">
        <i class="ri-close-line"></i>
      </button>
    </div>
  `;const l=s.querySelector("button"),i=()=>{s.classList.add("animate-fade-out"),setTimeout(()=>{s.remove(),console.log("[Toast] disposed")},180)};l.addEventListener("click",i,{once:!0}),Et.appendChild(s),console.log("[Toast] toast appended",{containerChildren:Et.childElementCount,containerRect:Et.getBoundingClientRect(),bodyRect:document.body.getBoundingClientRect()}),requestAnimationFrame(()=>{console.log("[Toast] raf visible check",{offsetTop:s.offsetTop,offsetLeft:s.offsetLeft,width:s.offsetWidth,height:s.offsetHeight,containerRect:Et.getBoundingClientRect(),bodyRect:document.body.getBoundingClientRect()})}),setTimeout(i,r)}const tg=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function ag(){return{html:`
      <section class="space-y-6">
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Bidding Terbuka</p>
              <h1 class="text-2xl font-semibold text-slate-900">Daftar Bidding</h1>
              <p class="text-sm text-slate-500">Pilih peluang yang sesuai kapasitas produksi Anda.</p>
            </div>
            <div class="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                placeholder="Cari kode, kwarda, atau keterangan..."
                class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200 sm:w-64"
                data-bidding-search
              />
              <select
                class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200"
                data-bidding-filter
              >
                <option value="open">Bidding Aktif</option>
                <option value="closed">Selesai (ditutup)</option>
                <option value="">Semua Status</option>
              </select>
            </div>
          </div>
        </header>

        <div class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="space-y-4" data-bidding-list>
            <div class="skeleton h-48 rounded-3xl"></div>
            <div class="skeleton h-48 rounded-3xl"></div>
            <div class="skeleton h-48 rounded-3xl"></div>
          </div>
          <div class="mt-6 flex items-center justify-between text-sm text-slate-600" data-bidding-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-bidding-list]"),t=document.querySelector("[data-bidding-pagination]"),a=document.querySelector("[data-bidding-search]"),r=document.querySelector("[data-bidding-filter]"),n={page:1,perPage:6,search:"",status:"open",meta:null,items:[]};function s(){if(e){if(!n.items.length){e.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center text-sm text-slate-600">
              Belum ada bidding yang cocok dengan filter saat ini.
            </div>
          `,t==null||t.classList.add("hidden");return}e.innerHTML=n.items.map(d=>{var c,f;return`
              <article class="flex flex-col gap-4 rounded-3xl border border-slate-100 p-5 shadow-sm transition hover:border-primary-200 sm:flex-row sm:items-center">
                <div class="flex-1">
                  <div class="flex items-center gap-3 text-xs text-slate-500">
                    <span>${((c=d.kwarda)==null?void 0:c.name)??"Kwarda tidak dikenal"}</span>
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      ${((f=d.order)==null?void 0:f.code)??"—"}
                    </span>
                  </div>
                  <h2 class="mt-2 text-lg font-semibold text-slate-900">${d.kode??"Bidding"}</h2>
                  <p class="text-sm text-slate-500 line-clamp-2">${d.description??"Tidak ada deskripsi."}</p>
                  <div class="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span class="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-600">Nilai ${tg.format(d.value)}</span>
                    <span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">Volume ${d.volume} pcs</span>
                    <span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">Deadline ${ng(d.deadline)}</span>
                    ${d.hasBid?'<span class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Sudah Bid</span>':""}
                  </div>
                </div>
                <div class="flex items-center gap-3 sm:flex-col sm:items-end">
                  <span class="rounded-full border ${String(d.status??"").toLowerCase()==="closed"?"border-red-200 text-red-600 bg-red-50":"border-slate-200 text-slate-600"} px-4 py-2 text-xs font-semibold">
                    ${rg(d.status??"—")}${String(d.status??"").toLowerCase()==="closed"?" • Ditutup":""}
                  </span>
                  <a href="/dashboard/bidding/detail/${d.id}" data-link class="inline-flex items-center gap-1 rounded-full border border-primary-600 px-4 py-2 text-sm font-semibold text-primary-600 transition hover:bg-primary-50">
                    Lihat Detail
                    <i class="ri-arrow-right-line text-sm"></i>
                  </a>
                </div>
              </article>
            `}).join(""),t==null||t.classList.remove("hidden")}}function l(){if(!t||!n.meta)return;const{page:d,per_page:c,total:f}=n.meta,h=Math.max(1,Math.ceil((f??0)/c));t.innerHTML=`
          <div class="flex items-center gap-2">
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="prev" ${d<=1?"disabled":""}>Sebelumnya</button>
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="next" ${d>=h?"disabled":""}>Berikutnya</button>
          </div>
          <p>${f??0} bidding • Halaman ${d} dari ${h}</p>
        `}async function i(){e&&(e.innerHTML=`
            <div class="skeleton h-48 rounded-3xl"></div>
            <div class="skeleton h-48 rounded-3xl"></div>
            <div class="skeleton h-48 rounded-3xl"></div>
          `);try{const d=await Y0({page:n.page,per_page:n.perPage,status:n.status,search:n.search});n.items=d.items??[],n.meta=d.meta??null,s(),l()}catch(d){console.error("[bidding-list] gagal memuat",d),e&&(e.innerHTML=`
              <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-10 text-center text-sm text-red-600">
                Tidak dapat memuat bidding saat ini.
              </div>
            `)}}a==null||a.addEventListener("keypress",d=>{d.key==="Enter"&&(d.preventDefault(),n.page=1,n.search=a.value.trim(),i())}),r==null||r.addEventListener("change",d=>{n.status=d.target.value,n.page=1,i()}),t==null||t.addEventListener("click",d=>{const c=d.target.closest("button");if(!c||c.disabled)return;const f=c.dataset.action;if(f==="prev"&&n.page>1)n.page-=1,i();else if(f==="next"&&n.meta){const h=Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<h&&(n.page+=1,i())}}),r.value=n.status,i()}}}function rg(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}function ng(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"short",year:"numeric"}).format(new Date(e))}catch{return"-"}}function ou(e,t){e&&(t?(e.dataset.originalLabel||(e.dataset.originalLabel=e.innerHTML),e.disabled=!0,e.classList.add("btn-loading")):(e.disabled=!1,e.classList.remove("btn-loading"),e.dataset.originalLabel&&(e.innerHTML=e.dataset.originalLabel,delete e.dataset.originalLabel)))}async function mt(e,t){ou(e,!0);try{await t()}finally{ou(e,!1)}}const Gl=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function sg(e={}){return{html:`
      <section class="space-y-6" data-bidding-detail>
        <header class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-primary-500 p-6 text-white shadow-lg">
          <div class="relative z-[1] flex flex-col gap-3">
            <div class="flex flex-wrap items-center gap-3">
              <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-100 ring-1 ring-white/10">Detail Bidding</span>
              <span class="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-green-100" data-bidding-status></span>
            </div>
            <h1 class="text-3xl font-bold tracking-tight" data-bidding-code>Loading...</h1>
            <p class="text-sm text-slate-200" data-bidding-deadline></p>
          </div>
          <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_80%_0,rgba(255,255,255,0.06),transparent_25%)]"></div>
        </header>

        <div class="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <article class="space-y-5">
            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div class="grid gap-4 sm:grid-cols-2">
                <div class="space-y-1">
                  <p class="text-xs uppercase tracking-wide text-slate-400">Info Kwarda</p>
                  <p class="text-lg font-semibold text-slate-900" data-bidding-kwarda>-</p>
                  <p class="text-xs text-slate-500" data-bidding-kwarda-phone></p>
                  <p class="text-xs text-slate-500" data-bidding-kwarda-address></p>
                </div>
                <div class="space-y-2">
                  <p class="text-xs uppercase tracking-wide text-slate-400">Status & Nilai</p>
                  <p class="text-xl font-bold text-slate-900" data-bidding-value>-</p>
                  <span class="inline-flex w-fit items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700" data-bidding-status-pill>-</span>
                </div>
              </div>
            </div>

            <div class="rounded-3xl bg-white p-6 shadow-sm">
              <h2 class="text-lg font-semibold text-slate-900">Deskripsi</h2>
              <p class="mt-2 text-sm text-slate-600" data-bidding-description>Memuat detail bidding...</p>
            </div>

            <div class="rounded-3xl bg-white p-6 shadow-sm">
              <h3 class="text-base font-semibold text-slate-900">Detail Produk</h3>
              <div class="mt-3 space-y-3" data-bidding-items>
                <div class="skeleton h-12 rounded-2xl"></div>
                <div class="skeleton h-12 rounded-2xl"></div>
              </div>
            </div>

            <div class="lg:hidden">
              <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 class="text-base font-semibold text-slate-900">Form Penawaran</h3>
                <p class="text-sm text-slate-500">Klik tombol untuk mengisi atau memperbarui penawaran Anda.</p>
                <button
                  type="button"
                  class="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
                  data-action="open-offer-modal"
                >
                  <i class="ri-add-line text-base"></i>
                  <span data-offer-trigger-label>Ajukan Penawaran</span>
                </button>
                <div class="mt-2 flex flex-wrap items-center gap-3 text-sm">
                  <p class="text-emerald-600" data-bidding-offer-status></p>
                  <button
                    type="button"
                    class="hidden rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-300"
                    data-action="delete-offer"
                  >
                    Hapus penawaran
                  </button>
                </div>
              </div>
            </div>
            <div class="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
              <h3 class="text-base font-semibold text-slate-900">Penawaran Terakhir</h3>
              <div class="mt-3 space-y-3" data-bidding-offers>
                <div class="skeleton h-12 rounded-2xl"></div>
                <div class="skeleton h-12 rounded-2xl"></div>
              </div>
            </div>
          </article>

          <aside class="hidden md:block self-start space-y-4">
            <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 class="text-base font-semibold text-slate-900">Form Penawaran</h3>
              <p class="text-sm text-slate-500">Klik tombol untuk mengisi atau memperbarui penawaran Anda.</p>
              <button
                type="button"
                class="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
                data-action="open-offer-modal"
              >
                <i class="ri-add-line text-base"></i>
                <span data-offer-trigger-label>Ajukan Penawaran</span>
              </button>
              <div class="mt-2 flex flex-wrap items-center gap-3 text-sm">
                <p class="text-emerald-600" data-bidding-offer-status></p>
                <button
                  type="button"
                  class="hidden rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-300"
                  data-action="delete-offer"
                >
                  Hapus penawaran
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `,afterRender:async()=>{var C;const t=(C=e==null?void 0:e.params)==null?void 0:C.id,a=document.querySelector("[data-bidding-detail]");if(!t||!a)return;const r=a.querySelector("[data-bidding-status]"),n=a.querySelector("[data-bidding-status-pill]"),s=a.querySelector("[data-bidding-code]"),l=a.querySelector("[data-bidding-description]"),i=a.querySelector("[data-bidding-deadline]"),d=a.querySelector("[data-bidding-kwarda]"),c=a.querySelector("[data-bidding-value]"),f=a.querySelector("[data-bidding-kwarda-phone]"),h=a.querySelector("[data-bidding-kwarda-address]"),y=a.querySelector("[data-bidding-items]"),p=a.querySelector("[data-bidding-offers]"),w=a.querySelectorAll("[data-bidding-offer-status]"),b=a.querySelectorAll('[data-action="open-offer-modal"]'),_=a.querySelectorAll('[data-action="delete-offer"]'),S=a.querySelectorAll("[data-offer-trigger-label]");let A=null,L="POST";const k=()=>{const M=document.getElementById("app")||document.body;return!(!M||(Nd(M),!document.getElementById("modal-root")))},I=M=>M?String(M).replace("_"," "):"-",j=()=>{const M=A!=null&&A.hasBid?"Perbarui Penawaran":"Ajukan Penawaran";S.forEach(D=>{D.textContent=M})},W=(M=[])=>{if(p){if(!M.length){p.innerHTML='<p class="text-xs text-slate-500">Belum ada penawaran.</p>';return}p.innerHTML=M.map(D=>`
              <div class="flex items-center justify-between rounded-2xl border ${String(D.status??"").toLowerCase()==="selected"?"border-emerald-200 bg-emerald-50/60":"border-slate-100"} px-4 py-3">
                <div class="flex items-center gap-2">
                  <p class="text-sm font-semibold text-slate-900">${D.mitra}</p>
                  ${String(D.status??"").toLowerCase()==="selected"?'<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">Pemenang</span>':""}
                </div>
                <p class="text-xs text-slate-500">Status ${D.status}</p>
              </div>
            `).join("")}},F=M=>{var Q;if(!w.length)return;const D=String(M.status??"").toLowerCase()==="closed";if(M.hasBid){const le=((Q=M.userOffer)==null?void 0:Q.status)??"Menunggu";w.forEach(se=>{se.textContent=`Penawaran Anda (${le}) tercatat.`}),_.forEach(se=>se.classList.remove("hidden"))}else w.forEach(le=>le.textContent=""),_.forEach(le=>le.classList.add("hidden"));D&&w.forEach(le=>{le.textContent="Bidding sudah ditutup."})},q=async M=>{var ce;let D={};try{const me=await Yd({per_page:200});D=Object.fromEntries((me.items??[]).map(re=>[re.productId,re.stock??0]))}catch(me){console.warn("[bidding-detail] gagal memuat stok mitra",me)}const Q=M.userOffer;L=M.hasBid?"PUT":"POST";const le={};((Q==null?void 0:Q.items)??[]).forEach(me=>{me!=null&&me.product_id&&(le[me.product_id]=me)});const X=`
          <div class="max-h-[70vh] overflow-y-auto pr-1 space-y-4 text-sm text-slate-600 custom-scroll">
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk diminta</p>
              <div class="space-y-3">
                ${(M.items??[]).map(me=>{var re,v;return`
              <div class="rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <p class="text-sm font-semibold text-slate-900">${me.name}</p>
                    <p class="text-xs text-slate-500">Permintaan: ${me.quantity??0} pcs</p>
                    <p class="text-xs text-slate-500">Stok Anda: ${Number.isFinite(D[me.id])?`${D[me.id]} pcs`:"0 pcs"}</p>
                    <p class="text-xs text-slate-500">Harga perkiraan: ${Gl.format(me.price??0)}</p>
                  </div>
                  <span class="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-primary-600 border border-primary-100">Produk</span>
                </div>
                <div class="mt-3 grid gap-3 sm:grid-cols-2">
                  <label class="flex flex-col gap-1 text-xs font-semibold text-slate-700">
                    Stok ditawarkan
                    <input
                      type="number"
                      min="0"
                      data-offer-stock="${me.id}"
                      class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                      value="${((re=le[me.id])==null?void 0:re.stock)??""}"
                      placeholder="cth: ${me.quantity??0}"
                    />
                  </label>
                  <label class="flex flex-col gap-1 text-xs font-semibold text-slate-700">
                    Estimasi (hari)
                    <input
                      type="number"
                      min="1"
                      data-offer-eta="${me.id}"
                      class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                      value="${((v=le[me.id])==null?void 0:v.eta)??""}"
                      placeholder="cth: 7"
                    />
                  </label>
                </div>
              </div>
            `}).join("")||'<p class="text-xs text-slate-500">Tidak ada produk.</p>'}
              </div>
            </div>
          </div>
        `;if(!k()){ge({type:"error",title:"Gagal membuka form",message:"Modal tidak siap. Muat ulang halaman."});return}console.info("[bidding-detail] open offer modal",{hasBid:M.hasBid,items:(ce=M.items)==null?void 0:ce.length}),Oe({title:Q?"Perbarui Penawaran":"Buat Penawaran",message:X,confirmLabel:Q?"Perbarui":"Kirim",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const me=document.querySelector("#modal-root"),re=[];let v=!1;if((M.items??[]).forEach(Y=>{const U=me==null?void 0:me.querySelector(`[data-offer-stock="${Y.id}"]`),Z=me==null?void 0:me.querySelector(`[data-offer-eta="${Y.id}"]`),de=Number.parseInt((U==null?void 0:U.value)??"0",10),ie=Number.parseInt((Z==null?void 0:Z.value)??"0",10);(!Number.isFinite(de)||de<=0||!Number.isFinite(ie)||ie<=0)&&(v=!0),re.push({product_id:Y.id,stock:Number.isFinite(de)?de:0,eta:Number.isFinite(ie)?ie:0})}),v||!re.length){ge({type:"error",title:"Lengkapi data",message:"Isi stok dan estimasi tiap produk."});return}const O={items:re},V=me==null?void 0:me.querySelector("[data-modal-confirm]");await mt(V,async()=>{try{await su(t,O,{method:L}),ge({title:"Penawaran terkirim",message:"Penawaran Anda sudah tercatat.",type:"success"}),await J()}catch(Y){throw ge({title:"Gagal",message:(Y==null?void 0:Y.message)??"Tidak dapat mengirim penawaran.",type:"error"}),Y}})}})},J=async()=>{var M,D,Q,le;console.info("[bidding-detail] load detail",t);try{const se=await X0(t);A=se,console.info("[bidding-detail] detail loaded",{hasBid:se.hasBid,offers:(M=se.offers)==null?void 0:M.length}),s.textContent=se.kode??"Bidding",r.textContent=I(se.status),n.textContent=I(se.status),l.textContent=se.description??"Deskripsi belum tersedia.",i.textContent=`Deadline: ${se.deadline?new Date(se.deadline).toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"}):"-"}`;const X=se.items.reduce((me,re)=>me+(re.price??0)*(re.quantity??0),0);c.textContent=`${Gl.format(X)} • ${se.items.reduce((me,re)=>me+(re.quantity??0),0)} pcs`,d.textContent=((D=se.kwarda)==null?void 0:D.name)??"-",f.textContent=((Q=se.kwarda)==null?void 0:Q.phone)??"",h.textContent=((le=se.kwarda)==null?void 0:le.address)??"",y&&(y.innerHTML=(se.items??[]).map(me=>`
                  <div class="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3">
                    <div>
                      <p class="text-sm font-semibold text-slate-900">${me.name}</p>
                      <p class="text-xs text-slate-500">Qty: ${me.quantity}</p>
                    </div>
                    <p class="text-sm font-semibold text-primary-600">${Gl.format(me.price)}</p>
                  </div>
                `).join("")),W(se.offers??[]),F(se),L=se.hasBid?"PUT":"POST",j();const ce=String(se.status??"").toLowerCase()==="closed";b.forEach(me=>{me.disabled=ce,me.classList.toggle("opacity-60",ce)})}catch(se){console.error("[bidding-detail] tidak dapat memuat",se),ge({title:"Kesalahan",message:"Tidak dapat memuat detail bidding.",type:"error"}),a.innerHTML=`<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/50 p-6 text-center text-sm text-red-600">
            Data bidding tidak dapat diakses.
          </div>`}};k();const P=async M=>{if(M.target.closest('[data-action="open-offer-modal"]')){if(A||await J(),A){if(!k()){ge({type:"error",title:"Modal tidak siap",message:"Coba muat ulang halaman."});return}q(A)}else ge({type:"error",title:"Gagal",message:"Detail bidding belum siap."});return}const Q=M.target.closest('[data-action="delete-offer"]');if(Q){if(!(A!=null&&A.userOffer))return;Oe({title:"Hapus penawaran?",message:"Penawaran Anda akan dihapus dari bidding ini.",confirmLabel:"Hapus",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{Q.disabled=!0,Q.classList.add("opacity-70");try{await su(t,{items:[]},{method:"PUT"}),ge({type:"success",title:"Penawaran dihapus",message:"Penawaran Anda telah dibersihkan."}),await J()}catch(le){ge({type:"error",title:"Gagal hapus",message:(le==null?void 0:le.message)??"Tidak dapat menghapus penawaran."})}finally{Q.disabled=!1,Q.classList.remove("opacity-70")}}})}};a.addEventListener("click",P),document.addEventListener("click",P,!0),document.addEventListener("pointerup",P,!0),b.forEach((M,D)=>{M.addEventListener("click",P),M.addEventListener("pointerup",Q=>{P(Q)})}),_.forEach((M,D)=>{M.addEventListener("click",P),M.addEventListener("pointerup",Q=>{P(Q)})}),await J(),j()}}}const ig=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function og(){return{html:`
      <section class="space-y-6">
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Manajemen Bidding</p>
              <h1 class="text-2xl font-semibold text-slate-900">Daftar Bidding</h1>
              <p class="text-sm text-slate-500">Evaluasi penawaran dan bagi project ke beberapa mitra.</p>
            </div>
            <div class="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                placeholder="Cari kode atau kwarda..."
                class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200 sm:w-64"
                data-admin-bidding-search
              />
              <select
                class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200"
                data-admin-bidding-filter
              >
                <option value="open">Pengumpulan</option>
                <option value="evaluating">Evaluasi</option>
                <option value="closed">Selesai (tutup)</option>
                <option value="">Semua Status</option>
              </select>
            </div>
          </div>
        </header>

        <div class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="space-y-4" data-admin-bidding-list>
            <div class="skeleton h-40 rounded-3xl"></div>
            <div class="skeleton h-40 rounded-3xl"></div>
          </div>
          <div class="mt-6 flex items-center justify-between text-sm text-slate-600" data-admin-bidding-pagination></div>
        </div>
      </section>
    `,afterRender:()=>{const e=document.querySelector("[data-admin-bidding-list]"),t=document.querySelector("[data-admin-bidding-pagination]"),a=document.querySelector("[data-admin-bidding-search]"),r=document.querySelector("[data-admin-bidding-filter]"),n={page:1,perPage:8,search:"",status:"open",items:[],meta:null},s=()=>{if(e){if(!n.items.length){e.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center text-sm text-slate-600">
              Tidak ada bidding untuk ditampilkan.
            </div>
          `,t==null||t.classList.add("hidden");return}e.innerHTML=n.items.map(d=>{var f,h;const c=String(d.status??"").toLowerCase()==="closed";return`
              <article class="flex flex-col gap-4 rounded-3xl border ${c?"border-red-100 bg-red-50/60":"border-slate-100"} p-5 shadow-sm sm:flex-row sm:items-center">
                <div class="flex-1">
                  <div class="flex items-center gap-3 text-xs text-slate-500">
                    <span>${((f=d.kwarda)==null?void 0:f.name)??"Wilayah tidak terdeteksi"}</span>
                    <span class="rounded-full border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      ${((h=d.order)==null?void 0:h.code)??"-"}
                    </span>
                  </div>
                  <h2 class="mt-1 text-lg font-semibold text-slate-900 flex items-center gap-2">
                    ${d.kode??"Bidding"}
                    ${c?'<span class="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-700">Ditutup</span>':""}
                  </h2>
                  <p class="text-sm text-slate-500 line-clamp-2">${d.description??"-"}</p>
                </div>
                <div class="flex flex-col items-end gap-3">
                  <span class="rounded-full border ${c?"border-red-200 text-red-600":"border-slate-200 text-slate-600"} px-3 py-1 text-xs font-semibold">${lg(d.status)}</span>
                  <div class="text-right text-sm text-slate-500">
                    <p class="text-base font-semibold text-slate-900">${ig.format(d.value)}</p>
                    <p>${d.volume} pcs</p>
                  </div>
                  <a
                    href="/dashboard/bidding/manage/${d.id}"
                    data-link
                    class="inline-flex items-center gap-1 rounded-full border ${c?"border-slate-200 text-slate-500 cursor-not-allowed":"border-primary-600 text-primary-600 hover:bg-primary-50"} px-4 py-2 text-xs font-semibold transition"
                    ${c?'aria-disabled="true" tabindex="-1"':""}
                  >
                    Kelola
                    <i class="ri-arrow-right-line text-xs"></i>
                  </a>
                </div>
              </article>
            `}).join(""),t==null||t.classList.remove("hidden")}},l=()=>{if(!t||!n.meta)return;const{page:d,per_page:c,total:f}=n.meta,h=Math.max(1,Math.ceil((f??0)/c));t.innerHTML=`
          <div class="flex items-center gap-2">
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="prev" ${d<=1?"disabled":""}>Sebelumnya</button>
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="next" ${d>=h?"disabled":""}>Berikutnya</button>
          </div>
          <p>${f??0} bidding • Halaman ${d} dari ${h}</p>
        `},i=async()=>{e&&(e.innerHTML=`
            <div class="skeleton h-40 rounded-3xl"></div>
            <div class="skeleton h-40 rounded-3xl"></div>
            <div class="skeleton h-40 rounded-3xl"></div>
          `);try{const d=await Z0({page:n.page,per_page:n.perPage,search:n.search,status:n.status});console.info("[bidding-manage-list] response",d),n.items=d.items??[],n.meta=d.meta??null,s(),l()}catch(d){console.error("[admin bidding list] gagal memuat",d),e&&(e.innerHTML=`
              <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-10 text-center text-sm text-red-600">
                Tidak dapat memuat data bidding.
              </div>
            `)}};a==null||a.addEventListener("keypress",d=>{d.key==="Enter"&&(d.preventDefault(),n.search=a.value.trim(),n.page=1,i())}),r==null||r.addEventListener("change",()=>{n.status=r.value,n.page=1,i()}),t==null||t.addEventListener("click",d=>{const c=d.target.closest("button");if(!c||c.disabled)return;const f=c.dataset.action;if(f==="prev"&&n.page>1)n.page-=1,i();else if(f==="next"&&n.meta){const h=Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<h&&(n.page+=1,i())}}),r.value=n.status,i()}}}function lg(e){return e?e.charAt(0).toUpperCase()+e.slice(1):""}const lu=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function dg(e={}){return{html:`
      <section class="space-y-6" data-manage-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Kelola Bidding</p>
              <h1 class="text-2xl font-semibold text-slate-900" data-bid-code>Memuat...</h1>
              <p class="text-sm text-slate-500" data-bid-status></p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button class="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-primary-200" data-action="close-bidding">
                Tutup Bidding
              </button>
            </div>
          </div>
          <p class="mt-2 text-sm text-slate-500" data-bid-deadline></p>
        </header>

        <div class="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <article class="space-y-4 rounded-3xl bg-white p-6 shadow-sm">
            <h2 class="text-lg font-semibold text-slate-900">Penawaran Mitra</h2>
            <div class="space-y-3" data-offer-list>
              <div class="skeleton h-20 rounded-2xl"></div>
              <div class="skeleton h-20 rounded-2xl"></div>
            </div>
          </article>

          <aside class="space-y-3 rounded-3xl bg-white p-6 shadow-sm">
            <h3 class="text-base font-semibold text-slate-900">Ringkasan</h3>
            <p class="text-sm text-slate-600" data-bid-desc>Memuat deskripsi...</p>
            <div class="text-sm text-slate-500" data-bid-kwarda></div>
            <div class="text-sm font-semibold text-slate-900" data-bid-value></div>
          </aside>
        </div>
      </section>
    `,afterRender:async()=>{var W;const t=Number(((W=e==null?void 0:e.params)==null?void 0:W.id)??0),a=document.querySelector("[data-manage-root]");if(!t||!a)return;const r=a.querySelector("[data-bid-code]"),n=a.querySelector("[data-bid-status]"),s=a.querySelector("[data-bid-desc]"),l=a.querySelector("[data-bid-kwarda]"),i=a.querySelector("[data-bid-value]"),d=a.querySelector("[data-bid-deadline]"),c=a.querySelector("[data-offer-list]"),f=a.querySelector('[data-action="close-bidding"]');let h=null,y=!1;const p=F=>F?String(F).replace("_"," "):"-",w=(F="")=>{const q=String(F).replace(/[^0-9.,-]/g,""),J=(q.match(/,/g)||[]).length,P=(q.match(/\./g)||[]).length;return J&&P?q.replace(/\./g,"").replace(",","."):J>1?q.replace(/,/g,""):P>1?q.replace(/\./g,""):J===1?q.replace(",","."):q},b=F=>{if(typeof F=="number"&&Number.isFinite(F))return F;if(typeof F!="string")return 0;const q=F.toLowerCase(),J=M=>{const D=w(q),Q=Number.parseFloat(D);return Number.isFinite(Q)?Math.round(Q*M):0};if(q.includes("m")||q.includes("jt"))return J(1e6);const P=w(q),C=Number.parseFloat(P);return Number.isFinite(C)?C:0},_=F=>{var P;const q=[b(F==null?void 0:F.budget),b(F==null?void 0:F.total),b((P=F==null?void 0:F.order)==null?void 0:P.total),b(F==null?void 0:F.value)].filter(C=>Number.isFinite(C)&&C>0);return q.length?q[0]:((F==null?void 0:F.items)??[]).reduce((C,M)=>{const D=b(M==null?void 0:M.price),Q=b((M==null?void 0:M.quantity)??(M==null?void 0:M.qty));return C+D*(Number.isFinite(Q)?Q:0)},0)},S=F=>{if(!F)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"long",year:"numeric"}).format(new Date(F))}catch{return F}},A=(F=[],q=[])=>{const J=new Map(F.map(P=>[P.id,P]));return q.map(P=>{const C=J.get(P.product_id)??{},M=b(P.stock),D=b(C.price),Q=lu.format(M*D);return`
              <div class="flex items-center justify-between rounded-2xl border border-slate-100 px-3 py-2 text-sm">
                <div>
                  <p class="font-semibold text-slate-900">${C.name??"Produk"}</p>
                  <p class="text-xs text-slate-500">Diminta: ${C.quantity??0} pcs</p>
                </div>
                <div class="text-right text-xs text-slate-500">
                  <p>Ditawarkan: ${P.stock} pcs</p>
                  <p>ETA: ${P.eta} hari</p>
                  <p>Nilai penawaran: ${Q}</p>
                </div>
              </div>
            `}).join("")},L=F=>{Oe({title:`Penawaran ${F.mitra??"Mitra"}`,message:A(h.items,F.items)||'<p class="text-sm text-slate-500">Tidak ada item.</p>',confirmLabel:"Tutup",cancelLabel:"",showIcon:!1,onConfirm:()=>{}})},k=F=>{const q=`
          <div class="space-y-3" data-accept-body>
            ${(h.items??[]).map(J=>{var M;const P=(M=F.items)==null?void 0:M.find(D=>D.product_id===J.id),C=Math.min(J.quantity??0,(P==null?void 0:P.stock)??0);return`
                  <div class="rounded-2xl border border-slate-100 px-3 py-3 space-y-2" data-accept-row data-product-id="${J.id}">
                    <div class="flex items-center justify-between text-sm">
                      <div>
                        <p class="font-semibold text-slate-900">${J.name}</p>
                        <p class="text-xs text-slate-500">Permintaan: ${J.quantity??0} pcs</p>
                      </div>
                      <div class="text-right text-xs text-slate-500">
                        <p>Ditawarkan: ${(P==null?void 0:P.stock)??0} pcs</p>
                        <p>ETA: ${(P==null?void 0:P.eta)??0} hari</p>
                      </div>
                    </div>
                    <label class="block text-xs font-semibold text-slate-700">Qty diberikan
                      <input type="number" min="0" class="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" value="${C}" data-accept-qty />
                    </label>
                  </div>
                `}).join("")}
          </div>
        `;Oe({title:`Terima penawaran ${F.mitra??""}`,message:q,confirmLabel:"Simpan & tandai pemenang",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const J=document.querySelectorAll("[data-accept-row]"),P=[];if(J.forEach(M=>{const D=Number(M.dataset.productId),Q=M.querySelector("[data-accept-qty]"),le=Number.parseInt((Q==null?void 0:Q.value)??"0",10);Number.isFinite(D)&&le>0&&P.push({product_id:D,qty:le})}),!P.length)throw ge({type:"error",title:"Gagal",message:"Isi qty produk."}),new Error("invalid");const C=document.querySelector("[data-modal-confirm]");await mt(C,async()=>{await eg(h.id,{mitra_id:F.mitra_id,items:P})}),ge({type:"success",title:"Berhasil",message:"Penawaran diterima."}),await j()}})},I=(F=[])=>{if(c){if(!F.length){c.innerHTML='<p class="text-sm text-slate-500">Belum ada penawaran.</p>';return}c.innerHTML=F.map(q=>{const J=String(q.status??"").toLowerCase()==="selected";return`
              <div class="rounded-2xl border ${J?"border-emerald-200 bg-emerald-50/60":"border-slate-100"} px-4 py-3">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p class="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      ${q.mitra??"Mitra"}
                      ${J?'<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">Pemenang</span>':""}
                    </p>
                    <p class="text-xs text-slate-500">${q.status??"-"}</p>
                  </div>
                  <div class="flex gap-2">
                    <button class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-primary-200" data-action="view" data-offer-id="${q.id}">Lihat penawaran</button>
                    <button class="rounded-full ${J?"bg-slate-200 text-slate-500 cursor-not-allowed":"bg-primary-600 text-white hover:bg-primary-500"} px-3 py-1 text-xs font-semibold" data-action="accept" data-offer-id="${q.id}" ${J?"disabled":""}>${J?"Dipilih":"Terima penawaran"}</button>
                  </div>
                </div>
              </div>
            `}).join(""),c.querySelectorAll('button[data-action="view"]').forEach(q=>{q.addEventListener("click",()=>{const J=F.find(P=>String(P.id)===String(q.dataset.offerId));J&&L(J)})}),c.querySelectorAll('button[data-action="accept"]').forEach(q=>{q.addEventListener("click",()=>{const J=F.find(P=>String(P.id)===String(q.dataset.offerId));J&&k(J)})})}},j=async()=>{var F;c.innerHTML='<div class="skeleton h-20 rounded-2xl"></div>';try{h=await Q0(t),console.log("Bidding detail response:",h),r.textContent=h.kode??"Bidding",n.textContent=p(h.status),s.textContent=h.description??"-",d.textContent=`Deadline: ${S(h.deadline)}`;const q=(h.items??[]).reduce((J,P)=>J+b((P==null?void 0:P.quantity)??(P==null?void 0:P.qty)),0);if(i.textContent=`${lu.format(_(h))} • ${q} pcs`,l.textContent=((F=h.kwarda)==null?void 0:F.name)??"-",I(h.offers??[]),f){const J=String(h.status??"").toLowerCase()==="closed";f.textContent=J?"Buka Bidding":"Tutup Bidding",f.dataset.actionMode=J?"open":"close",f.disabled=y}}catch(q){console.error("[manage detail] gagal memuat",q),c.innerHTML='<p class="text-sm text-red-600">Gagal memuat penawaran.</p>'}};await j(),f==null||f.addEventListener("click",()=>{if(!h||y)return;const q=String(h.status??"").toLowerCase()==="closed"?"open":"close";Oe({title:q==="close"?"Tutup bidding?":"Buka kembali bidding?",message:q==="close"?"Status bidding akan diubah menjadi closed.":"Status bidding akan dibuka kembali ke open.",confirmLabel:q==="close"?"Tutup":"Buka",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{y=!0,f.disabled=!0;const J=q==="close"?`/admin/bidding/${h.id}/close`:`/admin/bidding/${h.id}/open`;try{await mt(f,async()=>{await Te(J,{method:"POST"})}),ge({type:"success",title:"Berhasil",message:q==="close"?"Bidding ditutup.":"Bidding dibuka."}),await j()}catch(P){ge({type:"error",title:"Gagal",message:(P==null?void 0:P.message)??"Tidak dapat mengubah status bidding."})}finally{y=!1,f.disabled=!1}}})})}}}const cg=16,So="library";let Lo=null;function tl(){var re;if(Lo)return Lo;const e=C(),t=M(e),a=D();let r=0;t.backdrop.addEventListener("click",s),t.closeButtons.forEach(v=>v.addEventListener("click",s)),t.tabButtons.forEach(v=>v.addEventListener("click",c)),t.searchButton.addEventListener("click",f),t.searchInput.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),f())}),t.typeSelect.addEventListener("change",h),t.prevButton.addEventListener("click",y),t.nextButton.addEventListener("click",p),t.panelList.addEventListener("click",w),t.previewSelect.addEventListener("click",()=>J(a.selectedItem)),t.uploadButton.addEventListener("click",()=>{var v;return(v=t.uploadInput)==null?void 0:v.click()}),(re=t.uploadInput)==null||re.addEventListener("change",v=>{d(v.target.files)}),t.dropZone.addEventListener("click",()=>{var v;return(v=t.uploadInput)==null?void 0:v.click()}),t.dropZone.addEventListener("dragover",b),t.dropZone.addEventListener("dragleave",_),t.dropZone.addEventListener("drop",S),document.addEventListener("keydown",A);function n(v={}){a.tab=v.tab??So,a.type=v.type??a.type??"image",a.search=v.search??"",a.page=1,a.highlightUrl=v.url??"",a.onSelect=v.onSelect??null,a.onUpload=v.onUpload??null,a.selectedId=null,a.selectedItem=null,t.searchInput.value=a.search,t.typeSelect.value=a.type,L(a.tab),l(),t.modal.classList.remove("hidden"),document.body.classList.add("overflow-hidden")}function s(){t.modal.classList.add("hidden"),document.body.classList.remove("overflow-hidden")}async function l(){var O,V,Y,U;a.loading=!0,k();const v=++r;try{const Z=await i();if(v!==r)return;a.items=Z.items??[],a.total=((O=Z.meta)==null?void 0:O.total)??0,a.totalPages=Math.max(1,((V=Z.meta)==null?void 0:V.total_pages)??1),a.perPage=((Y=Z.meta)==null?void 0:Y.per_page)??a.perPage,a.page=((U=Z.meta)==null?void 0:U.page)??a.page,q()}catch(Z){ge({title:"Perpustakaan media",message:Z.message??"Gagal memuat media.",type:"error"})}finally{v===r&&(a.loading=!1,k())}}async function i(){const v=new URLSearchParams;v.set("page",String(a.page)),v.set("per_page",String(a.perPage)),a.search&&v.set("search",a.search),a.type&&a.type!=="all"&&v.set("type",a.type);const O=await X(`/api/v1/media?${v.toString()}`);if(!O.ok)throw new Error("Gagal memuat perpustakaan media.");const V=await ce(O);if(V.status!=="success")throw new Error(V.message??"Gagal memuat data media.");return V.data??{items:[],meta:{total:0,page:1,per_page:a.perPage,total_pages:1}}}async function d(v){var Y,U;const O=Array.from(v??[]).filter(Z=>Z instanceof File);if(!O.length)return;a.uploading=!0,t.uploadButton.setAttribute("disabled","disabled"),t.uploadButton.textContent="Mengunggah...";let V="";try{for(const Z of O){const de=new FormData;de.append("file",Z),de.append("type",a.type);const ie=await X("/api/v1/media/upload",{method:"POST",body:de});if(!ie.ok){const Se=await me(ie);throw new Error(Se??"Gagal mengunggah file.")}const he=await ce(ie);if(he.status!=="success")throw new Error(he.message??"Unggah media gagal.");V=((Y=he.data)==null?void 0:Y.url)??((U=he.data)==null?void 0:U.file_path)??"",typeof a.onUpload=="function"&&a.onUpload(he.data)}ge({title:"Media",message:"File berhasil diunggah.",type:"success"}),a.highlightUrl=V||a.highlightUrl,a.page=1,await l(),L(So)}catch(Z){ge({title:"Unggah media",message:Z.message??"Gagal mengunggah media.",type:"error"})}finally{a.uploading=!1,t.uploadButton.removeAttribute("disabled"),t.uploadButton.innerHTML='<i class="ri-upload-cloud-line text-lg"></i><span>Telusuri file</span>',t.uploadInput&&(t.uploadInput.value="")}}function c(v){const O=v.currentTarget.dataset.mediaTab;O&&(L(O),O===So&&l())}function f(){a.search=t.searchInput.value.trim(),a.page=1,l()}function h(){a.type=t.typeSelect.value,a.page=1,l()}function y(){a.page<=1||(a.page-=1,l())}function p(){a.page>=a.totalPages||(a.page+=1,l())}function w(v){const O=v.target.closest("[data-media-select-button]");if(O){const U=Q(O.dataset.mediaId);J(U);return}const V=v.target.closest("[data-media-item]");if(!V)return;const Y=Q(V.dataset.mediaId);if(Y){if(!le()){J(Y);return}a.selectedId=String(Y.id),a.selectedItem=Y,k(),F()}}function b(v){v.preventDefault(),t.dropZone.classList.add("border-primary-500","bg-primary-50/70")}function _(v){v.target===t.dropZone&&t.dropZone.classList.remove("border-primary-500","bg-primary-50/70")}function S(v){v.preventDefault(),v.stopPropagation(),t.dropZone.classList.remove("border-primary-500","bg-primary-50/70"),d(v.dataTransfer.files)}function A(v){v.key==="Escape"&&!t.modal.classList.contains("hidden")&&s()}function L(v){a.tab=v,t.tabButtons.forEach(O=>{const V=O.dataset.mediaTab===v;O.classList.toggle("border-primary-600",V),O.classList.toggle("bg-primary-50",V),O.classList.toggle("text-primary-600",V)}),t.panels.forEach(O=>{O.classList.toggle("hidden",O.dataset.mediaPanel!==v)})}function k(){t.panelList&&(a.loading?t.panelList.innerHTML=j():a.items.length?t.panelList.innerHTML=a.items.map(v=>I(v,a.selectedId===String(v.id))).join(""):t.panelList.innerHTML=`
        <div class="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-8 text-center text-sm text-slate-500">
          Belum ada media yang tersedia.
        </div>
      `,W(),F())}function I(v,O){const V=v.kind==="image"?"Gambar":"Dokumen",Y=v.kind==="image"?`<img src="${v.preview_url??v.url}" alt="${v.name}" class="h-full w-full object-cover" loading="lazy" />`:'<i class="ri-file-text-line text-2xl text-slate-400"></i>',U=O?"border-primary-500/80 bg-primary-50/60 shadow-inner":"border-transparent bg-white hover:border-slate-200";return`
      <article
        data-media-item
        data-media-id="${v.id}"
        class="group flex cursor-pointer items-start gap-4 rounded-2xl border px-4 py-3 transition ${U}"
      >
        <div class="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-slate-50">
          ${Y}
        </div>
        <div class="flex-1 space-y-1 text-left">
          <p class="text-sm font-semibold text-slate-900 line-clamp-2">${v.name}</p>
          <p class="text-xs text-slate-500">
            ${V} • ${v.size_label}
          </p>
          <p class="text-[11px] uppercase tracking-wider text-slate-400">Diunggah ${se(v.created_at)}</p>
        </div>
        <button
          type="button"
          data-media-select-button
          data-media-id="${v.id}"
          class="hidden rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 transition hover:border-primary-300 hover:text-primary-600 lg:inline-flex"
        >
          Pilih
        </button>
      </article>
    `}function j(){return new Array(4).fill("").map(()=>`
          <div class="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/80 p-4">
            <div class="h-14 w-14 rounded-2xl bg-slate-100 animate-pulse"></div>
            <div class="flex-1 space-y-2">
              <div class="h-3 w-3/4 rounded-full bg-slate-100 animate-pulse"></div>
              <div class="h-2 w-1/2 rounded-full bg-slate-100 animate-pulse"></div>
            </div>
          </div>
        `).join("")}function W(){const v=a.total===0?0:Math.min(a.total,(a.page-1)*a.perPage+1),O=Math.min(a.total,a.page*a.perPage);t.paginationInfo.textContent=a.total?`Menampilkan ${v} - ${O} dari ${a.total} file`:"Belum ada media untuk ditampilkan",t.prevButton.disabled=a.page<=1||a.loading,t.nextButton.disabled=a.page>=a.totalPages||a.loading}function F(){const v=a.selectedItem;if(!v){t.previewImage.innerHTML=`
        <div class="flex h-full items-center justify-center text-xs text-slate-400">
          Pilih media untuk melihat pratinjau
        </div>
      `,t.previewTitle.textContent="Pilih media",t.previewKind.textContent="Tipe file",t.previewSize.textContent="Ukuran file",t.previewDate.textContent="Tanggal unggahan",t.previewSelect.disabled=!0;return}t.previewImage.innerHTML=v.kind==="image"?`<img src="${v.preview_url??v.url}" alt="${v.name}" class="h-full w-full object-cover" loading="lazy" />`:'<div class="flex h-full items-center justify-center text-3xl text-slate-500"><i class="ri-file-text-line"></i></div>',t.previewTitle.textContent=v.name,t.previewKind.textContent=v.kind==="image"?"Gambar":"Dokumen",t.previewSize.textContent=v.size_label,t.previewDate.textContent=se(v.created_at),t.previewSelect.disabled=!1}function q(){if(a.highlightUrl){const v=a.items.find(O=>O.url===a.highlightUrl);if(v){a.selectedItem=v,a.selectedId=String(v.id);return}}if(a.selectedId){const v=Q(a.selectedId);a.selectedItem=v}else a.selectedItem=null}function J(v){v&&(typeof a.onSelect=="function"&&a.onSelect(v),s())}function P(){k()}return P(),Lo={open:n,close:s,refresh:l},Lo;function C(){const v=document.createElement("div");return v.className="fixed inset-0 z-[200] hidden items-center justify-center bg-slate-900/60 px-4 py-6",v.innerHTML=`
      <div class="absolute inset-0" data-media-close></div>
      <div class="relative z-10 mx-auto w-full max-w-5xl rounded-3xl bg-white p-6 shadow-2xl">
        <header class="flex items-start justify-between gap-4">
          <div>
            <button type="button" class="rounded-2xl border px-4 py-2 text-sm font-semibold transition" data-media-tab="library">
              Perpustakaan
            </button>
            <button type="button" class="rounded-2xl border px-4 py-2 text-sm font-semibold transition" data-media-tab="upload">
              Unggah media
            </button>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:text-slate-700" data-media-close aria-label="Tutup">
              <i class="ri-close-line text-lg"></i>
            </button>
          </div>
        </header>
        <div class="mt-3 space-y-4">
          <div data-media-panel="library" class="space-y-4">
            <div class="grid gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-4 md:grid-cols-[1.5fr,0.9fr]">
              <label class="space-y-2 text-sm font-semibold text-slate-600">
                <span>Cari media</span>
                <div class="flex gap-2">
                  <input data-media-search-input type="text" class="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Ketik nama file">
                  <button data-media-search-button type="button" class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500">
                    Telusuri
                  </button>
                </div>
              </label>
              <label class="space-y-2 text-sm font-semibold text-slate-600">
                <span>Tipe</span>
                <select data-media-type-select class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200">
                  <option value="image">Gambar</option>
                  <option value="document">Dokumen</option>
                  <option value="all">Semua</option>
                </select>
              </label>
            </div>
            <div class="flex flex-col gap-4 lg:flex-row">
              <div class="flex-1 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
                <div class="mb-3 flex items-center justify-between text-xs text-slate-500">
                  <span data-media-pagination-info>Menampilkan 0 media</span>
                  <div class="flex gap-2">
                    <button type="button" data-media-prev class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-300">Sebelumnya</button>
                    <button type="button" data-media-next class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-300">Berikutnya</button>
                  </div>
                </div>
                <div class="space-y-3 overflow-y-auto" data-media-list></div>
              </div>
              <div class="hidden w-full max-w-xs flex-col gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-4 shadow-sm lg:flex" data-media-preview-section>
                <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Pratinjau</div>
                <div class="space-y-3">
                  <div class="h-40 overflow-hidden rounded-2xl bg-slate-100" data-media-preview-image>
                    <div class="flex h-full items-center justify-center text-xs text-slate-400">
                      Pilih media untuk melihat pratinjau
                    </div>
                  </div>
                  <div class="space-y-1 text-sm text-slate-600">
                    <p class="text-base font-semibold text-slate-900" data-media-preview-title>Pilih media</p>
                    <p class="text-xs text-slate-500" data-media-preview-kind>Tipe file</p>
                    <p class="text-xs text-slate-500" data-media-preview-size>Ukuran file</p>
                    <p class="text-xs text-slate-500" data-media-preview-date>Tanggal unggahan</p>
                  </div>
                </div>
                <button type="button" data-media-preview-select disabled class="w-full rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500">
                  Pilih media
                </button>
              </div>
            </div>
          </div>
          <div data-media-panel="upload" class="hidden">
            <div class="flex flex-col gap-4 rounded-3xl border border-dashed border-slate-200 bg-white/80 p-6 text-center">
              <div>
                <p class="text-lg font-semibold text-slate-900">Unggah media</p>
                <p class="text-sm text-slate-500">Tarik file ke area di bawah atau pilih dari perangkat.</p>
              </div>
              <input data-media-upload-input type="file" multiple class="hidden">
              <button data-media-upload-button type="button" class="mx-auto flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300">
                <i class="ri-upload-cloud-line text-lg"></i>
                <span>Telusuri file</span>
              </button>
              <div data-media-drop-zone class="relative cursor-pointer rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-sm text-slate-500 transition hover:border-primary-300">
                <p class="text-xs uppercase tracking-wide text-slate-400">Drag & drop</p>
                <p class="text-sm font-semibold text-slate-900">Tarik file ke sini</p>
                <p class="text-xs text-slate-400">PNG, JPG, PDF, DOCX (maks. 5MB per file)</p>
              </div>
              <p class="text-xs text-slate-500">Semua unggahan akan masuk ke perpustakaan.</p>
            </div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(v),v}function M(v){return{modal:v,backdrop:v.querySelector("[data-media-close]"),closeButtons:Array.from(v.querySelectorAll("[data-media-close]")),tabButtons:Array.from(v.querySelectorAll("[data-media-tab]")),panels:Array.from(v.querySelectorAll("[data-media-panel]")),panelList:v.querySelector("[data-media-list]"),paginationInfo:v.querySelector("[data-media-pagination-info]"),prevButton:v.querySelector("[data-media-prev]"),nextButton:v.querySelector("[data-media-next]"),searchInput:v.querySelector("[data-media-search-input]"),searchButton:v.querySelector("[data-media-search-button]"),typeSelect:v.querySelector("[data-media-type-select]"),previewImage:v.querySelector("[data-media-preview-image]"),previewTitle:v.querySelector("[data-media-preview-title]"),previewKind:v.querySelector("[data-media-preview-kind]"),previewSize:v.querySelector("[data-media-preview-size]"),previewDate:v.querySelector("[data-media-preview-date]"),previewSelect:v.querySelector("[data-media-preview-select]"),uploadButton:v.querySelector("[data-media-upload-button]"),uploadInput:v.querySelector("[data-media-upload-input]"),dropZone:v.querySelector("[data-media-drop-zone]")}}function D(){return{tab:So,type:"image",search:"",page:1,perPage:cg,total:0,totalPages:1,items:[],loading:!1,highlightUrl:"",selectedId:null,selectedItem:null,onSelect:null,onUpload:null,uploading:!1}}function Q(v){return v==null?null:a.items.find(O=>String(O.id)===String(v))??null}function le(){return typeof window>"u"||typeof window.matchMedia!="function"?!0:window.matchMedia("(min-width: 1024px)").matches}function se(v){if(!v)return"-";try{const O=new Date(v);return Number.isNaN(O.getTime())?v:O.toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})}catch{return v}}async function X(v,O={}){Af();const V=new Headers(O.headers??{});V.set("Accept","application/json");const Y=fe.getToken();Y&&V.set("Authorization",`Bearer ${Y}`);const U=await fetch(v,{...O,headers:V});if(U.status===401){const Z=await me(U);Jd(Z)}return U}async function ce(v){try{return await v.json()}catch{return{}}}async function me(v){const O=await ce(v);return O.message??O.error??null}}function ug(e={}){const t=new URLSearchParams;Object.entries(e).forEach(([r,n])=>{n==null||n===""||t.set(r,String(n))});const a=t.toString();return a?`?${a}`:""}async function Ni(e,t={}){const{response:a,payload:r}=await Te(`/taxonomy/${e}${ug(t)}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Gagal memuat taxonomy.");return r.data??{items:[],meta:{}}}async function pg(e,t){const{response:a,payload:r}=await Te(`/taxonomy/${e}/${t}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Detail taxonomy tidak ditemukan.");return r.data??null}async function Zd(e,t){const{response:a,payload:r}=await Te(`/taxonomy/${e}`,{method:"POST",body:JSON.stringify(t)});if(!a.ok)throw new Error(r.message??"Gagal menyimpan taxonomy.");return r.data}async function Cf(e,t,a){const{response:r,payload:n}=await Te(`/taxonomy/${e}/${t}`,{method:"PUT",body:JSON.stringify(a)});if(!r.ok)throw new Error(n.message??"Gagal memperbarui taxonomy.");return n.data}async function fg(e,t){const{response:a,payload:r}=await Te(`/taxonomy/${e}/${t}`,{method:"DELETE"});if(!a.ok)throw new Error(r.message??"Gagal menghapus taxonomy.");return r.data}function mg(e={}){const t=new URLSearchParams;Object.entries(e).forEach(([r,n])=>{n==null||n===""||t.set(r,String(n))});const a=t.toString();return a?`?${a}`:""}async function hg(e,t={}){const{response:a,payload:r}=await Te(`/post/${e}${mg(t)}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Gagal memuat daftar postingan.");return r.data??{items:[],meta:{}}}async function gg(e,t){const{response:a,payload:r}=await Te(`/post/${e}/${t}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Postingan tidak ditemukan.");return r.data??null}async function du(e,t,a,r="POST"){const n=t?`/post/${e}/${t}`:`/post/${e}`,{response:s,payload:l}=await Te(n,{method:r,body:JSON.stringify(a)});if(!s.ok)throw new Error(l.message??"Gagal menyimpan postingan.");return l.data}async function qf(e,t){const{response:a,payload:r}=await Te(`/post/${e}/${t}`,{method:"DELETE"});if(!a.ok)throw new Error(r.message??"Gagal menghapus postingan.");return r.data}async function bg(e,t=[]){const a=[];for(const r of t)a.push(await qf(e,r));return a}const xg=[{value:"draft",label:"Draft"},{value:"publish",label:"Publish"},{value:"pending",label:"Pending"}];function cu({path:e,params:t}){const a=yg(e),n=(t!=null&&t.id?"edit":"new")==="new"?"Tambah konten informasi":"Edit konten informasi";return{html:`
      <section class="space-y-6" data-post-form-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Konten ${a}</p>
            <h1 class="text-2xl font-semibold text-slate-900">${n}</h1>
          </div>
        </header>
        <form class="grid gap-6 lg:grid-cols-[1.7fr,1fr]" data-post-form>
          <div class="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
            <div class="space-y-3">
              <h2 class="text-lg font-semibold text-slate-900">Informasi utama</h2>
            </div>
          <div class="grid gap-4">
            <label class="space-y-2 text-sm text-slate-700">
              <span>Judul</span>
              <input
                name="title"
                type="text"
                data-post-title
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  required
                />
              </label>
              
            </div>
                <input
                  name="slug"
                  type="hidden"
                  data-post-slug
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="otomatis"
                />
                <button type="button" data-generate-slug class="hidden" aria-hidden="true">Generate slug</button>
            <div class="space-y-3">
              <div class="flex items-center gap-2 text-xs text-slate-500">
                <button
                  type="button"
                  data-rich-action="bold"
                  class="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600"
                >
                  Bold
                </button>
                <button
                  type="button"
                  data-rich-action="italic"
                  class="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600"
                >
                  Italic
                </button>
                <button
                  type="button"
                  data-rich-action="insertUnorderedList"
                  class="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600"
                >
                  List
                </button>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white p-3">
                <div data-rich-editor contenteditable="true" class="min-h-[200px] text-sm text-slate-700"></div>
                <textarea name="content" data-content-input class="hidden"></textarea>
              </div>
            </div>
          </div>
          <div class="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
            <div class="space-y-3">
              <h2 class="text-lg font-semibold text-slate-900">Publikasi</h2>
              <p class="text-xs text-slate-500">Status, tanggal, dan thumbnail.</p>
            </div>
            <div class="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <label class="space-y-1 text-xs text-slate-500">
                <span>Status</span>
                <select
                  name="status"
                  data-post-status
                  class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                >
                  ${xg.map(s=>`<option value="${s.value}">${s.label}</option>`).join("")}
                </select>
              </label>
              <label class="space-y-1 text-xs text-slate-500">
                <span>Tanggal terbit</span>
                <input
                  type="date"
                  name="created_at"
                  data-post-publish-date
                  class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
              </label>
              <button
                type="submit"
                data-post-submit
                class="w-full rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500 mt-4"
              >
                Simpan
              </button>
            </div>
            <div class="space-y-3 rounded-2xl border border-slate-100 p-4">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-semibold text-slate-800">Kategori Informasi</h2>
              </div>
              <div class="space-y-2 max-h-48 overflow-y-auto" data-informasi-list></div>
              <div class="flex items-center gap-2">
                <input
                  type="text"
                  data-informasi-new-input
                  class="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600"
                  placeholder="Kategori baru"
                />
                <button
                  type="button"
                  data-informasi-new-button
                  class="rounded-2xl border border-primary-200 px-3 py-1 text-xs font-semibold text-primary-600"
                >
                  Tambah
                </button>
              </div>
              <span data-informasi-spinner class="hidden text-xs text-slate-500">
                <i class="ri-loader-line animate-spin"></i>
              </span>
            </div>
            <div class="space-y-3 rounded-2xl border border-slate-100 p-4">
              <h2 class="text-sm font-semibold text-slate-800">Thumbnail</h2>
              <div class="h-40 w-full rounded-2xl border border-dashed border-slate-200 bg-slate-50" data-thumbnail-preview>
                <div class="flex h-full flex-col items-center justify-center text-xs text-slate-400">
                  <i class="ri-image-line text-2xl"></i>
                  <p>Belum ada thumbnail</p>
                </div>
              </div>
              <input type="hidden" name="thumbnail" data-thumbnail-input />
              <button
                type="button"
                data-thumbnail-button
                class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-600"
              >
                Ubah thumbnail
              </button>
            </div>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:s})=>vg(a,t==null?void 0:t.id,s)}}function yg(e=""){const t=e.split("/");return t.length>=3&&t[1]==="post"?t[2]:"informasi"}function vg(e,t,a){const r=document.querySelector("[data-post-form-root]");if(!r)return;const n=r.querySelector("[data-post-form]"),s=r.querySelector("[data-post-title]"),l=r.querySelector("[data-post-slug]"),i=r.querySelector("[data-generate-slug]"),d=r.querySelector("[data-content-input]"),c=r.querySelector("[data-rich-editor]"),f=r.querySelectorAll("[data-rich-action]"),h=r.querySelector("[data-post-status]"),y=r.querySelector("[data-post-publish-date]"),p=r.querySelector("[data-post-submit]"),w=r.querySelector("[data-informasi-list]"),b=r.querySelector("[data-informasi-new-input]"),_=r.querySelector("[data-informasi-new-button]"),S=r.querySelector("[data-informasi-spinner]"),A=r.querySelector("[data-thumbnail-preview]"),L=r.querySelector("[data-thumbnail-input]"),k=r.querySelector("[data-thumbnail-button]"),I=tl(),j="informasi",W={categories:[],selectedCategories:new Set,loading:!1};!t&&h&&(h.value="publish");const F=D=>{c&&(c.innerHTML=D||"<p><br></p>"),d&&(d.value=(c==null?void 0:c.innerHTML)??"")};f.forEach(D=>{D.addEventListener("click",()=>{const Q=D.dataset.richAction;document.execCommand(Q,!1,null),F((c==null?void 0:c.innerHTML)??"")})}),s==null||s.addEventListener("input",()=>{(l==null?void 0:l.dataset.userEdited)!=="true"&&(l.value=uu(s.value))}),l==null||l.addEventListener("input",()=>{l.dataset.userEdited=l.value.trim()?"true":"false"}),i==null||i.addEventListener("click",()=>{s&&(l.value=uu(s.value),l.dataset.userEdited="true")}),k==null||k.addEventListener("click",()=>{const D=(L==null?void 0:L.value)??"";I.open({type:"image",url:D,onSelect:Q=>{L&&(L.value=Q.url),q(Q.url)}})}),_==null||_.addEventListener("click",async()=>{var Q;const D=(Q=b==null?void 0:b.value)==null?void 0:Q.trim();if(!D){ge({title:"Informasi",message:"Nama kategori wajib diisi.",type:"warning"});return}try{_.setAttribute("disabled","disabled"),S==null||S.classList.remove("hidden"),await Zd(j,{name:D}),b.value="",await C(),ge({title:"Informasi",message:"Kategori berhasil ditambahkan.",type:"success"})}catch(le){ge({title:"Informasi",message:le.message??"Gagal menambah kategori.",type:"error"})}finally{_==null||_.removeAttribute("disabled"),S==null||S.classList.add("hidden")}}),n==null||n.addEventListener("submit",async D=>{D.preventDefault(),await mt(p,async()=>{await J()})});function q(D){if(A){if(!D){A.innerHTML=`
        <div class="flex h-full flex-col items-center justify-center text-xs text-slate-400">
          <i class="ri-image-line text-2xl"></i>
          <p>Belum ada thumbnail</p>
        </div>
      `;return}A.innerHTML=`<img src="${pu(D)}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />`}}async function J(){var Q,le;const D={title:((Q=s==null?void 0:s.value)==null?void 0:Q.trim())??"",slug:((le=l==null?void 0:l.value)==null?void 0:le.trim())??"",content:(d==null?void 0:d.value)??"",status:(h==null?void 0:h.value)??"draft",created_at:y!=null&&y.value?`${y.value} 00:00:00`:void 0,thumbnail:(L==null?void 0:L.value)??"",categories:Array.from(W.selectedCategories)};if(!D.title){ge({title:"Form",message:"Judul wajib diisi.",type:"warning"});return}try{t?(await du(e,t,D,"PUT"),ge({title:"Informasi",message:"Konten berhasil diperbarui.",type:"success"})):(await du(e,null,D,"POST"),ge({title:"Informasi",message:"Konten berhasil dibuat.",type:"success"}),typeof a=="function"&&a(`/dashboard/post/${e}`))}catch(se){ge({title:"Informasi",message:se.message??"Gagal menyimpan konten.",type:"error"})}}async function P(){if(t){W.loading=!0;try{const D=await gg(e,t);s.value=D.title??"",l.value=D.slug??"",l.dataset.userEdited="true",h.value=D.status??"draft",y&&(y.value=D.created_at?D.created_at.split(" ")[0]:""),L.value=D.thumbnail??"",q(D.thumbnail),W.selectedCategories=new Set(D.categories??[]),F(D.content??""),M()}catch(D){ge({title:"Informasi",message:D.message??"Gagal memuat data.",type:"error"})}finally{W.loading=!1}}}async function C(){try{const D=await Ni(j,{per_page:50});W.categories=D.items??[],M()}catch(D){w&&(w.innerHTML=`<p class="text-xs text-red-500">${D.message??"Gagal memuat kategori."}</p>`)}}function M(){if(w){if(!W.categories.length){w.innerHTML='<p class="text-xs text-slate-500">Tidak ada kategori.</p>';return}w.innerHTML=W.categories.map(D=>`
          <label class="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              value="${D.id}"
              class="h-4 w-4 rounded border border-slate-300 text-primary-600"
              ${W.selectedCategories.has(D.id)?"checked":""}
            />
            <span>${pu(D.name??"")}</span>
          </label>
        `).join(""),w.querySelectorAll('input[type="checkbox"]').forEach(D=>{D.addEventListener("change",()=>{const Q=Number(D.value);D.checked?W.selectedCategories.add(Q):W.selectedCategories.delete(Q)})})}}y&&(y.value=new Date().toISOString().slice(0,10)),q(""),C(),t&&P()}function uu(e=""){return e.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function pu(e=""){return e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const wg=10;function kg({path:e}){const t=Sg(e),a=t==="informasi"?"Informasi":t;return{html:`
      <section class="space-y-6" data-post-list-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Konten ${a}</p>
            <h1 class="text-2xl font-semibold text-slate-900">Kelola ${a}</h1>
          </div>
          <div class="mt-4">
            <a
              href="/dashboard/post/${t}/new"
              data-link
              class="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              <i class="ri-add-line"></i>
              New ${a}
            </a>
          </div>
        </header>
        <div class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 space-y-4">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div class="flex flex-1 flex-wrap items-center gap-3">
              <div class="flex-1 min-w-0 relative">
                <input
                  type="text"
                  data-post-search-input
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Cari judul..."
                  autocomplete="off"
                />
                <button
                  type="button"
                  data-post-search-clear
                  class="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition hover:text-slate-600"
                  aria-label="Reset pencarian"
                >
                  <i class="ri-close-line text-base"></i>
                </button>
              </div>
              <button
                type="button"
                data-post-search-button
                class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                Cari
              </button>
              <button
                type="button"
                data-post-delete-all
                class="hidden rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300"
              >
                Delete Selected
              </button>
            </div>
            <div class="text-xs text-slate-500">
              <span data-post-pagination-info>Memuat...</span>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm" data-post-table>
              <thead>
                <tr class="text-xs uppercase tracking-wide text-slate-500">
                  <th class="px-3 py-2">
                    <input type="checkbox" data-post-select-all class="h-4 w-4 rounded border border-slate-200 text-primary-600" />
                  </th>
                  <th class="px-3 py-2">Judul</th>
                  <th class="px-3 py-2">Status</th>
                  <th class="px-3 py-2">Created by</th>
                  <th class="px-3 py-2">Aksi</th>
                </tr>
              </thead>
              <tbody data-post-table-body></tbody>
            </table>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-500">
            <div>
              <button data-post-prev class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-primary-300">Sebelumnya</button>
              <button data-post-next class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-primary-300">Berikutnya</button>
            </div>
            <span data-post-page-label></span>
          </div>
        </div>
      </section>
    `,afterRender:()=>Lg(t)}}function Sg(e=""){const t=e.split("/");return t.length>=4&&t[2]==="post"?t[3]:"informasi"}function Lg(e){const t=document.querySelector("[data-post-list-root]");if(!t)return;const a=e==="informasi"?"Informasi":e,r=t.querySelector("[data-post-table-body]"),n=t.querySelector("[data-post-pagination-info]"),s=t.querySelector("[data-post-page-label]"),l=t.querySelector("[data-post-search-input]"),i=t.querySelector("[data-post-search-button]"),d=t.querySelector("[data-post-search-clear]"),c=t.querySelector("[data-post-delete-all]"),f=t.querySelector("[data-post-select-all]"),h=t.querySelector("[data-post-prev]"),y=t.querySelector("[data-post-next]"),p={page:1,perPage:wg,search:"",totalPages:1,total:0,items:[],loading:!1,selected:new Set},w=()=>{var k;const L=!!((k=l==null?void 0:l.value)!=null&&k.trim());d==null||d.classList.toggle("hidden",!L)};i==null||i.addEventListener("click",()=>{mt(i,async()=>{var L;p.search=((L=l==null?void 0:l.value)==null?void 0:L.trim())??"",p.page=1,w(),await b()})}),d==null||d.addEventListener("click",async()=>{l&&(l.value="",p.search="",p.page=1,w(),await b())}),l==null||l.addEventListener("keydown",L=>{L.key==="Enter"&&(L.preventDefault(),i==null||i.click())}),l==null||l.addEventListener("input",()=>{w()}),c==null||c.addEventListener("click",()=>{p.selected.size&&Oe({title:"Konfirmasi hapus banyak",message:`Yakin ingin menghapus ${p.selected.size} postingan?`,confirmLabel:"Hapus",onConfirm:async()=>{try{await bg(e,Array.from(p.selected)),ge({title:"Informasi",message:"Konten berhasil dihapus.",type:"success"}),p.selected.clear(),await b()}catch(L){ge({title:"Informasi",message:L.message??"Gagal menghapus.",type:"error"})}}})}),f==null||f.addEventListener("change",()=>{const L=f.checked;p.selected.clear(),L&&p.items.forEach(k=>p.selected.add(k.id)),_(),A()}),h==null||h.addEventListener("click",async()=>{p.page<=1||(p.page-=1,await b())}),y==null||y.addEventListener("click",async()=>{p.page>=p.totalPages||(p.page+=1,await b())});const b=async()=>{var L,k,I;p.loading=!0,_();try{const j=await hg(e,{page:p.page,per_page:p.perPage,search:p.search});p.items=j.items??[],p.total=((L=j.meta)==null?void 0:L.total)??0,p.page=((k=j.meta)==null?void 0:k.page)??p.page,p.totalPages=((I=j.meta)==null?void 0:I.total_pages)??1,p.selected.clear(),_(),S(),A(),f&&(f.checked=!1)}catch(j){r&&(r.innerHTML=`
          <tr>
            <td colspan="5" class="px-3 py-6 text-center text-sm text-red-500">${j.message??"Gagal memuat data."}</td>
          </tr>
        `)}finally{p.loading=!1,_(),S(),A()}},_=()=>{if(r){if(p.loading){r.innerHTML=`
        ${Array.from({length:3}).map(()=>`
              <tr class="border-t border-slate-100">
                <td class="px-3 py-4"><div class="h-3 w-3/4 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-full rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-2/3 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-1/2 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-3/4 rounded-full bg-slate-200 animate-pulse"></div></td>
              </tr>
            `).join("")}
      `;return}if(!p.items.length){r.innerHTML=`
        <tr>
          <td colspan="5" class="px-3 py-6 text-center text-sm text-slate-500">Tidak ada konten ${a.toLowerCase()}.</td>
        </tr>
      `;return}r.innerHTML=p.items.map(L=>`
          <tr class="border-t border-slate-100">
            <td class="px-3 py-3">
              <input type="checkbox" class="h-4 w-4 rounded border border-slate-200 text-primary-600" data-post-checkbox data-post-id="${L.id}" ${p.selected.has(L.id)?"checked":""} />
            </td>
            <td class="px-3 py-3">
              <a href="/dashboard/post/${e}/${_g(L.slug??"")}" data-link class="font-semibold text-slate-900 hover:text-primary-600">${Li(L.title??"")}</a>
              
            </td>
            <td class="px-3 py-3 text-xs text-slate-500">${Li(L.status??"")}</td>
            <td class="px-3 py-3 text-xs text-slate-500">${Li(L.author_name??"")}</td>
            <td class="px-3 py-3 flex flex-wrap gap-2">
              <a
                href="/dashboard/post/${e}/edit/${L.id}"
                data-link
                class="inline-flex items-center justify-center rounded-full border border-primary-100 px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-200 hover:text-primary-500"
              >
                Edit
              </a>
              <button
                type="button"
                data-post-action="delete"
                data-post-id="${L.id}"
                data-post-title="${Li(L.title??"")}"
                class="inline-flex items-center justify-center rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:text-red-500"
              >
                Delete
              </button>
            </td>
          </tr>
        `).join(""),r.querySelectorAll("[data-post-checkbox]").forEach(L=>{L.addEventListener("change",()=>{const k=Number(L.dataset.postId);L.checked?p.selected.add(k):p.selected.delete(k),A()})}),r.querySelectorAll('[data-post-action="delete"]').forEach(L=>{L.addEventListener("click",()=>{const k=Number(L.dataset.postId);if(!k)return;const I=L.dataset.postTitle??"konten ini";Oe({title:"Konfirmasi hapus",message:`Yakin ingin menghapus ${I}?`,confirmLabel:"Hapus",onConfirm:async()=>{try{await qf(e,k),ge({title:"Informasi",message:"Konten berhasil dihapus.",type:"success"}),await b()}catch(j){ge({title:"Informasi",message:j.message??"Gagal menghapus konten.",type:"error"})}}})})})}},S=()=>{n&&(n.textContent=`Memuat ${p.page} dari ${p.totalPages}`),s&&(s.textContent=`${p.total} items`),h&&(h.disabled=p.page<=1),y&&(y.disabled=p.page>=p.totalPages)},A=()=>{c&&(c.disabled=!p.selected.size,c.classList.toggle("hidden",!p.selected.size))};b()}function Li(e=""){return e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _g(e=""){return Li(e)}const Ag=[{value:"draft",label:"Draft"},{value:"publish",label:"Publish"},{value:"pending",label:"Pending"}];function As({params:e,path:t}){const a=t!=null&&t.includes("/dashboard/product/mitra")?"mitra":t!=null&&t.includes("/dashboard/product/umum")?"umum":"anggota",n=(e!=null&&e.id?"edit":"new")==="new"?"Tambah produk":"Edit produk";return{html:`
      <section class="space-y-6" data-product-form-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk ${a==="mitra"?"Mitra":a==="umum"?"Umum":"Anggota"}</p>
            <h1 class="text-2xl font-semibold text-slate-900">${n}</h1>
            <p class="text-sm text-slate-500"></p>
          </div>
        </header>
        <form class="grid gap-6 lg:grid-cols-[1.7fr,1fr]" data-product-form>
          <div class="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
            <div class="space-y-3">
              <h2 class="text-lg font-semibold text-slate-900">Informasi utama</h2>
              <p class="text-xs text-slate-500"></p>
            </div>
            <div class="grid gap-4">
              <label class="space-y-2 text-sm text-slate-700">
                <span>Nama produk</span>
                <input name="name" type="text" data-product-name class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" required />
              </label>
            </div>
                <input name="slug" type="hidden" data-product-slug class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="otomatis" />
                <button type="button" data-generate-slug class="hidden" aria-hidden="true">Generate slug</button>
              
            <div class="space-y-3"><h4>Deskripsi</h4>
              <div class="flex items-center gap-2 text-xs text-slate-500">
                <button type="button" data-rich-action="bold" class="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600">Bold</button>
                <button type="button" data-rich-action="italic" class="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600">Italic</button>
                <button type="button" data-rich-action="insertUnorderedList" class="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600">List</button>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white p-3">
                <div data-rich-editor contenteditable="true" class="min-h-[200px] text-sm text-slate-700"></div>
                <textarea name="description" data-description-input class="hidden"></textarea>
              </div>
            </div>
            <div class="space-y-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
              <div class="grid gap-3 md:grid-cols-3">
                <label class="space-y-1 text-xs text-slate-500">
                  <span>SKU</span>
                  <input name="sku" type="text" data-product-sku class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </label>
                <label class="space-y-1 text-xs text-slate-500 ${a==="umum"?"hidden":""}">
                  <span>Harga Mitra</span>
                  <input name="harga_mitra" type="number" step="0.01" data-product-harga-mitra class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </label>
                <label class="space-y-1 text-xs text-slate-500 ${a==="mitra"||a==="umum"?"":"hidden"}" data-stok-block>
                  <span>Stok</span>
                  <input name="stok" type="number" data-product-stok class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </label>
                <label class="space-y-1 text-xs text-slate-500 ${a==="mitra"?"hidden":""}" data-harga-kga-block>
                  <span>Harga KGA</span>
                  <input name="harga_kga" type="number" step="0.01" data-product-harga-kga class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </label>
              </div>
            </div>
          </div>
          <div class="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
            <div class="rounded-2xl border border-slate-100 bg-slate-50 p-4 space-y-3">
              <h2 class="text-sm font-semibold text-slate-800">Publish</h2>
              <label class="space-y-1 text-xs text-slate-500">
                <span>Status</span>
                <select name="status" data-product-status class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200">
                  ${Ag.map(l=>`<option value="${l.value}">${l.label}</option>`).join("")}
                </select>
              </label>
              <label class="space-y-1 text-xs text-slate-500">
                <span>Tanggal terbit</span>
                <input type="date" name="created_at" data-product-publish-date class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
              </label>
                <button type="submit" data-product-submit class="w-full rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500 mt-4">
                Simpan
              </button>
            </div>

            <div class="rounded-2xl border border-slate-100 p-4 space-y-3">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-semibold text-slate-800">Product Category</h2>
              </div>
              <div class="space-y-2 max-h-48 overflow-y-auto" data-category-list></div>
              <div class="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                <input
                  type="text"
                  data-category-new-input
                  class="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Kategori baru"
                />
                <select
                  data-category-parent
                  class="min-w-[150px] rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                >
                  <option value="0">Parent</option>
                </select>
                <button
                  type="button"
                  data-category-new-button
                  class="inline-flex items-center gap-2 rounded-2xl border border-primary-200 px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300"
                >
                  <span class="flex items-center gap-2">
                    <span data-category-spinner class="hidden">
                      <i class="ri-loader-line animate-spin text-base leading-none"></i>
                    </span>
                    <span data-category-button-text>Tambah</span>
                  </span>
                </button>
              </div>
            </div>

            <div class="rounded-2xl border border-slate-100 p-4 space-y-3">
              <h2 class="text-sm font-semibold text-slate-800">Thumbnail</h2>
              <div class="h-40 w-full rounded-2xl border border-dashed border-slate-200 bg-slate-50" data-thumbnail-preview>
                <div class="flex h-full flex-col items-center justify-center text-xs text-slate-400">
                  <i class="ri-image-line text-2xl"></i>
                  <p>Belum ada thumbnail</p>
                </div>
              </div>
              <input type="hidden" name="thumbnail" data-thumbnail-input />
              <button type="button" data-thumbnail-button class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-600">
                Ubah thumbnail
              </button>
            </div>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:l})=>Pg(a,e==null?void 0:e.id,l)}}function Pg(e,t,a){const r=document.querySelector("[data-product-form-root]");if(!r)return;const n=r.querySelector("[data-product-form]"),s=r.querySelector("[data-product-name]"),l=r.querySelector("[data-product-slug]"),i=r.querySelector("[data-generate-slug]"),d=r.querySelector("[data-description-input]"),c=r.querySelector("[data-rich-editor]"),f=r.querySelectorAll("[data-rich-action]"),h=r.querySelector("[data-product-sku]"),y=r.querySelector("[data-product-harga-mitra]"),p=r.querySelector("[data-product-harga-kga]"),w=r.querySelector("[data-product-stok]"),b=r.querySelector("[data-product-status]"),_=r.querySelector("[data-product-publish-date]"),S=r.querySelector("[data-product-submit]"),A=r.querySelector("[data-category-list]"),L=r.querySelector("[data-category-new-input]"),k=r.querySelector("[data-category-new-button]"),I=r.querySelector("[data-category-spinner]"),j=r.querySelector("[data-category-button-text]"),W=r.querySelector("[data-category-parent]"),F=r.querySelector("[data-thumbnail-preview]"),q=r.querySelector("[data-thumbnail-input]"),J=r.querySelector("[data-thumbnail-button]"),P=tl(),C=e==="mitra"?"product_mitra":"product",M={type:e,categories:[],selectedCategories:new Set,loading:!1,editorContent:""};!t&&b&&(b.value="publish");const D=U=>{c&&(c.innerHTML=U||"<p><br></p>",d.value=U||"")},Q=U=>{if(F){if(!U){F.innerHTML=`
        <div class="flex h-full flex-col items-center justify-center text-xs text-slate-400">
          <i class="ri-image-line text-2xl"></i>
          <p>Belum ada thumbnail</p>
        </div>
      `;return}F.innerHTML=`
      <img src="${U}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />
    `}};c==null||c.addEventListener("input",()=>{d.value=c.innerHTML}),f.forEach(U=>{U.addEventListener("click",()=>{const Z=U.dataset.richAction;document.execCommand(Z,!1,null),d.value=(c==null?void 0:c.innerHTML)??""})}),s==null||s.addEventListener("input",()=>{(l==null?void 0:l.dataset.userEdited)!=="true"&&(l.value=fu(s.value))}),l==null||l.addEventListener("input",()=>{l.dataset.userEdited=l.value.trim()?"true":"false"}),i==null||i.addEventListener("click",()=>{s&&(l.value=fu(s.value),l.dataset.userEdited="true")}),J==null||J.addEventListener("click",()=>{const U=(q==null?void 0:q.value)??"";P.open({type:"image",url:U,onSelect:Z=>{q&&(q.value=Z.url),Q(Z.url)}})}),k==null||k.addEventListener("click",async()=>{var de;const U=(de=L==null?void 0:L.value)==null?void 0:de.trim();if(!U){ge({title:"Kategori",message:"Nama kategori wajib diisi.",type:"warning"});return}const Z=W&&Number(W.value)||0;try{le(!0),await Zd(C,{name:U,parent:Z}),L.value="",W&&(W.value="0"),await ce(),ge({title:"Kategori",message:"Kategori berhasil ditambahkan.",type:"success"})}catch(ie){ge({title:"Kategori",message:ie.message??"Gagal menambah kategori.",type:"error"})}finally{le(!1)}});function le(U){k&&(U?(k.setAttribute("disabled","disabled"),I==null||I.classList.remove("hidden"),j==null||j.classList.add("opacity-70")):(k.removeAttribute("disabled"),I==null||I.classList.add("hidden"),j==null||j.classList.remove("opacity-70")))}n==null||n.addEventListener("submit",async U=>{U.preventDefault(),await mt(S,async()=>{await se()})});async function se(){var Z,de,ie;const U={name:((Z=s==null?void 0:s.value)==null?void 0:Z.trim())??"",slug:((de=l==null?void 0:l.value)==null?void 0:de.trim())??"",description:(d==null?void 0:d.value)??"",sku:((ie=h==null?void 0:h.value)==null?void 0:ie.trim())??"",harga_mitra:Number((y==null?void 0:y.value)??0),harga_kga:Number((p==null?void 0:p.value)??0),stok:Number((w==null?void 0:w.value)??0),status:(b==null?void 0:b.value)??"draft",created_at:_!=null&&_.value?`${_.value} 00:00:00`:void 0,thumbnail:(q==null?void 0:q.value)??"",categories:Array.from(M.selectedCategories)};if(!U.name){ge({title:"Form",message:"Nama produk wajib diisi.",type:"warning"});return}try{if(t)await Pd(e,t,U,"PUT"),ge({title:"Produk",message:"Produk berhasil diperbarui.",type:"success"});else if(await Pd(e,null,U,"POST"),ge({title:"Produk",message:"Produk berhasil dibuat.",type:"success"}),typeof a=="function"){a(`/dashboard/product/${e}`);return}}catch(he){ge({title:"Produk",message:he.message??"Gagal menyimpan produk.",type:"error"})}}async function X(){if(t){M.loading=!0;try{const U=await Pf(e,t);s.value=U.name,l.value=U.slug,l.dataset.userEdited="true",h.value=U.sku??"",y.value=U.harga_mitra??"",p.value=U.harga_kga??"",w.value=U.stok??"",b.value=U.status??"draft",_&&(_.value=U.created_at?U.created_at.split(" ")[0]:""),q.value=U.thumbnail??"",Q(U.thumbnail),M.selectedCategories=new Set((U.categories??[]).map(Z=>Number(Z))),D(U.description??""),me()}catch(U){ge({title:"Produk",message:U.message??"Gagal memuat data.",type:"error"})}finally{M.loading=!1}}}async function ce(){try{const U=await Ni(C,{per_page:200});M.categories=U.items??[],me(),re()}catch(U){A.innerHTML=`<p class="text-xs text-red-500">${U.message??"Gagal memuat kategori."}</p>`}}function me(){if(!A)return;if(!M.categories.length){A.innerHTML='<p class="text-xs text-slate-500">Tidak ada kategori.</p>',re();return}const U=Y(M.categories);A.innerHTML=v(U),re(),A.querySelectorAll("[data-category-checkbox]").forEach(Z=>{Z.addEventListener("change",()=>{const de=Number(Z.value);Z.checked?M.selectedCategories.add(de):M.selectedCategories.delete(de)})})}function re(U=0){if(!W)return;const Z=O(M.categories,U);W.innerHTML=Z,W.value=String(U??0)}function v(U=[]){return U.map(Z=>{var Se;const de=Number(Z.id??Z.taxonomy_id??0),ie=M.selectedCategories.has(de),he=(Se=Z.children)!=null&&Se.length?`<div class="ml-4 border-l border-slate-100 pl-3 space-y-1">${v(Z.children)}</div>`:"";return`
          <div class="space-y-1">
            <label class="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" value="${de}" data-category-checkbox ${ie?"checked":""} class="h-4 w-4 rounded border border-slate-300 text-primary-600" />
              <span>${mu(Z.name??"")}</span>
            </label>
            ${he}
          </div>
        `}).join("")}function O(U=[],Z=0){const de=Y(U),ie=[`<option value="0"${Number(Z)===0?" selected":""}>Tanpa parent</option>`];return ie.push(V(de,Z)),ie.join("")}function V(U=[],Z=0,de=0){return U.map(ie=>{var Be;const he=Number(ie.id??ie.taxonomy_id??0),Se=he===Number(Z),Pe="&nbsp;".repeat(de*2),Ne=(Be=ie.children)!=null&&Be.length?V(ie.children,Z,de+1):"";return`<option value="${he}"${Se?" selected":""}>${Pe}${mu(ie.name??"")}</option>${Ne}`}).join("")}function Y(U=[]){const Z=new Map,de=[];return U.forEach(ie=>{const he=Number(ie.id??ie.taxonomy_id??0);if(!he)return;const Se=Number(ie.parent??0),Pe={...ie,id:he,parent:Se,children:[]};Z.set(he,Pe)}),Z.forEach(ie=>{ie.parent&&Z.has(ie.parent)?Z.get(ie.parent).children.push(ie):de.push(ie)}),de}_&&(_.value=new Date().toISOString().slice(0,10)),Q(""),ce(),t&&X()}function fu(e=""){return e.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function mu(e=""){return e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Ng=10;function $g(){return{html:`
      <section class="space-y-6" data-product-kwarda-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Harga Anggota</p>
            <h1 class="text-2xl font-semibold text-slate-900">Kelola harga anggota per kwarda</h1>
            <p class="text-sm text-slate-500">Harga mengikuti kwarda tempat Anda terdaftar; hanya harga dapat diubah dari sini.</p>
          </div>
        </header>
        <div class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 space-y-4">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div class="flex flex-1 flex-wrap items-center gap-3">
              <div class="flex-1 min-w-0 relative">
                <input
                  type="text"
                  data-kwarda-search
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 pr-10 text-sm text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Cari nama produk..."
                  autocomplete="off"
                />
                <button
                  type="button"
                  data-kwarda-search-clear
                  class="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition hover:text-slate-600"
                  aria-label="Reset pencarian"
                >
                  <i class="ri-close-line text-base"></i>
                </button>
              </div>
              <button
                type="button"
                data-kwarda-search-button
                class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                Cari
              </button>
              <select data-kwarda-filter class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
                <option value="all">Semua harga</option>
                <option value="has_price">Sudah ada harga</option>
                <option value="no_price">Belum ada harga</option>
              </select>
              <button
                type="button"
                data-kwarda-delete-all
                class="hidden rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300"
                disabled
              >
                Delete Selected
              </button>
            </div>
            <div class="text-xs text-slate-500">
              <span data-kwarda-pagination>Memuat...</span>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead>
                <tr class="text-xs uppercase tracking-wide text-slate-500">
                  <th class="px-3 py-2">
                    <input type="checkbox" data-kwarda-select-all class="h-4 w-4 rounded border border-slate-200 text-primary-600" />
                  </th>
                  <th class="px-3 py-2">Nama produk</th>
                  <th class="px-3 py-2">Harga</th>
                  <th class="px-3 py-2">Stok akhir</th>
                  <th class="px-3 py-2">Aksi</th>
                </tr>
              </thead>
              <tbody data-kwarda-body>
                <tr>
                  <td colspan="5" class="px-3 py-6 text-center text-slate-500">Memuat...</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-500">
            <div>
              <button data-kwarda-prev class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-primary-300">Sebelumnya</button>
              <button data-kwarda-next class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-primary-300">Berikutnya</button>
            </div>
            <span data-kwarda-page-info></span>
          </div>
        </div>
      </section>
    `,afterRender:()=>Tg()}}function Tg(){const e=document.querySelector("[data-product-kwarda-root]");if(!e)return;const t=e.querySelector("[data-kwarda-search]"),a=e.querySelector("[data-kwarda-search-button]"),r=e.querySelector("[data-kwarda-search-clear]"),n=e.querySelector("[data-kwarda-filter]"),s=e.querySelector("[data-kwarda-delete-all]"),l=e.querySelector("[data-kwarda-pagination]"),i=e.querySelector("[data-kwarda-page-info]"),d=e.querySelector("[data-kwarda-body]"),c=e.querySelector("[data-kwarda-select-all]"),f=e.querySelector("[data-kwarda-prev]"),h=e.querySelector("[data-kwarda-next]"),y=fe.getKwarda(),p={page:1,perPage:Ng,search:"",filter:"all",totalPages:1,total:0,items:[],loading:!1,kwardaId:(y==null?void 0:y.id)??null,selected:new Set},w=Eg(),b=async()=>{var k,I,j;p.loading=!0,_();try{console.log("load product kwarda",{page:p.page,per_page:p.perPage,search:p.search,filter:p.filter,kwarda_id:p.kwardaId});const W={page:p.page,per_page:p.perPage,search:p.search,filter:p.filter};p.kwardaId&&(W.kwarda_id=p.kwardaId);const F=await $f(W);console.log("product kwarda response",F),p.items=F.items??[],p.total=((k=F.meta)==null?void 0:k.total)??0,p.page=((I=F.meta)==null?void 0:I.page)??p.page,p.totalPages=((j=F.meta)==null?void 0:j.total_pages)??1,p.selected.clear(),c&&(c.checked=!1),_(),A(),L()}catch(W){console.error("failed product kwarda load",W),d.innerHTML=`
        <tr>
          <td colspan="4" class="px-3 py-6 text-center text-sm text-red-500">${W.message??"Gagal memuat data."}</td>
        </tr>
      `}finally{p.loading=!1,_()}},_=()=>{if(d){if(p.loading){d.innerHTML=`
        ${Array.from({length:3}).map(()=>`
              <tr class="border-t border-slate-100">
                <td class="px-3 py-4"><div class="h-3 w-3/4 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-1/2 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-1/2 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-1/2 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-3/4 rounded-full bg-slate-200 animate-pulse"></div></td>
              </tr>
            `).join("")}
      `;return}if(!p.items.length){d.innerHTML=`
        <tr>
          <td colspan="5" class="px-3 py-6 text-center text-sm text-slate-500">Belum ada harga.</td>
        </tr>
      `;return}d.innerHTML=p.items.map(k=>{const I=!!k.productKwardaId,j=k.harga?new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR"}).format(k.harga):"Belum ada harga",W=typeof k.stokAkhir=="number"?k.stokAkhir:"—";return`
            <tr class="border-t border-slate-100">
              <td class="px-3 py-3">
                <input
                  type="checkbox"
                  data-kwarda-checkbox
                  data-price-id="${I?k.productKwardaId:""}"
                  class="h-4 w-4 rounded border border-slate-200 text-primary-600"
                  ${I?"":"disabled"}
                  ${I&&p.selected.has(k.productKwardaId)?"checked":""}
                />
              </td>
              <td class="px-3 py-3">
                <div class="font-semibold text-slate-900">${k.name}</div>
                <p class="text-xs text-slate-400">/${k.slug}</p>
              </td>
              <td class="px-3 py-3 text-sm text-slate-600">${j}</td>
              <td class="px-3 py-3 text-sm text-slate-600">${W}</td>
              <td class="px-3 py-3 flex flex-wrap gap-2">
                <button data-kwarda-edit="${k.productId}" class="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300 hover:text-primary-500">
                  Edit Harga
                </button>
                ${I?`<button data-kwarda-delete="${k.productKwardaId}" class="inline-flex items-center rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300">
                        Hapus Harga
                      </button>`:""}
              </td>
            </tr>
          `}).join(""),d.querySelectorAll("[data-kwarda-checkbox]").forEach(k=>{k.addEventListener("change",()=>{const I=Number(k.dataset.priceId);I&&(k.checked?p.selected.add(I):(p.selected.delete(I),c&&(c.checked=!1)),A())})})}},S=()=>{var I;const k=!!((I=t==null?void 0:t.value)!=null&&I.trim());r==null||r.classList.toggle("hidden",!k)},A=()=>{if(!s)return;const k=p.selected.size>0;s.classList.toggle("hidden",!k),s.disabled=!k,k?s.classList.add("bg-red-500","text-white","border-transparent"):s.classList.remove("bg-red-500","text-white","border-transparent")},L=()=>{if(l){const k=p.total===0?0:(p.page-1)*p.perPage+1,I=Math.min(p.total,p.page*p.perPage);l.textContent=p.total?`Menampilkan ${k} - ${I} dari ${p.total}`:"Belum ada data."}i&&(i.textContent=`Halaman ${p.page} dari ${p.totalPages}`),f&&(f.disabled=p.page<=1),h&&(h.disabled=p.page>=p.totalPages)};f==null||f.addEventListener("click",async()=>{p.page<=1||(p.page-=1,await b())}),h==null||h.addEventListener("click",async()=>{p.page>=p.totalPages||(p.page+=1,await b())}),a==null||a.addEventListener("click",()=>{mt(a,async()=>{var k;p.search=((k=t==null?void 0:t.value)==null?void 0:k.trim())??"",p.page=1,await b()})}),r==null||r.addEventListener("click",async()=>{t&&(t.value="",p.search="",p.page=1,S(),await b())}),t==null||t.addEventListener("input",()=>{S()}),t==null||t.addEventListener("keydown",k=>{k.key==="Enter"&&(k.preventDefault(),a==null||a.click())}),n==null||n.addEventListener("change",()=>{p.filter=n.value,p.page=1,b()}),c==null||c.addEventListener("change",()=>{const k=c.checked;p.selected.clear(),k&&p.items.forEach(I=>{I.productKwardaId&&p.selected.add(I.productKwardaId)}),_(),A()}),s==null||s.addEventListener("click",()=>{p.selected.size&&Oe({title:"Konfirmasi hapus banyak",message:`Yakin ingin menghapus ${p.selected.size} harga?`,confirmLabel:"Hapus",onConfirm:async()=>{try{for(const k of[...p.selected])await tu(k);ge({title:"Harga",message:"Harga berhasil dihapus.",type:"success"}),p.selected.clear(),await b()}catch(k){ge({title:"Harga",message:k.message??"Gagal menghapus.",type:"error"})}}})}),e.addEventListener("click",k=>{const I=k.target.closest("[data-kwarda-edit]"),j=k.target.closest("[data-kwarda-delete]");if(I){k.preventDefault();const W=Number(I.dataset.kwardaEdit),F=p.items.find(q=>q.productId===W);F&&w.open({...F,kwardaId:F.kwardaId??p.kwardaId});return}if(j){k.preventDefault();const W=Number(j.dataset.kwardaDelete);if(!W)return;Oe({title:"Konfirmasi hapus harga",message:"Yakin ingin menghapus entry harga ini?",confirmLabel:"Hapus",onConfirm:async()=>{try{await tu(W),ge({title:"Harga",message:"Harga berhasil dihapus.",type:"success"}),await b()}catch(F){ge({title:"Harga",message:F.message??"Gagal menghapus.",type:"error"})}}})}}),w.onSave=async k=>{try{await b0(k),ge({title:"Harga",message:"Harga berhasil diperbarui.",type:"success"}),await b()}catch(I){ge({title:"Harga",message:I.message??"Gagal memperbarui.",type:"error"})}},S(),b()}function Eg(){const e=document.createElement("div");e.className="fixed inset-0 z-[250] hidden flex items-center justify-center bg-slate-900/70 px-4 py-6",e.innerHTML=`
    <div class="absolute inset-0" data-price-modal-close></div>
    <div class="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
      <h3 class="text-lg font-semibold text-slate-900">Edit harga kwarda</h3>
      <p class="text-sm text-slate-500" data-price-stock>Stok akhir: —</p>
      <form class="mt-4 space-y-4" data-price-modal-form>
        <label class="space-y-2 text-sm text-slate-600">
          <span>Harga</span>
          <input type="number" step="0.01" data-price-input class="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
        </label>
        <div class="flex justify-end gap-2">
          <button type="button" data-price-modal-cancel class="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-slate-300">Batal</button>
          <button type="submit" class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500">Simpan</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(e);const t=e.querySelectorAll("[data-price-modal-close]"),a=e.querySelector("[data-price-modal-cancel]"),r=e.querySelector("[data-price-modal-form]"),n=e.querySelector("[data-price-input]"),s=e.querySelector("[data-price-stock]");let l=null,i=null,d=null,c=null;const f=()=>{e.classList.add("hidden")},h=y=>{if(l=y.productKwardaId??null,i=y.productId??null,d=y.kwardaId??null,n&&(n.value=y.harga??""),s){const p=y.stokAkhir!=null?y.stokAkhir:"—";s.textContent=`Stok akhir: ${p}`}e.classList.remove("hidden")};return t.forEach(y=>y.addEventListener("click",f)),a==null||a.addEventListener("click",()=>{f()}),r==null||r.addEventListener("submit",y=>{if(y.preventDefault(),!i||!d){ge({title:"Harga",message:"Kwarda tidak dikenali.",type:"error"});return}f(),typeof c=="function"&&c({id:l,product_id:i,kwarda_id:d,harga:Number((n==null?void 0:n.value)??0)})}),{open:h,set onSave(y){c=y}}}const jg=10;function zl({path:e}){const t=e!=null&&e.includes("/dashboard/product/mitra")?"mitra":e!=null&&e.includes("/dashboard/product/umum")?"umum":"anggota",a=t==="mitra"?"Mitra":t==="umum"?"Umum":"Anggota";return{html:`
      <section class="space-y-6" data-product-list-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk ${a}</p>
              <h1 class="text-2xl font-semibold text-slate-900">Kelola katalog ${a}</h1>
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <a
                href="/dashboard/product/${t}/new"
                data-link
                class="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                <i class="ri-add-line"></i>
                New Product ${a}
              </a>
            </div>
          </div>
        </header>
        <div class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 space-y-4">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div class="flex flex-1 flex-wrap items-center gap-3">
                <div class="flex-1 min-w-0 relative">
                  <input
                    type="text"
                    data-product-search-input
                    class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="Cari nama produk..."
                    autocomplete="off"
                  />
                  <button
                    type="button"
                    data-product-search-clear
                    class="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition hover:text-slate-600"
                    aria-label="Reset pencarian"
                  >
                    <i class="ri-close-line text-base"></i>
                  </button>
                </div>
                <button
                  type="button"
                  data-product-search-button
                class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                Cari
              </button>
              <button
                type="button"
                data-product-delete-all
                class="hidden rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300"
              >
                Delete Selected
              </button>
            </div>
            <div class="text-xs text-slate-500">
              <span data-product-pagination-info>Memuat...</span>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm" data-product-table>
              <thead>
                <tr class="text-xs uppercase tracking-wide text-slate-500">
                  <th class="px-3 py-2">
                    <input type="checkbox" data-product-select-all class="h-4 w-4 rounded border border-slate-200 text-primary-600" />
                  </th>
                  <th class="px-3 py-2">Nama produk</th>
                  <th class="px-3 py-2 hidden lg:table-cell">Created by</th>
                  <th class="px-3 py-2 hidden lg:table-cell">Aksi</th>
                </tr>
              </thead>
              <tbody data-product-table-body>
                <tr>
                  <td colspan="4" class="px-3 py-6 text-center text-slate-500">
                    Memuat data...
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-500">
            <div>
              <button data-product-prev class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-primary-300">Sebelumnya</button>
              <button data-product-next class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold transition hover:border-primary-300">Berikutnya</button>
            </div>
            <span data-product-page-label></span>
        </div>
        </div>
      </section>
    `,afterRender:()=>Cg(t)}}function Cg(e){const t=document.querySelector("[data-product-list-root]");if(!t)return;const a=e==="mitra"?"Mitra":e==="umum"?"Umum":"Anggota",r=t.querySelector("[data-product-table-body]"),n=t.querySelector("[data-product-pagination-info]"),s=t.querySelector("[data-product-page-label]"),l=t.querySelector("[data-product-search-input]"),i=t.querySelector("[data-product-search-button]"),d=t.querySelector("[data-product-search-clear]"),c=t.querySelector("[data-product-delete-all]"),f=t.querySelector("[data-product-select-all]"),h=t.querySelector("[data-product-prev]"),y=t.querySelector("[data-product-next]"),p={page:1,perPage:jg,search:"",totalPages:1,total:0,items:[],loading:!1,selected:new Set},w=()=>{var k;const L=!!((k=l==null?void 0:l.value)!=null&&k.trim());d==null||d.classList.toggle("hidden",!L)};i==null||i.addEventListener("click",()=>{mt(i,async()=>{var L;p.search=((L=l==null?void 0:l.value)==null?void 0:L.trim())??"",p.page=1,w(),await b()})}),d==null||d.addEventListener("click",async()=>{l&&(l.value="",p.search="",p.page=1,w(),await b())}),l==null||l.addEventListener("keydown",L=>{L.key==="Enter"&&(L.preventDefault(),i==null||i.click())}),l==null||l.addEventListener("input",()=>{w()}),c==null||c.addEventListener("click",()=>{p.selected.size&&Oe({title:"Konfirmasi hapus banyak",message:`Yakin ingin menghapus ${p.selected.size} produk?`,confirmLabel:"Hapus",onConfirm:async()=>{try{await m0(e,Array.from(p.selected)),ge({title:"Produk",message:"Produk berhasil dihapus.",type:"success"}),p.selected.clear(),await b()}catch(L){ge({title:"Produk",message:L.message??"Gagal menghapus.",type:"error"})}}})}),f==null||f.addEventListener("change",()=>{const L=f.checked;p.selected.clear(),L&&p.items.forEach(k=>p.selected.add(k.id)),_(),A()}),h==null||h.addEventListener("click",async()=>{p.page<=1||(p.page-=1,await b())}),y==null||y.addEventListener("click",async()=>{p.page>=p.totalPages||(p.page+=1,await b())}),t.addEventListener("click",async L=>{const k=L.target.closest("[data-product-action]");if(!k)return;L.preventDefault();const I=k.dataset.productAction,j=k.dataset.productId;j&&I==="delete"&&Oe({title:"Konfirmasi hapus",message:"Yakin ingin menghapus produk ini?",confirmLabel:"Hapus",onConfirm:async()=>{try{await Nf(e,j),p.selected.delete(Number(j)),ge({title:"Produk",message:"Produk berhasil dihapus.",type:"success"}),await b()}catch(W){ge({title:"Produk",message:W.message??"Gagal menghapus.",type:"error"})}}})});const b=async()=>{var L,k,I;p.loading=!0,_();try{const j=await Ad(e,{page:p.page,per_page:p.perPage,search:p.search});p.items=j.items??[],p.totalPages=((L=j.meta)==null?void 0:L.total_pages)??1,p.total=((k=j.meta)==null?void 0:k.total)??0,p.page=((I=j.meta)==null?void 0:I.page)??p.page,p.selected.clear(),p.loading=!1,_(),S(),A(),f&&(f.checked=!1)}catch(j){p.loading=!1,r.innerHTML=`
        <tr>
          <td colspan="4" class="px-3 py-6 text-center text-sm text-red-500">${j.message??"Gagal memuat data."}</td>
        </tr>
      `}finally{p.loading=!1}},_=()=>{if(r){if(p.loading){r.innerHTML=`
        ${Array.from({length:3}).map(()=>`
              <tr class="border-t border-slate-100">
                <td class="px-3 py-4"><div class="h-3 w-3/4 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-full rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-2/3 rounded-full bg-slate-200 animate-pulse"></div></td>
                <td class="px-3 py-4"><div class="h-3 w-3/4 rounded-full bg-slate-200 animate-pulse"></div></td>
              </tr>
            `).join("")}
      `;return}if(!p.items.length){r.innerHTML=`
        <tr>
          <td colspan="4" class="px-3 py-6 text-center text-sm text-slate-500">Belum ada produk ${a.toLowerCase()}.</td>
        </tr>
      `;return}r.innerHTML=p.items.map(L=>`
          <tr class="border-t border-slate-100">
            <td class="px-3 py-3">
              <input type="checkbox" class="h-4 w-4 rounded border border-slate-200 text-primary-600" data-product-row-checkbox data-product-id="${L.id}" ${p.selected.has(L.id)?"checked":""} />
            </td>
            <td class="px-3 py-3">
              <div class="flex flex-col gap-1">
                <a href="/product/${L.slug}" data-link target="_blank" rel="noreferrer" class="font-semibold text-slate-900 transition hover:text-primary-600">${L.name}</a>
                <p class="text-xs text-slate-400">SKU ${L.sku||"-"}</p>
                <div class="flex flex-wrap gap-2 text-xs text-slate-500 lg:hidden">
                  <a
                    class="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1 font-semibold text-primary-600 transition hover:border-primary-300 hover:text-primary-500"
                    href="/dashboard/product/${e}/edit/${L.id}"
                    data-link
                  >
                    Edit
                  </a>
                  <button
                    data-product-action="delete"
                    data-product-id="${L.id}"
                    class="inline-flex items-center rounded-full border border-red-200 bg-white px-3 py-1 font-semibold text-red-600 transition hover:border-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </td>
            <td class="px-3 py-3 text-xs text-slate-500 hidden lg:table-cell">${L.created_by_name}</td>
            <td class="px-3 py-3 hidden lg:table-cell flex flex-wrap gap-2">
              <a
                class="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300 hover:text-primary-500"
                href="/dashboard/product/${e}/edit/${L.id}"
                data-link
              >
                Edit
              </a>
              <button
                data-product-action="delete"
                data-product-id="${L.id}"
                class="inline-flex items-center rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300"
              >
                Delete
              </button>
            </td>
          </tr>
        `).join(""),r.querySelectorAll("[data-product-row-checkbox]").forEach(L=>{L.addEventListener("change",()=>{const k=Number(L.dataset.productId);L.checked?p.selected.add(k):(p.selected.delete(k),f&&(f.checked=!1)),A()})})}},S=()=>{if(n){const L=p.total===0?0:(p.page-1)*p.perPage+1,k=Math.min(p.total,p.page*p.perPage);n.textContent=p.total?`Menampilkan ${L} - ${k} dari ${p.total}`:""}s&&(s.textContent=`Halaman ${p.page} dari ${p.totalPages}`),h&&(h.disabled=p.page<=1),y&&(y.disabled=p.page>=p.totalPages)},A=()=>{if(!c)return;const L=p.selected.size>0;c.classList.toggle("hidden",!L),c.disabled=!L,L?c.classList.add("bg-red-500","text-white","border-transparent"):c.classList.remove("bg-red-500","text-white","border-transparent")};w(),b()}const qg=10,Mg=e=>{if(!e)return"-";try{return new Date(e).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})}catch{return e}};function Ig(){return{html:`
      <section class="space-y-6" data-mitra-stock-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Stok Produk</p>
            <h1 class="text-2xl font-semibold text-slate-900">Kelola stok produk Anda</h1>
            <p class="text-sm text-slate-500">Mitra hanya dapat memperbarui stok tanpa mengubah harga.</p>
          </div>
        </header>
        <div class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 space-y-4">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div class="flex flex-1 flex-wrap items-center gap-3">
              <div class="flex-1 min-w-0 relative">
                <input
                  type="text"
                  data-mitra-search
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 pr-10 text-sm text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Cari nama produk..."
                  autocomplete="off"
                />
                <button
                  type="button"
                  data-mitra-search-clear
                  class="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition hover:text-slate-600"
                  aria-label="Reset pencarian"
                >
                  <i class="ri-close-line text-base"></i>
                </button>
              </div>
              <button
                type="button"
                data-mitra-search-button
                class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                Cari
              </button>
              <select data-mitra-filter class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
                <option value="all">Semua stok</option>
                <option value="has_stock">Ada stok</option>
                <option value="no_stock">Stok kosong</option>
              </select>
            </div>
            
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead>
                <tr class="text-xs uppercase tracking-wide text-slate-500">
                  <th class="px-3 py-2">Produk</th>
                  <th class="px-3 py-2 w-32 text-center">Stok</th>
                  <th class="px-3 py-2 w-44">Terakhir diubah</th>
                  <th class="px-3 py-2 w-32">Aksi</th>
                </tr>
              </thead>
              <tbody data-mitra-body>
                <tr>
                  <td colspan="4" class="px-3 py-6 text-center text-slate-500">Memuat...</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="flex items-center justify-between">
            <button
              type="button"
              data-mitra-page="prev"
              class="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <i class="ri-arrow-left-line"></i>
              Prev
            </button>
            <div class="flex items-center gap-2 text-xs text-slate-500" data-mitra-page-info>Halaman 1</div>
            <button
              type="button"
              data-mitra-page="next"
              class="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
              <i class="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </section>
    `,afterRender(){var y,p;const e=document.querySelector("[data-mitra-stock-root]");if(!e)return;const t={search:e.querySelector("[data-mitra-search]"),searchClear:e.querySelector("[data-mitra-search-clear]"),searchButton:e.querySelector("[data-mitra-search-button]"),filter:e.querySelector("[data-mitra-filter]"),body:e.querySelector("[data-mitra-body]"),pagination:e.querySelector("[data-mitra-pagination]"),pageInfo:e.querySelector("[data-mitra-page-info]"),pagePrev:e.querySelector('[data-mitra-page="prev"]'),pageNext:e.querySelector('[data-mitra-page="next"]')},a={page:1,search:"",filter:"all",loading:!1,items:[],meta:{page:1,total_pages:1,total:0}},r=()=>{var b,_;if(!t.searchClear)return;const w=!!((_=(b=t.search)==null?void 0:b.value)!=null&&_.trim());t.searchClear.classList.toggle("hidden",!w)},n=()=>{const{page:w,total_pages:b=1,total:_=0}=a.meta||{};t.pageInfo&&(t.pageInfo.textContent=`Halaman ${w??1} dari ${b??1}`),t.pagePrev&&(t.pagePrev.disabled=(w??1)<=1||a.loading),t.pageNext&&(t.pageNext.disabled=(w??1)>=(b??1)||a.loading)},s=()=>{const w=`
          <tr>
            <td class="px-3 py-4">
              <div class="h-4 w-48 skeleton"></div>
              <div class="mt-2 h-3 w-32 skeleton"></div>
            </td>
            <td class="px-3 py-4">
              <div class="h-10 w-28 skeleton rounded-xl"></div>
            </td>
            <td class="px-3 py-4">
              <div class="h-9 w-20 skeleton rounded-xl"></div>
            </td>
          </tr>
        `;t.body.innerHTML=w.repeat(3)},l=()=>{t.body.innerHTML=`
          <tr>
            <td colspan="3" class="px-3 py-8 text-center text-slate-500">Belum ada produk yang dapat diubah stoknya.</td>
          </tr>
        `},i=()=>{if(!a.items.length){l();return}t.body.innerHTML=a.items.map(w=>{const b=Number.isFinite(w.stock)?w.stock:0;return`
              <tr class="border-t border-slate-100" data-mitra-row data-product-id="${w.productId}" data-entry-id="${w.productMitraId??""}">
                <td class="px-3 py-3 align-top">
                  <p class="font-semibold text-slate-900">${w.name??"-"}</p>
                  <p class="text-xs text-slate-500">${w.slug??""}</p>
                </td>
                <td class="px-3 py-3 text-center align-middle text-sm font-semibold text-slate-800" data-mitra-stock>${b}</td>
                <td class="px-3 py-3 align-middle text-sm text-slate-600" data-mitra-updated>${Mg(w.updatedAt)}</td>
                <td class="px-3 py-3 align-middle">
                  <button
                    type="button"
                    data-mitra-stock-open
                    class="inline-flex items-center gap-1 rounded-2xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-primary-200 hover:text-primary-600"
                  >
                    <i class="ri-pencil-line"></i>
                    Ubah
                  </button>
                </td>
              </tr>
            `}).join("")},d=async()=>{a.loading=!0,s();try{const w={page:a.page,per_page:qg,search:a.search||void 0,filter:a.filter!=="all"?a.filter:void 0};console.info("[mitra-stock] load",w);const b=await Yd(w);console.info("[mitra-stock] result",b),a.items=b.items??[],a.meta=b.meta??{page:1,total_pages:1,total:0},i(),n()}catch(w){console.error("[mitra-stock] load failed",w),l(),ge({type:"error",title:"Gagal memuat",message:w.message??"Gagal memuat stok produk."})}finally{a.loading=!1,n()}},c=()=>{var w,b;a.search=((b=(w=t.search)==null?void 0:w.value)==null?void 0:b.trim())??"",a.page=1,d(),r()},f=w=>{w&&(w.classList.add("opacity-0","translate-y-2"),setTimeout(()=>w.remove(),160))},h=w=>{var W,F;if(!w)return;const b=Number(w.dataset.productId),_=w.dataset.entryId?Number(w.dataset.entryId):void 0,S=((W=w.querySelector("p.font-semibold"))==null?void 0:W.textContent)??"Produk",A=Number.parseInt(((F=w.querySelector("[data-mitra-stock]"))==null?void 0:F.textContent)??"0",10)||0,L=document.createElement("div");L.className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-900/40 px-4 py-6 backdrop-blur transition opacity-0 translate-y-2",L.innerHTML=`
          <div class="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5">
            <div class="flex items-center justify-between px-6 pt-6">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wide text-primary-600">Ubah stok</p>
                <h3 class="text-lg font-semibold text-slate-900">${S}</h3>
              </div>
              <button type="button" class="rounded-full p-2 text-slate-500 hover:bg-slate-100" data-mitra-modal-close>
                <i class="ri-close-line text-lg"></i>
              </button>
            </div>
            <div class="px-6 pb-6">
              <label class="mt-4 block text-sm font-semibold text-slate-800">Stok saat ini</label>
              <input
                type="number"
                min="0"
                inputmode="numeric"
                value="${A}"
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                data-mitra-modal-input
              />
              <p class="mt-2 text-xs text-slate-500">Masukkan stok terbaru untuk produk ini.</p>
              <div class="mt-6 flex justify-end gap-2">
                <button type="button" class="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50" data-mitra-modal-close>Batal</button>
                <button type="button" class="rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500" data-mitra-modal-save>
                  Simpan
                </button>
              </div>
            </div>
          </div>
        `;const k=L.querySelector("[data-mitra-modal-input]"),I=L.querySelector("[data-mitra-modal-save]"),j=()=>f(L);L.querySelectorAll("[data-mitra-modal-close]").forEach(q=>q.addEventListener("click",j)),L.addEventListener("click",q=>{q.target===L&&j()}),I==null||I.addEventListener("click",()=>{const q=(k==null?void 0:k.value)??"0",J=Number.parseInt(q,10),P=Number.isFinite(J)&&J>0?J:0;if(!b){ge({type:"error",title:"Gagal",message:"Produk tidak valid."});return}mt(I,async()=>{try{const C=await x0({id:_,product_id:b,stok:P});console.info("[mitra-stock] saved",C),w.dataset.entryId=(C==null?void 0:C.productMitraId)??(C==null?void 0:C.id)??_??"";const M=a.items.findIndex(Q=>Q.productId===b),D=(C==null?void 0:C.updatedAt)??new Date().toISOString();M>=0&&(a.items[M]={...a.items[M],stock:Number.isFinite(C==null?void 0:C.stock)?C.stock:P,productMitraId:(C==null?void 0:C.productMitraId)??(C==null?void 0:C.id)??a.items[M].productMitraId,updatedAt:D}),i(),ge({type:"success",title:"Stok tersimpan",message:"Perubahan stok berhasil disimpan."}),j()}catch(C){console.error("[mitra-stock] save failed",C),ge({type:"error",title:"Gagal menyimpan",message:C.message??"Gagal menyimpan stok."})}})}),document.body.appendChild(L),requestAnimationFrame(()=>L.classList.remove("opacity-0","translate-y-2"))};console.info("[mitra-stock] init"),e.addEventListener("click",w=>{var L;if(w.target.closest("[data-mitra-search-button]")){w.preventDefault(),c();return}if(w.target.closest("[data-mitra-search-clear]")&&t.search){t.search.value="",r(),c();return}const S=w.target.closest("[data-mitra-page]");if(S&&!a.loading){const k=S.dataset.mitraPage,I=((L=a.meta)==null?void 0:L.total_pages)??1,j=k==="prev"?Math.max(1,a.page-1):Math.min(I,a.page+1);j!==a.page&&(a.page=j,d());return}const A=w.target.closest("[data-mitra-stock-open]");if(A){w.preventDefault();const k=A.closest("[data-mitra-row]");h(k)}}),e.addEventListener("change",w=>{const b=w.target.closest("[data-mitra-filter]");b&&(a.filter=b.value,a.page=1,d())}),(y=t.search)==null||y.addEventListener("input",r),(p=t.search)==null||p.addEventListener("keypress",w=>{w.key==="Enter"&&(w.preventDefault(),c())}),r(),d()}}}function Dg(){return{html:`
      <section class="space-y-6" data-stock-shell>
        <header class="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Manajemen Stok KGA</p>
            <h1 class="text-2xl font-semibold text-slate-900">Stok Produk</h1>
          </div>
          <form class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" data-search-form>
            <input
              type="text"
              placeholder="Cari produk..."
              class="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-search-input
            />
            <button
              type="submit"
              class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              Cari
            </button>
          </form>
        </header>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-table-container>
            ${hu()}
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-600" data-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const e=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member").toLowerCase();if(!["admin_kga","super_admin"].includes(e)){const h=document.querySelector("[data-stock-shell]");h&&(h.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}const t=document.querySelector("[data-table-container]"),a=document.querySelector("[data-pagination]"),r=document.querySelector("[data-search-form]"),n=document.querySelector("[data-search-input]"),s={items:[],meta:null,page:1,perPage:10,search:""};async function l(){t&&(t.innerHTML=hu());try{const[h,y]=await Promise.all([Ad("mitra",{page:1,per_page:200,search:s.search}),Ad("umum",{page:1,per_page:200,search:s.search})]),p=[...Array.isArray(h.items)?h.items.map(L=>({...L,type:L.type??"mitra"})):[],...Array.isArray(y.items)?y.items.map(L=>({...L,type:L.type??"umum"})):[]],w=p.length,b=Math.max(1,Math.ceil(w/s.perPage)),_=Math.min(s.page,b);s.page=_;const S=(_-1)*s.perPage,A=p.slice(S,S+s.perPage);s.items=A,s.meta={total:w,page:_,per_page:s.perPage,total_pages:b},i(),d()}catch(h){console.error("[manajemen-stok-kga] load failed",h),t&&(t.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat data.</div>'),ge({title:"Gagal",message:(h==null?void 0:h.message)??"Tidak dapat memuat produk.",type:"error"})}}function i(){if(!t)return;if(!s.items.length){t.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada produk.</div>';return}const h=`
          <div class="hidden md:grid grid-cols-[2fr,1fr,120px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama</span>
            <span class="text-right">Stok</span>
            <span class="text-right">Aksi</span>
          </div>
        `,y=s.items.map(p=>{const w=p.name??"-",b=p.stok??0,_=(p.type??"").toLowerCase()==="umum"?"Umum":"Mitra";return`
              <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[2fr,1fr,120px] md:items-center">
                <div>
                  <p class="font-semibold text-slate-900">${w}</p>
                  <p class="text-xs text-slate-500">${p.slug??""}</p>
                  <span class="mt-1 inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">${_}</span>
                </div>
                <div class="text-left md:text-right">
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Stok</p>
                  <p class="text-base font-semibold text-primary-700">${b}</p>
                </div>
                <div class="flex justify-start md:justify-end">
                  <button
                    type="button"
                    class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    data-action="edit-stock"
                    data-id="${p.id}"
                    data-name="${w}"
                    data-type="${p.type??"mitra"}"
                    data-stok="${b}"
                  >
                    Update Stok
                  </button>
                </div>
              </div>
            `}).join("");t.innerHTML=h+'<div class="space-y-3">'+y+"</div>",t.querySelectorAll('[data-action="edit-stock"]').forEach(p=>{p.addEventListener("click",()=>{const w=p.getAttribute("data-id"),b=p.getAttribute("data-name")??"",_=Number(p.getAttribute("data-stok")??"0"),S=p.getAttribute("data-type")??"mitra";c({productId:w,productName:b,productStok:_,productType:S})})})}function d(){if(!a)return;const h=s.meta;if(!h){a.innerHTML="";return}const y=h.page??s.page,p=h.total_pages??1,w=h.total??0,b=y>1?y-1:null,_=y<p?y+1:null;a.innerHTML=`
          <div class="flex items-center gap-2">
            <button ${b?"":"disabled"} data-page="${b??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Prev</button>
            <span>Hal ${y} / ${p} · ${w} data</span>
            <button ${_?"":"disabled"} data-page="${_??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Next</button>
          </div>
        `}function c({productId:h,productName:y,productStok:p,productType:w}){Oe({title:"Update Stok",message:`
            <div class="space-y-3 text-sm text-slate-700">
              <p class="font-semibold text-slate-900">${y}</p>
              <label class="block text-xs font-semibold text-slate-600">
                Stok
                <input
                  type="number"
                  min="0"
                  value="${p}"
                  data-modal-stok
                  class="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                />
              </label>
            </div>
          `,confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const b=document.querySelector("#modal-root"),_=b==null?void 0:b.querySelector("[data-modal-stok]"),S=Number.parseInt((_==null?void 0:_.value)??"0",10);if(!Number.isFinite(S)||S<0){ge({title:"Perhatian",message:"Stok tidak valid.",type:"warning"});return}const A=b==null?void 0:b.querySelector("[data-modal-confirm]");await Rg(A,async()=>{await f(h,w,S),await l()})}})}async function f(h,y,p){try{const w=await Pf(y,h),b={name:w.name,slug:w.slug,type:w.type??y??"mitra",sku:w.sku,description:w.description,thumbnail:w.thumbnail,harga_mitra:w.harga_mitra??w.hargaMitra??0,harga_kga:w.harga_kga??w.hargaKga??0,stok:p};await Pd(y,h,b,"PUT"),ge({title:"Berhasil",message:"Stok diperbarui.",type:"success"})}catch(w){throw console.error("[manajemen-stok-kga] update stok gagal",w),ge({title:"Gagal",message:(w==null?void 0:w.message)??"Tidak dapat memperbarui stok.",type:"error"}),w}}a==null||a.addEventListener("click",h=>{const y=h.target.closest("[data-page]");if(!y||!y.dataset.page)return;const p=Number(y.dataset.page);Number.isFinite(p)&&p>0&&p!==s.page&&(s.page=p,l())}),r==null||r.addEventListener("submit",h=>{h.preventDefault(),s.search=(n==null?void 0:n.value.trim())??"",s.page=1,l()}),await l()}}}function hu(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}async function Rg(e,t){if(!e){await t();return}const a=e.innerHTML;e.setAttribute("disabled","disabled"),e.innerHTML='<span class="loader mr-2 h-4 w-4"></span>Memproses...';try{await t()}finally{e.innerHTML=a,e.removeAttribute("disabled")}}const gu={success:"border-emerald-200 bg-emerald-50 text-emerald-700",warning:"border-amber-200 bg-amber-50 text-amber-700",danger:"border-red-200 bg-red-50 text-red-700",info:"border-primary-200 bg-primary-50 text-primary-700",neutral:"border-slate-200 bg-slate-50 text-slate-600",muted:"border-slate-200 bg-slate-100 text-slate-500"};function Sa(e,t="neutral"){let a=e;if(typeof e=="number")switch(e){case 0:a="Belum Aktif";break;case 1:a="Aktif";break;case 2:a="Suspend";break;default:a=e}return`<span class="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${gu[t]??gu.neutral}">${a}</span>`}function Rr(e=3,t="h-6 rounded-2xl"){return Array.from({length:e}).map(()=>`<div class="skeleton ${t}"></div>`).join("")}function dr(e){return`
    <div class="rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-8 text-center text-sm text-slate-500">
      <p class="font-semibold text-slate-700">${e??"Belum ada data."}</p>
    </div>
  `}function La(e=""){let t=e;if(typeof e=="number"){if(e===0)return"muted";switch(e){case 1:t="aktif";break;case 2:t="suspend";break;default:t=e.toString()}}const a=t.toLowerCase();return a.includes("aktif")||a.includes("selesai")?"success":a.includes("menunggu")||a.includes("butuh")||a.includes("perlu")||a.includes("belum_verifikasi")?"warning":a.includes("suspend")||a.includes("risk")||a.includes("bidding")?"danger":a.includes("draft")||a.includes("onboarding")?"neutral":"info"}function Fg({params:e}){const t=(e==null?void 0:e.taxonomy)??"informasi",a=Kg(t),r=(e==null?void 0:e.id)??null;return{html:`
      <section class="space-y-6" data-taxonomy-detail-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Taxonomy / ${a}</p>
              <h1 class="text-2xl font-semibold text-slate-900">Edit "${a}"</h1>
              <p class="text-sm text-slate-500">Perbarui nama, slug, deskripsi, dan relasi parent.</p>
            </div>
            <a
              href="/taxonomy/${t}"
              data-link
              class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-600"
            >
              <i class="ri-arrow-left-line"></i>
              Kembali ke daftar
            </a>
          </div>
        </header>
        <div class="rounded-3xl bg-white p-6 shadow-sm">
          <div data-taxonomy-detail-body>
            ${Rr(4,"h-6")}
          </div>
        </div>
      </section>
    `,afterRender:()=>Og(t,r)}}async function Og(e,t){const a=document.querySelector("[data-taxonomy-detail-root]"),r=a==null?void 0:a.querySelector("[data-taxonomy-detail-body]");if(r){if(!t){r.innerHTML=dr("ID taxonomy tidak valid.");return}r.innerHTML=Rr(4,"h-6");try{let L=function(I){h&&(I?(h.setAttribute("disabled","disabled"),h.setAttribute("aria-busy","true"),y==null||y.classList.remove("hidden"),p==null||p.classList.add("opacity-70")):(h.removeAttribute("disabled"),h.removeAttribute("aria-busy"),y==null||y.classList.add("hidden"),p==null||p.classList.remove("opacity-70")))},k=function(I){if(w){if(!I){w.innerHTML=`
          <div class="flex h-full flex-col items-center justify-center gap-1">
            <i class="ri-image-line text-lg"></i>
            <p>Belum ada thumbnail</p>
          </div>
        `;return}w.innerHTML=`<img src="${js(I)}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />`}};const[n,s]=await Promise.all([pg(e,t),Ni(e,{page:1,per_page:100})]);if(!n)throw new Error("Detail taxonomy tidak ditemukan.");const l=Bg(s.items??[],n.parent??0,n.id);r.innerHTML=`
      <form class="space-y-6" data-taxonomy-detail-form>
        <div class="grid gap-4 md:grid-cols-2">
          <article class="rounded-2xl border border-slate-100 p-4 text-sm">
            <p class="text-xs uppercase tracking-wide text-slate-400">ID</p>
            <p class="text-lg font-semibold text-slate-900">#${n.id}</p>
            <p class="text-xs text-slate-500">Slug saat ini: /${e}/${n.slug}</p>
          </article>
          <article class="rounded-2xl border border-slate-100 p-4 text-sm">
            <p class="text-xs uppercase tracking-wide text-slate-400">Count</p>
            <p class="text-3xl font-semibold text-primary-600">${n.count??0}</p>
            <p class="text-xs text-slate-500">Objek terkait (jika ada)</p>
          </article>
        </div>
        <div class="space-y-4 rounded-2xl border border-slate-100 p-4">
          <label class="space-y-2 text-sm text-slate-700">
            <span>Nama taxonomy</span>
            <input
              name="name"
              type="text"
              required
              autocomplete="off"
              value="${js(n.name??"")}"
              class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </label>
          <label class="space-y-2 text-sm text-slate-700">
            <span>Slug</span>
            <input
              name="slug"
              type="text"
              autocomplete="off"
              value="${js(n.slug??"")}"
              class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
            <p class="text-xs text-slate-500">Biarkan kosong untuk slug otomatis, atau ketik manual.</p>
          </label>
          <label class="space-y-2 text-sm text-slate-700">
            <span>Deskripsi singkat</span>
            <textarea
              name="description"
              rows="3"
              class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >${js(n.description??"")}</textarea>
          </label>
          <label class="space-y-2 text-sm text-slate-700">
            <span>Thumbnail (opsional)</span>
            <div
              class="h-32 w-full overflow-hidden rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-center text-xs text-slate-400"
              data-taxonomy-detail-thumbnail-preview
            >
              <div class="flex h-full flex-col items-center justify-center gap-1">
                <i class="ri-image-line text-lg"></i>
                <p>Belum ada thumbnail</p>
              </div>
            </div>
            <input
              type="hidden"
              name="thumbnail"
              data-taxonomy-detail-thumbnail-input
              value="${js(n.thumbnail??"")}"
            />
            <button
              type="button"
              data-taxonomy-detail-thumbnail-button
              class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-600"
            >
              Ubah thumbnail
            </button>
          </label>
          <label class="space-y-2 text-sm text-slate-700">
            <span>Parent (opsional)</span>
            <select
              name="parent"
              data-taxonomy-detail-parent
              class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              ${l}
            </select>
            <p class="text-xs text-slate-500">Pilih parent untuk menjadikannya sub kategori.</p>
          </label>
        </div>
        <div class="flex flex-wrap gap-3">
          <button
            type="submit"
            data-taxonomy-detail-submit
            class="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
          >
            <span class="flex items-center gap-2">
              <span data-taxonomy-detail-spinner class="hidden">
                <i class="ri-loader-line animate-spin text-base leading-none"></i>
              </span>
              <span data-taxonomy-detail-button-text>Simpan perubahan</span>
            </span>
          </button>
          <a
            href="/taxonomy/${e}"
            data-link
            class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-700"
          >
            Batal
          </a>
        </div>
      </form>
    `;const i=r.querySelector("[data-taxonomy-detail-form]"),d=i==null?void 0:i.querySelector('input[name="name"]'),c=i==null?void 0:i.querySelector('input[name="slug"]'),f=i==null?void 0:i.querySelector('textarea[name="description"]'),h=i==null?void 0:i.querySelector("[data-taxonomy-detail-submit]"),y=h==null?void 0:h.querySelector("[data-taxonomy-detail-spinner]"),p=h==null?void 0:h.querySelector("[data-taxonomy-detail-button-text]"),w=i==null?void 0:i.querySelector("[data-taxonomy-detail-thumbnail-preview]"),b=i==null?void 0:i.querySelector("[data-taxonomy-detail-thumbnail-input]"),_=i==null?void 0:i.querySelector("[data-taxonomy-detail-thumbnail-button]"),S=i==null?void 0:i.querySelector("[data-taxonomy-detail-parent]"),A=tl();c==null||c.setAttribute("data-manually-edited","true"),d==null||d.addEventListener("input",()=>{(c==null?void 0:c.getAttribute("data-manually-edited"))!=="true"&&c&&(c.value=Gg(d.value))}),c==null||c.addEventListener("input",()=>{c.setAttribute("data-manually-edited","true")}),_==null||_.addEventListener("click",()=>{const I=(b==null?void 0:b.value)??"";A.open({type:"image",url:I,onSelect:j=>{b&&(b.value=j.url),k(j.url)}})}),k(n.thumbnail??""),i==null||i.addEventListener("submit",async I=>{var W,F,q;if(I.preventDefault(),!h)return;const j={name:((W=d==null?void 0:d.value)==null?void 0:W.trim())??"",slug:((F=c==null?void 0:c.value)==null?void 0:F.trim())??"",description:((q=f==null?void 0:f.value)==null?void 0:q.trim())??"",parent:S&&Number(S.value)||0,thumbnail:(b==null?void 0:b.value)??""};if(!j.name){ge({title:"Form",message:"Nama taxonomy wajib diisi.",type:"warning"});return}L(!0);try{await Cf(e,n.id,j),ge({title:"Taxonomy",message:"Taxonomy berhasil diperbarui.",type:"success"}),c==null||c.setAttribute("data-manually-edited","true")}catch(J){ge({title:"Taxonomy",message:J.message??"Gagal menyimpan perubahan.",type:"error"})}finally{L(!1)}})}catch(n){r.innerHTML=dr(n.message??"Detail taxonomy tidak dapat dimuat.")}}}function Bg(e=[],t=0,a=0){const r=Array.isArray(e)?e:[],n=a?Ug(r,a):new Set,s=Hg(r.filter(i=>{const d=Number(i.id??i.taxonomy_id??0);return d!==a&&!n.has(d)})),l=[`<option value="0"${t===0?" selected":""}>Tidak ada parent</option>`];return l.push(Mf(s,t)),l.join("")}function Mf(e=[],t=0,a=0){return e.map(r=>{var d;const n=Number(r.id??r.taxonomy_id??0),s=n===Number(t),l="&nbsp;".repeat(a*2),i=(d=r.children)!=null&&d.length?Mf(r.children,t,a+1):"";return`<option value="${n}"${s?" selected":""}>${l}${js(r.name??"")}</option>${i}`}).join("")}function Ug(e=[],t=0){const a=new Map;e.forEach(s=>{const l=Number(s.id??s.taxonomy_id??0),i=Number(s.parent??0);a.has(i)||a.set(i,[]),a.get(i).push(l)});const r=new Set,n=a.get(t)??[];for(;n.length;){const s=n.pop();r.has(s)||(r.add(s),(a.get(s)??[]).forEach(l=>n.push(l)))}return r}function Hg(e=[]){const t=new Map,a=[];return e.forEach(r=>{const n=Number(r.id??r.taxonomy_id??0);if(!n)return;const s=Number(r.parent??0),l={...r,id:n,parent:s,children:[]};t.set(n,l)}),t.forEach(r=>{r.parent&&t.has(r.parent)?t.get(r.parent).children.push(r):a.push(r)}),a}function js(e=""){return e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Kg(e){return e.toString().replace(/[-_]+/g," ").replace(/\b\w/g,t=>t.toUpperCase()).trim()}function Gg(e=""){return e.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function Wl({params:e}){const t=(e==null?void 0:e.taxonomy)??"informasi",a=_i(t);return{html:`
      <section class="space-y-6" data-taxonomy-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Taxonomy</p>
              <h1 class="text-2xl font-semibold text-slate-900">${a}</h1>
              <p class="text-sm text-slate-500"></p>
            </div>
            <a
              href="/taxonomy/${t}"
              data-link
              class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-600"
            >
              <i class="ri-refresh-line"></i>
              Segarkan
            </a>
          </div>
        </header>
        <div class="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
          <div class="space-y-4 rounded-3xl bg-white p-6 shadow-sm">
            <div class="flex items-center justify-between gap-2">
              <div>
                <p class="text-sm font-semibold text-slate-800" data-taxonomy-form-title>Tambah ${a}</p>
                <p class="text-xs text-slate-500"></p>
              </div>
            </div>
            <form class="space-y-4" data-taxonomy-form>
              <label class="space-y-2 text-sm text-slate-700">
                <span>Nama taxonomy</span>
                <input
                  type="text"
                  data-taxonomy-name
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Contoh: Informasi Publik"
                  autocomplete="off"
                  required
                />
              </label>
              <label class="space-y-2 text-sm text-slate-700">
                <span>Slug</span>
                <input
                  type="text"
                  data-taxonomy-slug
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="informasi"
                  autocomplete="off"
                />
              </label>
              <label class="space-y-2 text-sm text-slate-700">
                <span>Deskripsi singkat</span>
                <textarea
                  rows="3"
                  data-taxonomy-description
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                  placeholder="Jelaskan konteks taxonomy ini."
                ></textarea>
              </label>
              <label class="space-y-2 text-sm text-slate-700">
                <span>Thumbnail</span>
                <div
                  class="h-32 w-full overflow-hidden rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-center text-xs text-slate-400"
                  data-taxonomy-thumbnail-preview
                >
                  <div class="flex h-full flex-col items-center justify-center gap-1">
                    <i class="ri-image-line text-lg"></i>
                    <p>Belum ada thumbnail</p>
                  </div>
                </div>
                <input type="hidden" data-taxonomy-thumbnail-input />
                <button
                  type="button"
                  data-taxonomy-thumbnail-button
                  class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-600"
              >
                Pilih thumbnail
              </button>
            </label>
              <label class="space-y-2 text-sm text-slate-700">
                <span>Parent (opsional)</span>
                <select
                  data-taxonomy-parent
                  class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                >
                  <option value="0">Tidak ada parent</option>
                </select>
                <p class="text-xs text-slate-500">Pilih parent untuk membuat sub kategori.</p>
              </label>
              <div class="flex flex-wrap gap-3">
                <button
                  type="submit"
                  data-taxonomy-submit
                  class="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
                >
                  <span class="flex items-center gap-2">
                    <span data-taxonomy-submit-spinner class="hidden">
                      <i class="ri-loader-line animate-spin text-base leading-none"></i>
                    </span>
                    <span data-taxonomy-submit-button-text>Tambah ${a}</span>
                  </span>
                </button>
                <button
                  type="button"
                  data-taxonomy-reset
                  class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-700"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
          <div class="space-y-4">
            <div class="rounded-3xl bg-white p-4 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex-1 min-w-0">
                  <input
                    type="text"
                    data-taxonomy-search-input
                    class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="Cari taxonomy..."
                    autocomplete="off"
                  />
                </div>
                <button
                  type="button"
                  data-taxonomy-search-button
                  class="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
                >
                  Telusuri
                </button>
              </div>
            </div>
            <div class="space-y-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
              <div class="space-y-3" data-taxonomy-items>
                ${Rr(3,"h-24")}
              </div>
              <div class="flex items-center justify-between text-xs text-slate-500">
                <span data-taxonomy-page-info>Menampilkan halaman 1</span>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    data-taxonomy-prev
                    class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-300"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    data-taxonomy-next
                    class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-300"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,afterRender:()=>zg(t)}}function zg(e){const t=document.querySelector("[data-taxonomy-root]");if(!t)return;const a=t.querySelector("[data-taxonomy-form]"),r=t.querySelector("[data-taxonomy-name]"),n=t.querySelector("[data-taxonomy-slug]"),s=t.querySelector("[data-taxonomy-description]"),l=t.querySelector("[data-taxonomy-submit]"),i=l==null?void 0:l.querySelector("[data-taxonomy-submit-spinner]"),d=l==null?void 0:l.querySelector("[data-taxonomy-submit-button-text]"),c=t.querySelector("[data-taxonomy-reset]"),f=t.querySelector("[data-taxonomy-form-title]"),h=t.querySelector("[data-taxonomy-items]"),y=t.querySelector("[data-taxonomy-search-input]"),p=t.querySelector("[data-taxonomy-search-button]"),w=t.querySelector("[data-taxonomy-prev]"),b=t.querySelector("[data-taxonomy-next]"),_=t.querySelector("[data-taxonomy-page-info]"),S=tl(),A=t.querySelector("[data-taxonomy-thumbnail-preview]"),L=t.querySelector("[data-taxonomy-thumbnail-input]"),k=t.querySelector("[data-taxonomy-thumbnail-button]"),I=t.querySelector("[data-taxonomy-parent]"),j={taxonomy:e,page:1,perPage:6,search:"",totalPages:1,editing:null,items:[],allItems:[],loading:!1};r==null||r.addEventListener("input",()=>{n.dataset.manuallyEdited!=="true"&&(n.value=Yg(r.value))}),n==null||n.addEventListener("input",()=>{n.dataset.manuallyEdited="true"}),k==null||k.addEventListener("click",()=>{const X=(L==null?void 0:L.value)??"";S.open({type:"image",url:X,onSelect:ce=>{L&&(L.value=ce.url),se(ce.url)}})}),a==null||a.addEventListener("submit",async X=>{X.preventDefault(),await J()}),c==null||c.addEventListener("click",P),p==null||p.addEventListener("click",()=>{var X;j.search=((X=y==null?void 0:y.value)==null?void 0:X.trim())??"",j.page=1,M()}),y==null||y.addEventListener("keydown",X=>{X.key==="Enter"&&(X.preventDefault(),p==null||p.click())}),w==null||w.addEventListener("click",()=>{j.page<=1||(j.page-=1,M())}),b==null||b.addEventListener("click",()=>{j.page>=j.totalPages||(j.page+=1,M())}),t.addEventListener("click",async X=>{const ce=X.target.closest("[data-taxonomy-action]");if(!ce)return;X.preventDefault();const me=ce.dataset.taxonomyAction,re=ce.dataset.taxonomyId;if(re){if(me==="edit"){const v=j.items.find(O=>String(O.id)===String(re));v&&(j.editing=v,C(v));return}me==="delete"&&Oe({title:"Konfirmasi hapus",message:"Yakin ingin menghapus taxonomy ini?",confirmLabel:"Hapus",cancelLabel:"Batal",onConfirm:async()=>{try{await fg(e,re),ge({title:"Taxonomy",message:"Item berhasil dihapus.",type:"success"}),j.page=1,P(),await M()}catch(v){ge({title:"Taxonomy",message:v.message??"Gagal menghapus item.",type:"error"})}}})}}),P(),M(),F();function W(X){l&&(X?(l.setAttribute("disabled","disabled"),l.setAttribute("aria-busy","true"),i==null||i.classList.remove("hidden"),d==null||d.classList.add("opacity-70")):(l.removeAttribute("disabled"),l.removeAttribute("aria-busy"),i==null||i.classList.add("hidden"),d==null||d.classList.remove("opacity-70")))}async function F(){var X;try{const ce=await Ni(e,{page:1,per_page:200});j.allItems=ce.items??[],q(I&&Number(I.value)||0,((X=j.editing)==null?void 0:X.id)??null)}catch(ce){console.warn("[taxonomy_list] gagal memuat parent taxonomy",ce)}}function q(X=0,ce=null){if(!I)return;const me=j.allItems.length?j.allItems:j.items,re=Wg(me,X,ce);I.innerHTML=re,I.value=String(X??0)}async function J(){var v,O,V;const X=((v=r==null?void 0:r.value)==null?void 0:v.trim())??"",ce=((O=n==null?void 0:n.value)==null?void 0:O.trim())??"",me=((V=s==null?void 0:s.value)==null?void 0:V.trim())??"";if(!X){ge({title:"Form",message:"Nama taxonomy wajib diisi.",type:"warning"});return}const re={name:X,slug:ce,description:me,parent:I&&Number(I.value)||0,thumbnail:(L==null?void 0:L.value)??""};W(!0);try{j.editing?(await Cf(e,j.editing.id,re),ge({title:"Taxonomy",message:"Taxonomy berhasil diperbarui.",type:"success"})):(await Zd(e,re),ge({title:"Taxonomy",message:"Taxonomy berhasil ditambahkan.",type:"success"})),await F(),P(),j.page=1,await M()}catch(Y){ge({title:"Taxonomy",message:Y.message??"Gagal menyimpan taxonomy.",type:"error"})}finally{W(!1)}}function P(){j.editing=null,a==null||a.reset(),n.dataset.manuallyEdited="false",q(0),L&&(L.value=""),se(""),f.textContent=`Tambah ${_i(e)}`,d&&(d.textContent=`Tambah ${_i(e)}`)}function C(X){r.value=X.name,n.value=X.slug,n.dataset.manuallyEdited="true",s.value=X.description??"",L&&(L.value=X.thumbnail??""),se(X.thumbnail??""),q(X.parent??0,X.id),f.textContent=`Perbarui ${_i(e)}`,d&&(d.textContent=`Perbarui ${_i(e)}`)}async function M(){var X,ce;j.loading=!0,D();try{const me=await Ni(e,{page:j.page,per_page:j.perPage,search:j.search});j.items=me.items??[],j.totalPages=((X=me.meta)==null?void 0:X.total_pages)??1,j.page=((ce=me.meta)==null?void 0:ce.page)??j.page,j.loading=!1,D(),Q()}catch(me){j.loading=!1,h.innerHTML=dr(me.message??"Gagal memuat taxonomy.")}finally{j.loading=!1}}function D(){if(h){if(j.loading){h.innerHTML=Rr(3,"h-24");return}if(!j.items.length){const X=j.search?`Tidak ada taxonomy yang cocok dengan "${j.search}".`:"Belum ada taxonomy yang tersedia.";h.innerHTML=dr(X);return}h.innerHTML=j.items.map(X=>`
          <article class="flex flex-col gap-3 rounded-2xl border border-slate-100 p-4 transition hover:border-primary-200">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="flex items-start gap-3">
                <div class="h-12 w-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  ${X.thumbnail?`<img src="${bu(X.thumbnail)}" alt="Thumbnail ${bu(X.name??"")}" class="h-full w-full object-cover" loading="lazy" />`:'<div class="flex h-full flex-col items-center justify-center text-[10px] text-slate-400"><i class="ri-image-line text-base"></i><span>Belum ada</span></div>'}
                </div>
                <div>
                  <p class="text-base font-semibold text-slate-900 line-clamp-2">${es(X.name??"")}</p>
                  <p class="text-xs text-slate-500">/${e}/${es(X.slug??"")}</p>
                  <p class="text-xs text-slate-500">Parent: ${es(le(X.parent))}</p>
                </div>
              </div>
            </div>

            <p class="text-sm text-slate-600">${es(X.description??"Tidak ada deskripsi.")}</p>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                data-taxonomy-action="edit"
                data-taxonomy-id="${X.id}"
                class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-600"
              >
                Edit
              </button>
              <button
                type="button"
                data-taxonomy-action="delete"
                data-taxonomy-id="${X.id}"
                class="rounded-2xl border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300"
              >
                Hapus
              </button>
              <a
                href="/taxonomy/${e}/${X.id}"
                data-link
                class="rounded-2xl border border-primary-100 px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300"
                aria-label="Edit taxonomy ${X.name}"
              >
                Edit
              </a>
            </div>
          </article>
        `).join("")}}function Q(){_&&(_.textContent=`Halaman ${j.page} dari ${j.totalPages}`),w&&(w.disabled=j.page<=1),b&&(b.disabled=j.page>=j.totalPages)}function le(X){const ce=Number(X);if(!ce)return"Tidak ada";const re=(j.allItems.length?j.allItems:j.items).find(v=>Number(v.id??v.taxonomy_id??0)===ce);return re?re.name:`ID ${ce}`}function se(X){if(A){if(!X){A.innerHTML=`
        <div class="flex h-full flex-col items-center justify-center gap-1">
          <i class="ri-image-line text-lg"></i>
          <p>Belum ada thumbnail</p>
        </div>
      `;return}A.innerHTML=`<img src="${es(X)}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />`}}}function Wg(e=[],t=0,a=null){const r=Array.isArray(e)?e:[],n=a?Vg(r,a):new Set,s=Jg(r.filter(i=>{const d=Number(i.id??i.taxonomy_id??0);return d!==a&&!n.has(d)})),l=[`<option value="0"${Number(t)===0?" selected":""}>Tidak ada parent</option>`];return l.push(If(s,t)),l.join("")}function If(e=[],t=0,a=0){return e.map(r=>{var d;const n=Number(r.id??r.taxonomy_id??0),s=n===Number(t),l="&nbsp;".repeat(a*2),i=(d=r.children)!=null&&d.length?If(r.children,t,a+1):"";return`<option value="${n}"${s?" selected":""}>${l}${es(r.name??"")}</option>${i}`}).join("")}function Vg(e=[],t=0){const a=new Map;e.forEach(s=>{const l=Number(s.id??s.taxonomy_id??0),i=Number(s.parent??0);a.has(i)||a.set(i,[]),a.get(i).push(l)});const r=new Set,n=a.get(t)??[];for(;n.length;){const s=n.pop();r.has(s)||(r.add(s),(a.get(s)??[]).forEach(l=>n.push(l)))}return r}function Jg(e=[]){const t=new Map,a=[];return e.forEach(r=>{const n=Number(r.id??r.taxonomy_id??0);if(!n)return;const s=Number(r.parent??0),l={...r,id:n,parent:s,children:[]};t.set(n,l)}),t.forEach(r=>{r.parent&&t.has(r.parent)?t.get(r.parent).children.push(r):a.push(r)}),a}function _i(e){const t=(e==null?void 0:e.toString())??"",a=Gh(`/taxonomy/${t}`);return a||t.replace(/[-_]+/g," ").replace(/\b\w/g,r=>r.toUpperCase()).trim()}function Yg(e=""){return e.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function es(e=""){return e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function bu(e=""){return es(e)}function un(e=600){return new Promise(t=>setTimeout(t,e))}async function Xg(e,t={}){return console.log(`[rest/kga] ${e}`,t),await un(700),{success:!0,action:e,timestamp:new Date().toISOString()}}async function Df(e,t="GET",a=null){const r=`/user/${e}`,n={method:t};a&&(t==="POST"||t==="PUT")&&(n.body=JSON.stringify(a));try{console.log(`[rest/kga] API call to ${t} ${r}`,{payload:a}),await un(700);const{response:s,payload:l}=await Te(r,n);if(!s.ok)throw new Error((l==null?void 0:l.message)??`HTTP error! status: ${s.status}`);if((l==null?void 0:l.status)!=="success")throw new Error((l==null?void 0:l.message)||"Gagal memproses permintaan user");return console.log("[rest/kga] API response:",l),l}catch(s){return s instanceof SyntaxError&&s.message.includes("JSON")?(console.error(`[rest/kga] Invalid JSON response from ${t} ${r}`,s),{status:"error",message:"Server returned invalid JSON response"}):(console.error(`[rest/kga] Network or other error calling ${t} ${r}`,s),(s.isAuthError||s.message&&s.message.includes("Akses tidak sah"))&&(fe.logout(),window.location.hash="/login"),{status:"error",message:s.message||"Network error occurred"})}}function Zg(e){return Xg("user-action",e)}async function Qg(e,t){const a=`/user/${e}/${t}/activate`,r={type:e,id:t};try{console.log(`[rest/kga] Activating user ${t} of type ${e}`),await un(700);const{response:n,payload:s}=await Te(a,{method:"POST",body:JSON.stringify(r)});if(!n.ok)throw new Error((s==null?void 0:s.message)??`HTTP error! status: ${n.status}`);if((s==null?void 0:s.status)!=="success")throw new Error((s==null?void 0:s.message)||"Gagal memproses permintaan aktivasi");return console.log("[rest/kga] User activation successful:",s),s}catch(n){return n instanceof SyntaxError&&n.message.includes("JSON")?(console.error("[rest/kga] Invalid JSON response from activation request",n),{status:"error",message:"Server returned invalid JSON response"}):(console.error("[rest/kga] Network or other error calling activation endpoint",n),(n.isAuthError||n.message&&n.message.includes("Akses tidak sah"))&&(fe.logout(),window.location.hash="/login"),{status:"error",message:n.message||"Network error occurred"})}}async function eb(e,t){const a=`/user/${e}/${t}/suspend`,r={type:e,id:t};try{console.log(`[rest/kga] Suspending user ${t} of type ${e}`),await un(700);const{response:n,payload:s}=await Te(a,{method:"POST",body:JSON.stringify(r)});if(!n.ok)throw new Error((s==null?void 0:s.message)??`HTTP error! status: ${n.status}`);if((s==null?void 0:s.status)!=="success")throw new Error((s==null?void 0:s.message)||"Gagal memproses permintaan suspensi");return console.log("[rest/kga] User suspension successful:",s),s}catch(n){return n instanceof SyntaxError&&n.message.includes("JSON")?(console.error("[rest/kga] Invalid JSON response from suspension request",n),{status:"error",message:"Server returned invalid JSON response"}):(console.error("[rest/kga] Network or other error calling suspension endpoint",n),(n.isAuthError||n.message&&n.message.includes("Akses tidak sah"))&&(fe.logout(),window.location.hash="/login"),{status:"error",message:n.message||"Network error occurred"})}}function tb(e,t={}){const a=new URLSearchParams;Object.keys(t).forEach(s=>{let l=t[s];s==="status"&&(l==="suspend"?l=2:l==="aktif"?l=1:l==="menunggu"&&(l=0)),l!=null&&a.append(s,l)});const r=a.toString(),n=e?`${e}${r?"?"+r:""}`:`?${r}`;return Df(n,"GET")}function ab(e,t){return Df(`${e}/${t}`,"GET")}const xu={admin_kga:"Admin KGA",super_admin:"Super Admin",admin_kwarda:"Admin Kwarda",anggota:"Anggota",umum:"Umum",mitra:"Mitra Produksi"},_o=e=>e!=null&&e!==""?String(e):"-",Ao=(e="")=>{if(!e)return"-";const t=e.split(",").map(a=>a.trim()).filter(Boolean);return t.length?t.length<=3?t.join(", "):t.slice(-3).join(", "):"-"},al={anggota:{title:"Manajemen Anggota",description:"",columns:["Nama","Wilayah","Status"],renderRow:e=>{const t=e.meta??{},a=e.kwarda_name||t.nama_kwarda||"Belum ditentukan",r=La(e.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${a}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Sa(e.status??0,r)}</td>
      `},renderMobile:e=>{const t=e.meta??{},a=e.kwarda_name||t.nama_kwarda||"Belum ditentukan",r=La(e.status??0);return`
        <div>
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Wilayah:</span> ${a}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Tingkat:</span> ${_o(t.tingkat_keanggotaan)}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">NIP:</span> ${_o(t.nip_pramuka)}
        </div>
        <div>${Sa(e.status??0,r)}</div>
      `}},umum:{title:"Manajemen Akun Umum",description:"",columns:["Nama","Alamat","Status"],renderRow:e=>{const t=e.meta??{},a=Ao(t.alamat_lengkap||""),r=La(e.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${a}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Sa(e.status??0,r)}</td>
      `},renderMobile:e=>{const t=e.meta??{},a=La(e.status??0);return`
        <div>
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Alamat:</span> ${Ao(t.alamat_lengkap||"")}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">NIK:</span> ${_o(t.nik)}
        </div>
        <div>${Sa(e.status??0,a)}</div>
      `}},mitra:{title:"Manajemen Akun Mitra",description:"",columns:["Nama Entitas","Lokasi","Status"],renderRow:e=>{const t=e.meta??{},a=Ao(t.alamat_perusahaan||t.alamat_gudang||""),r=La(e.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.telepon_perusahaan??e.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${a}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Sa(e.status??0,r)}</td>
      `},renderMobile:e=>{const t=e.meta??{},a=La(e.status??0),r=Ao(t.alamat_perusahaan||t.alamat_gudang||""),n=[t.nama_pic,t.telepon_pic].filter(Boolean).join(" - ");return`
        <div>
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.telepon_perusahaan??e.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Lokasi:</span> ${r}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">PIC:</span> ${n||"-"}
        </div>
        <div>${Sa(e.status??0,a)}</div>
      `}},kwarda:{title:"Manajemen Admin Kwarda",description:"",columns:["Nama","Wilayah","Status"],renderRow:e=>{const t=e.kwarda_name||"Wilayah belum diatur",a=La(e.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${t}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Sa(e.status??0,a)}</td>
      `},renderMobile:e=>{const t=e.meta??{},a=e.kwarda_name||"Wilayah belum diatur",r=La(e.status??0);return`
        <div>
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Wilayah:</span> ${a}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">NIP:</span> ${_o(t.nip_pramuka)}
        </div>
        <div>${Sa(e.status??0,r)}</div>
      `}},admin:{title:"Manajemen Admin KGA",description:"",columns:["Nama","Peran","Status"],renderRow:e=>{const t=xu[e.role]||e.role||"Admin",a=La(e.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${t}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Sa(e.status??0,a)}</td>
      `},renderMobile:e=>{const t=La(e.status??0),a=xu[e.role]||e.role||"Admin";return`
        <div>
          <p class="font-semibold text-slate-900">${e.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Peran:</span> ${a}
        </div>
        <div>${Sa(e.status??0,t)}</div>
      `}}},Qd=al.kwarda,rb=()=>qi("anggota"),nb=()=>qi("umum"),sb=()=>qi("mitra"),ib=()=>qi("kwarda"),ob=()=>qi("admin");function qi(e){const t=al[e]||Qd;return{html:lb(),afterRender:()=>db(e,t)}}function lb(){return`
    <section class="space-y-6" data-user-section>
      <header class="rounded-2xl bg-white p-3 shadow-sm" data-user-header>
        <div class="skeleton h-6 w-40"></div>
        <div class="mt-2 space-y-3">${Rr(2)}</div>
        <div class="mt-6 grid gap-4 md:grid-cols-3"></div>
      </header>
      <div class="rounded-2xl bg-white p-3 shadow-sm">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div class="flex w-full flex-col gap-3 md:flex-row md:items-stretch">
            <div class="flex flex-1 min-w-0 items-center rounded-2xl bg-slate-50 shadow-inner overflow-hidden">
              <span class="px-3 text-slate-500"><i class="ri-search-line"></i></span>
              <input type="search" class="flex-1 min-w-0 border-0 bg-transparent p-0 text-sm focus:ring-0 py-2 px-3 text-slate-700" placeholder="Cari nama atau wilayah" data-user-search />
              <button
                type="button"
                class="rounded-r-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700 hover:border-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:border-primary-700 whitespace-nowrap"
                data-user-search-button
              >
                Cari
              </button>
            </div>
            <select class="w-full min-w-0 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm md:w-auto" data-user-status>
              <option value="semua">Semua status</option>
              <option value="aktif">Aktif</option>
              <option value="menunggu">Menunggu</option>
              <option value="suspend">Suspend / nonaktif</option>
            </select>
          </div>
        </div>
        <div class="mt-6 overflow-hidden rounded-3xl border border-slate-100" data-user-table>
          <div class="overflow-x-auto hidden sm:block">
            <table class="min-w-full divide-y divide-slate-100 text-sm">
            <thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500" data-user-head>
              <tr><th class="px-4 py-3">Memuat</th></tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white" data-user-body>
              <tr><td class="px-4 py-6">${Rr(3)}</td></tr>
            </tbody>
            </table>
          </div>
          <div data-user-mobile-list class="space-y-4 px-4 py-4 sm:hidden"></div>
        </div>
        <div data-user-pagination class="mt-4"></div>
      </div>
    </section>
  `}function db(e,t){const a=document.querySelector("[data-user-header]"),r=document.querySelector("[data-user-search]"),n=document.querySelector("[data-user-search-button]"),s=document.querySelector("[data-user-status]"),l=document.querySelector("[data-user-head]"),i=document.querySelector("[data-user-body]"),d=document.querySelector("[data-user-mobile-list]"),c=document.querySelector("[data-user-pagination]");let f=1;const h=10;async function y(w=1){var L,k;const b=((L=r==null?void 0:r.value)==null?void 0:L.trim())??"",_=(s==null?void 0:s.value)??"",S={page:w,per_page:h};b&&(S.search=b),_&&_!=="semua"&&(S.status=_);const A=(((k=t.columns)==null?void 0:k.length)??3)+1;if(i&&(i.innerHTML=`<tr><td class="px-4 py-6 text-center" colspan="${A}">${Rr(3)}</td></tr>`),d){const I=`
        <div class="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4">
          ${Rr(3,"h-3 rounded-xl")}
        </div>
      `;d.innerHTML=`${I}${I}`}a&&(a.innerHTML=cb({title:t.title,description:t.description}));try{const I=await tb(e,S);if(I.status==="success"&&I.data){const{items:j=[],pagination:W={page:w,per_page:h,total:j.length}}=I.data;f=W.page??w,l&&(l.innerHTML=ub(t.columns)),i&&(i.innerHTML=pb(e,j)),c&&(c.innerHTML=mb(W,f)),d&&(d.innerHTML=fb(e,j)),p()}else i&&(i.innerHTML=`<tr><td class="px-4 py-6" colspan="${A}">${dr("Tidak ada data akun.")}</td></tr>`,d&&(d.innerHTML=`
            <div class="px-4 py-4">
              ${dr("Tidak ada data akun.")}
            </div>
          `))}catch(I){i&&(i.innerHTML=`<tr><td class="px-4 py-6" colspan="${A}">${dr("Terjadi kesalahan saat memuat data.")}</td></tr>`),d&&(d.innerHTML=`
          <div class="px-4 py-4">
            ${dr("Terjadi kesalahan saat memuat data.")}
          </div>
        `),ge({title:"Gagal memuat",message:I.message||"Tidak dapat mengambil data.",type:"error"})}}function p(){document.querySelectorAll("[data-user-action]").forEach(w=>{w.addEventListener("click",async b=>{b.preventDefault();const _=w.dataset.userAction,S=w.dataset.userId;if(!_||!S)return;w.disabled=!0,w.classList.add("opacity-50");let A;try{switch(_){case"activate":case"approve":{A=await Qg(e==="kwarda"?"kwarda":e,S);break}case"suspend":{A=await eb(e==="kwarda"?"kwarda":e,S);break}case"approve":case"reset":case"change-role":default:A=await Zg({type:e,action:_,targetId:S});break}if((A==null?void 0:A.status)==="success")ge({title:"Aksi tersimpan",message:"Perubahan status akun berhasil disimpan."}),await y(f);else throw new Error((A==null?void 0:A.message)||"Terjadi kesalahan saat memproses aksi.")}catch(L){ge({title:"Gagal",message:L.message||"Tidak dapat memproses aksi.",type:"error"})}finally{w.disabled=!1,w.classList.remove("opacity-50")}})})}n==null||n.addEventListener("click",()=>y(1)),s==null||s.addEventListener("change",()=>y(1)),document.addEventListener("pagination:change",w=>{var S,A;const b=((S=w.detail)==null?void 0:S.page)??f;f=b;const _=(((A=t.columns)==null?void 0:A.length)??3)+1;i&&(i.innerHTML=`<tr><td class="px-4 py-6 text-center" colspan="${_}">${Rr(3)}</td></tr>`),y(b)}),y(f)}function cb(e={}){return`
    <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">${e.title??"Manajemen Akun"}</p>
    <h1 class="mt-1 text-2xl font-semibold text-slate-900">${e.description??""}</h1>
  `}function ub(e=[]){return e.length?`
    <tr>
      ${e.map(t=>`<th class="hidden sm:table-cell px-4 py-3 font-semibold">${t}</th>`).join("")}
      <th class="px-4 py-3 text-center font-semibold">Aksi</th>
    </tr>
  `:'<tr><th class="px-4 py-3">Tidak ada kolom</th></tr>'}function pb(e,t=[]){var r;const a=al[e]||Qd;return t.length?t.map(n=>`
      <tr class="text-sm text-slate-600 sm:table-row">
        ${a.renderRow(n)}
        <td class="px-4 py-4 text-right">
          ${Rf(e,n)}
        </td>
      </tr>
    `).join(""):`<tr><td class="px-4 py-6" colspan="${(((r=a.columns)==null?void 0:r.length)??3)+1}">${dr("Belum ada data akun.")}</td></tr>`}function fb(e,t=[]){const a=al[e]||Qd;return t.length?t.map(r=>`
      <article class="rounded-2xl border border-slate-100 bg-white px-4 py-4 shadow-sm">
        <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Aksi</div>
        <div class="mt-3 space-y-3 text-sm text-slate-600">
          ${a.renderMobile(r)}
        </div>
        <div class="mt-4">
          ${Rf(e,r)}
        </div>
      </article>
    `).join(""):dr("Belum ada data akun.")}function Rf(e,t){const a=[],r=`<a href="/dashboard/user/${e}/${t.id}" data-link class="inline-flex items-center gap-1 rounded-full border border-primary-500 bg-primary-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-700"><i class="ri-eye-line text-base"></i><span>Lihat</span></a>`;return a.push(r),e==="mitra"?(a.push(Ps({label:"Verifikasi",action:"approve",id:t.id,tone:"success",icon:"ri-check-line"})),a.push(Ps({label:"Suspend",action:"suspend",id:t.id,tone:"danger",icon:"ri-shield-user-line"}))):e==="kwarda"||e==="anggota"||e==="umum"?(a.push(Ps({label:"Aktivasi",action:"activate",id:t.id,tone:"success",icon:"ri-checkbox-circle-line"})),a.push(Ps({label:"Suspend",action:"suspend",id:t.id,tone:"danger",icon:"ri-shield-user-line"}))):e==="admin"&&(a.push(Ps({label:"Aktivasi",action:"activate",id:t.id,tone:"success",icon:"ri-checkbox-circle-line"})),a.push(Ps({label:"Suspend",action:"suspend",id:t.id,tone:"danger",icon:"ri-shield-user-line"}))),`<div class="flex flex-wrap justify-start gap-2 sm:justify-end">${a.join("")}</div>`}function Ps({label:e,action:t,id:a,tone:r="primary",icon:n}){let s="bg-blue-600 text-white hover:bg-blue-700";switch(r){case"danger":s="bg-red-600 text-white hover:bg-red-700";break;case"success":s="bg-emerald-600 text-white hover:bg-emerald-700";break;case"warning":s="bg-amber-600 text-white hover:bg-amber-700";break}return`
    <button
      type="button"
      class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition ${s}"
      data-user-action="${t}"
      data-user-id="${a}"
    >
      ${n?`<i class="${n} text-base"></i>`:""}
      ${e}
    </button>
  `}function mb(e,t){const a=e.total||0,r=e.per_page||1,n=Math.max(1,Math.ceil(a/r));if(n<=1)return"";const s=t>1,l=t<n;let i="";for(let f=1;f<=n;f+=1)f===1||f===n||f>=t-2&&f<=t+2?i+=`
        <button
          type="button"
          class="relative inline-flex items-center px-4 py-2 text-xs font-semibold ${f===t?"z-10 bg-primary-600 text-white":"text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"} pagination-btn"
          onclick="handlePaginationClick(${f}, this)"
          data-page="${f}"
        >
          <span class="btn-text">${f}</span>
        </button>
      `:(f===t-3||f===t+3)&&(i+=`
        <span class="relative inline-flex items-center px-4 py-2 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-300">...</span>
      `);const d=a?Math.min(((e.page||t)-1)*r+1,a):0,c=a?Math.min((e.page||t)*r,a):0;return`
    <div class="border-t border-slate-100 px-4 py-3 sm:px-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          Menampilkan <span class="font-semibold text-slate-700">${d}</span>
          hingga <span class="font-semibold text-slate-700">${c}</span>
          dari <span class="font-semibold text-slate-700">${a}</span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="rounded-full border border-slate-300 bg-white p-2 text-slate-600 hover:bg-slate-50 flex-shrink-0 pagination-btn ${s?"":"opacity-50 cursor-not-allowed"}"
            onclick="handlePaginationClick(${t-1}, this)"
            ${s?"":"disabled"}
            data-page="${t-1}"
          >
            <i class="ri-arrow-left-s-line"></i>
          </button>
          <div class="flex flex-wrap items-center gap-1">
            ${i}
          </div>
          <button
            type="button"
            class="rounded-full border border-slate-300 bg-white p-2 text-slate-600 hover:bg-slate-50 flex-shrink-0 pagination-btn ${l?"":"opacity-50 cursor-not-allowed"}"
            onclick="handlePaginationClick(${t+1}, this)"
            ${l?"":"disabled"}
            data-page="${t+1}"
          >
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    </div>
  `}typeof window.handlePaginationClick!="function"&&(window.handlePaginationClick=function(t,a){if(!a||a.disabled||document.querySelectorAll(".pagination-btn.loading").length)return;a.classList.add("loading"),a.disabled=!0;const n=a.querySelector(".btn-text");n&&n.classList.add("hidden"),document.dispatchEvent(new CustomEvent("pagination:change",{detail:{page:t}}))});const Ff={pre_title:"Selamat datang",title:"Platform Kolaborasi Anggota Pramuka",description:"Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan."},Of={source:"options",kwarda_id:null,nama:"",kode:"",alamat:"",email:"",phone:"",bank_name:"",bank_account:"",bank_holder:""};async function hb(){const{response:e,payload:t}=await Te("/settings/home-hero",{method:"GET"});if(!e.ok)throw new Error((t==null?void 0:t.message)??"Gagal mengambil pengaturan hero.");return t.data??Ff}async function gb(e={}){const{response:t,payload:a}=await Te("/settings/home-hero",{method:"PUT",body:JSON.stringify(e)});if(!t.ok)throw new Error((a==null?void 0:a.message)??"Gagal menyimpan pengaturan hero.");return a.data??Ff}async function bb(){const{response:e,payload:t}=await Te("/settings/organization",{method:"GET"});if(!e.ok)throw new Error((t==null?void 0:t.message)??"Gagal mengambil pengaturan organisasi.");return{...Of,...t.data??{}}}async function xb(e={}){const{response:t,payload:a}=await Te("/settings/organization",{method:"PUT",body:JSON.stringify(e)});if(!t.ok)throw new Error((a==null?void 0:a.message)??"Gagal menyimpan pengaturan organisasi.");return{...Of,...a.data??{}}}function yb(){return{html:`
      <section class="space-y-6">
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Pengaturan</p>
          <h1 class="text-2xl font-semibold text-slate-900">Hero Beranda</h1>
          <p class="text-sm text-slate-500">
            Sesuaikan teks yang muncul di bagian hero halaman depan untuk menyampaikan pesan utama.
          </p>
        </header>

        <form data-home-hero-form class="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div class="grid gap-4 md:grid-cols-2">
            <label class="space-y-2 text-sm font-semibold text-slate-600">
              <span>Judul kecil (pre-title)</span>
              <input data-home-hero-pretitle type="text" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Selamat datang" />
            </label>
            <label class="space-y-2 text-sm font-semibold text-slate-600">
              <span>Judul utama</span>
              <input data-home-hero-title type="text" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-900 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Platform Kolaborasi Anggota Pramuka" />
            </label>
          </div>
          <label class="space-y-2 text-sm font-semibold text-slate-600">
            <span>Deskripsi</span>
            <textarea data-home-hero-description rows="4" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan."></textarea>
          </label>
          <div class="flex justify-end">
            <button data-home-hero-submit type="submit" class="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 disabled:cursor-not-allowed disabled:bg-primary-400">
              Simpan perubahan
            </button>
          </div>
        </form>
      </section>
    `,afterRender:()=>{const e=document.querySelector("[data-home-hero-form]");if(!e)return;const t=e.querySelector("[data-home-hero-pretitle]"),a=e.querySelector("[data-home-hero-title]"),r=e.querySelector("[data-home-hero-description]"),n=e.querySelector("[data-home-hero-submit]");async function s(){try{const l=await hb();t&&(t.value=l.pre_title??""),a&&(a.value=l.title??""),r&&(r.value=l.description??"")}catch(l){console.error("[settings/home-hero] Failed loading settings",l),ge({title:"Gagal mengambil data",message:l.message||"Tidak dapat memuat pengaturan hero.",type:"error"})}}e.addEventListener("submit",async l=>{if(l.preventDefault(),!!n){n.disabled=!0;try{const i={pre_title:(t==null?void 0:t.value)??"",title:(a==null?void 0:a.value)??"",description:(r==null?void 0:r.value)??""};await gb(i),ge({title:"Berhasil disimpan",message:"Teks hero berhasil diperbarui.",type:"success"})}catch(i){console.error("[settings/home-hero] Save failed",i),ge({title:"Gagal menyimpan",message:i.message||"Tidak dapat menyimpan pengaturan hero.",type:"error"})}finally{n.disabled=!1}}}),s()}}}function vb(){return{html:`
      <section class="space-y-6">
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Pengaturan</p>
          <h1 class="text-2xl font-semibold text-slate-900">Data Organisasi</h1>
          <p class="text-sm text-slate-500">
            Atur alamat kantor, kontak, dan rekening yang dipakai pada transaksi atau kebutuhan surat-menyurat.
          </p>
        </header>

        <form data-org-form class="space-y-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <label class="space-y-2 text-sm font-semibold text-slate-600">
            <span>Alamat kantor</span>
            <textarea data-org-alamat rows="3" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Jalan, kelurahan/kecamatan, kota, kode pos"></textarea>
          </label>

          <div class="grid gap-4 md:grid-cols-2">
            <label class="space-y-2 text-sm font-semibold text-slate-600">
              <span>Email kontak</span>
              <input data-org-email type="email" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="contoh@pramuka.or.id" />
            </label>
            <label class="space-y-2 text-sm font-semibold text-slate-600">
              <span>Nomor kontak</span>
              <input data-org-phone type="tel" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="0812 3456 7890" />
            </label>
          </div>

          <div class="space-y-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p class="text-sm font-semibold text-slate-700">Rekening utama</p>
                <p class="text-xs text-slate-500">Digunakan untuk pembayaran keluar/masuk sesuai peran Anda.</p>
              </div>
              <span data-org-scope class="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700"></span>
            </div>
            <div class="grid gap-4 md:grid-cols-3">
              <label class="space-y-2 text-sm font-semibold text-slate-600">
                <span>Nama bank</span>
                <input data-org-bank-name type="text" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Bank Mandiri" />
              </label>
              <label class="space-y-2 text-sm font-semibold text-slate-600">
                <span>Nomor rekening</span>
                <input data-org-bank-account type="text" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="1234567890" />
              </label>
              <label class="space-y-2 text-sm font-semibold text-slate-600">
                <span>Nama pemilik</span>
                <input data-org-bank-holder type="text" class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="Bendahara Kwarda" />
              </label>
            </div>
          </div>

          <div class="flex justify-end">
            <button data-org-submit type="submit" class="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 disabled:cursor-not-allowed disabled:bg-primary-400">
              <span class="flex items-center gap-2">
                <span data-org-submit-spinner class="hidden">
                  <i class="ri-loader-line animate-spin text-base leading-none"></i>
                </span>
                <span data-org-submit-text>Simpan perubahan</span>
              </span>
            </button>
          </div>
        </form>
      </section>
    `,afterRender:()=>{const e=document.querySelector("[data-org-form]");if(!e)return;const t={alamat:e.querySelector("[data-org-alamat]"),email:e.querySelector("[data-org-email]"),phone:e.querySelector("[data-org-phone]"),bank_name:e.querySelector("[data-org-bank-name]"),bank_account:e.querySelector("[data-org-bank-account]"),bank_holder:e.querySelector("[data-org-bank-holder]")},a=e.querySelector("[data-org-submit]"),r=a==null?void 0:a.querySelector("[data-org-submit-spinner]"),n=a==null?void 0:a.querySelector("[data-org-submit-text]"),s=e.querySelector("[data-org-scope]");function l(f){a&&(f?(a.setAttribute("disabled","disabled"),a.setAttribute("aria-busy","true"),r==null||r.classList.remove("hidden"),n==null||n.classList.add("opacity-70")):(a.removeAttribute("disabled"),a.removeAttribute("aria-busy"),r==null||r.classList.add("hidden"),n==null||n.classList.remove("opacity-70")))}function i(f){s&&(f==="kwarda"?(s.textContent="Data wilayah",s.classList.remove("bg-slate-200"),s.classList.add("bg-emerald-100","text-emerald-700")):(s.textContent="Data pusat",s.classList.remove("bg-emerald-100","text-emerald-700"),s.classList.add("bg-slate-200","text-slate-700")))}function d(f){f&&(t.alamat&&(t.alamat.value=f.alamat??""),t.email&&(t.email.value=f.email??""),t.phone&&(t.phone.value=f.phone??""),t.bank_name&&(t.bank_name.value=f.bank_name??""),t.bank_account&&(t.bank_account.value=f.bank_account??""),t.bank_holder&&(t.bank_holder.value=f.bank_holder??""),i(f.source))}async function c(){l(!0);try{const f=await bb();d(f)}catch(f){console.error("[settings/organization] Failed loading settings",f),ge({title:"Gagal mengambil data",message:f.message||"Tidak dapat memuat pengaturan organisasi.",type:"error"})}finally{l(!1)}}e.addEventListener("submit",async f=>{var y,p,w,b,_,S;if(f.preventDefault(),!a)return;l(!0);const h={alamat:((y=t.alamat)==null?void 0:y.value)??"",email:((p=t.email)==null?void 0:p.value)??"",phone:((w=t.phone)==null?void 0:w.value)??"",bank_name:((b=t.bank_name)==null?void 0:b.value)??"",bank_account:((_=t.bank_account)==null?void 0:_.value)??"",bank_holder:((S=t.bank_holder)==null?void 0:S.value)??""};try{const A=await xb(h);d(A),ge({title:"Berhasil disimpan",message:"Data organisasi berhasil diperbarui.",type:"success"})}catch(A){console.error("[settings/organization] Save failed",A),ge({title:"Gagal menyimpan",message:A.message||"Tidak dapat menyimpan data organisasi.",type:"error"})}finally{l(!1)}}),c()}}}function wb(){return{html:`
      <section class="space-y-6" data-kwarda-shell>
        <header class="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Manajemen Kwarda</p>
            <h1 class="text-2xl font-semibold text-slate-900">Kwarda</h1>
          </div>
          <div class="flex flex-wrap gap-2">
            <form class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" data-search-form>
              <input
                type="text"
                placeholder="Cari kwarda..."
                class="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                data-search-input
              />
              <button
                type="submit"
                class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                Cari
              </button>
            </form>
            <button
              type="button"
              class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
              data-action="new-kwarda"
            >
              Buat Kwarda Baru
            </button>
          </div>
        </header>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-table-container>
            ${yu()}
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-600" data-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const e=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member").toLowerCase();if(!["admin_kga","super_admin"].includes(e)){const A=document.querySelector("[data-kwarda-shell]");A&&(A.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}const t=document.querySelector("[data-table-container]"),a=document.querySelector("[data-pagination]"),r=document.querySelector("[data-search-form]"),n=document.querySelector("[data-search-input]"),s=document.querySelector('[data-action="new-kwarda"]'),l={items:[],filtered:[],page:1,perPage:10,search:""};async function i(){t&&(t.innerHTML=yu());try{const{response:A,payload:L}=await Te("/kwarda",{method:"GET"});if(!A.ok||(L==null?void 0:L.status)!=="success")throw new Error((L==null?void 0:L.message)??"Gagal memuat data.");const k=(L==null?void 0:L.data)??[],I=Array.isArray(k==null?void 0:k.items)?k.items:Array.isArray(k)?k:[];l.items=I,d()}catch(A){console.error("[kwarda] load failed",A),t&&(t.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat kwarda.</div>'),ge({title:"Gagal",message:(A==null?void 0:A.message)??"Tidak dapat memuat kwarda.",type:"error"})}}function d(){const A=l.search.toLowerCase();l.filtered=l.items.filter(L=>{const k=(L.nama_kwarda??"").toLowerCase(),I=(L.kode_kwarda??"").toLowerCase();return!A||k.includes(A)||I.includes(A)}),c(),f()}function c(){if(!t)return;const A=(l.page-1)*l.perPage,L=l.filtered.slice(A,A+l.perPage);if(!L.length){t.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada data.</div>';return}const k=`
          <div class="hidden md:grid grid-cols-[2fr,140px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama Kwarda</span>
            <span class="text-right">Aksi</span>
          </div>
        `,I=L.map(j=>`
              <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[2fr,140px] md:items-center">
                <div>
                  <p class="font-semibold text-slate-900">${j.nama_kwarda??"-"}</p>
                  <p class="text-xs text-slate-500">${j.kode_kwarda??""}</p>
                  <p class="text-xs text-slate-500">${j.email_kantor??""}</p>
                </div>
                <div class="flex flex-wrap gap-2 md:justify-end">
                  <button class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50" data-action="view" data-id="${j.id}">View</button>
                  <button class="rounded-full border border-primary-200 px-3 py-1 text-xs font-semibold text-primary-700 hover:bg-primary-50" data-action="edit" data-id="${j.id}">Edit</button>
                  <button class="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50" data-action="delete" data-id="${j.id}">Delete</button>
                </div>
              </div>
            `).join("");t.innerHTML=k+'<div class="space-y-3">'+I+"</div>",t.querySelectorAll('[data-action="view"]').forEach(j=>{j.addEventListener("click",()=>h(j.dataset.id,"view"))}),t.querySelectorAll('[data-action="edit"]').forEach(j=>{j.addEventListener("click",()=>h(j.dataset.id,"edit"))}),t.querySelectorAll('[data-action="delete"]').forEach(j=>{j.addEventListener("click",()=>_(j.dataset.id))})}function f(){if(!a)return;const A=l.filtered.length,L=Math.max(1,Math.ceil(A/l.perPage)),k=Math.min(l.page,L);l.page=k;const I=k>1?k-1:null,j=k<L?k+1:null;a.innerHTML=`
          <div class="flex items-center gap-2">
            <button ${I?"":"disabled"} data-page="${I??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Prev</button>
            <span>Hal ${k} / ${L} · ${A} data</span>
            <button ${j?"":"disabled"} data-page="${j??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Next</button>
          </div>
        `}async function h(A,L){try{const k=await b(A),I=y(k,L==="view");Oe({title:L==="edit"?"Edit Kwarda":"Detail Kwarda",message:`<div class="max-h-[70vh] overflow-y-auto pr-1 space-y-4 text-sm text-slate-700">${I}</div>`,confirmLabel:L==="edit"?"Simpan":"Tutup",cancelLabel:L==="edit"?"Batal":"",showIcon:!1,onConfirm:L==="edit"?async()=>p(k.id):()=>{}})}catch(k){ge({title:"Gagal",message:(k==null?void 0:k.message)??"Tidak dapat memuat kwarda.",type:"error"})}}function y(A={},L=!1){return[{key:"nama_kwarda",label:"Nama Kwarda"},{key:"kode_kwarda",label:"Kode Kwarda"},{key:"alamat_kantor",label:"Alamat Kantor"},{key:"email_kantor",label:"Email Kantor"},{key:"nomor_kontak",label:"Kontak"}].map(I=>{const j=A[I.key]??"";return L?`<div><p class="text-[11px] uppercase tracking-wide text-slate-400">${I.label}</p><p class="font-semibold text-slate-900">${j||"-"}</p></div>`:`
                  <label class="block text-xs font-semibold text-slate-600">
                    ${I.label}
                    <input
                      type="text"
                      name="${I.key}"
                      value="${j}"
                      class="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    />
                  </label>
                `}).join("")}async function p(A){const L=document.querySelector("#modal-root"),k={};["nama_kwarda","kode_kwarda","alamat_kantor","email_kantor","nomor_kontak"].forEach(j=>{var W,F;k[j]=((F=(W=L==null?void 0:L.querySelector(`[name="${j}"]`))==null?void 0:W.value)==null?void 0:F.trim())??""});const I=L==null?void 0:L.querySelector("[data-modal-confirm]");await Vl(I,async()=>{await w(A,k),await i()})}async function w(A,L){const k=A?"PUT":"POST",I=A?`/kwarda/${A}`:"/kwarda",{response:j,payload:W}=await Te(I,{method:k,body:JSON.stringify(L)});if(!j.ok||(W==null?void 0:W.status)!=="success")throw new Error((W==null?void 0:W.message)??"Gagal menyimpan data.");ge({title:"Berhasil",message:"Data kwarda disimpan.",type:"success"})}async function b(A){const{response:L,payload:k}=await Te(`/kwarda/${A}`,{method:"GET"});if(!L.ok||(k==null?void 0:k.status)!=="success")throw new Error((k==null?void 0:k.message)??"Data kwarda tidak ditemukan.");return(k==null?void 0:k.data)??{}}function _(A){Oe({title:"Hapus Kwarda",message:'<p class="text-sm text-slate-600">Data akan dinonaktifkan.</p>',confirmLabel:"Hapus",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const L=document.querySelector("#modal-root"),k=L==null?void 0:L.querySelector("[data-modal-confirm]");await Vl(k,async()=>{await S(A),await i()})}})}async function S(A){const{response:L,payload:k}=await Te(`/kwarda/${A}`,{method:"DELETE"});if(!L.ok||(k==null?void 0:k.status)!=="success")throw new Error((k==null?void 0:k.message)??"Gagal menghapus kwarda.");ge({title:"Berhasil",message:"Data kwarda dinonaktifkan.",type:"success"})}a==null||a.addEventListener("click",A=>{const L=A.target.closest("[data-page]");if(!L||!L.dataset.page)return;const k=Number(L.dataset.page);Number.isFinite(k)&&k>0&&k!==l.page&&(l.page=k,c(),f())}),r==null||r.addEventListener("submit",A=>{A.preventDefault(),l.search=(n==null?void 0:n.value.trim())??"",l.page=1,d()}),s==null||s.addEventListener("click",()=>{Oe({title:"Buat Kwarda Baru",message:`<div class="max-h-[70vh] overflow-y-auto pr-1 space-y-4 text-sm text-slate-700">${y({},!1)}</div>`,confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const A=document.querySelector("#modal-root"),L={};["nama_kwarda","kode_kwarda","alamat_kantor","email_kantor","nomor_kontak"].forEach(I=>{var j,W;L[I]=((W=(j=A==null?void 0:A.querySelector(`[name="${I}"]`))==null?void 0:j.value)==null?void 0:W.trim())??""});const k=A==null?void 0:A.querySelector("[data-modal-confirm]");await Vl(k,async()=>{await w(null,L),await i()})}})}),await i()}}}function yu(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}async function Vl(e,t){if(!e){await t();return}const a=e.innerHTML;e.setAttribute("disabled","disabled"),e.innerHTML='<span class="loader mr-2 h-4 w-4"></span>Memproses...';try{await t()}finally{e.innerHTML=a,e.removeAttribute("disabled")}}const Bf={admin_kga:"Admin KGA",super_admin:"Super Admin",admin_kwarda:"Admin Kwarda",anggota:"Anggota",umum:"Umum",mitra:"Mitra Produksi"},kb=["anggota","umum","mitra","kwarda","admin"],Sb=new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short"}),gt=e=>e!=null&&e!==""?String(e):"-";function Lb({params:e}){const t=e==null?void 0:e.id,a=e==null?void 0:e.type;return{html:`
      <section class="space-y-6" data-user-detail>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="skeleton h-6 w-48"></div>
          <div class="mt-2 flex items-center gap-3">
            ${Rr(2)}
          </div>
        </header>
      </section>
    `,afterRender:()=>_b(a,t)}}async function _b(e,t){const a=document.querySelector("[data-user-detail]");if(a){if(!t||!e||!kb.includes(e)){a.innerHTML=dr("Tipe atau ID pengguna tidak valid.");return}try{const r=await ab(e,t);if((r==null?void 0:r.status)!=="success"||!r.data)throw new Error("Detail pengguna tidak ditemukan.");a.innerHTML=Ab(e,r.data),qb(a)}catch(r){a.innerHTML=dr(r.message||"Detail pengguna tidak dapat ditemukan.")}}}function Ab(e,t){const a=t.meta??{};return`
    <section class="space-y-6" data-user-detail>
      <header class="rounded-3xl bg-white p-6 shadow-sm">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">${Bf[t.role]||t.role||"Pengguna"}</p>
            <h1 class="mt-1 text-2xl font-semibold text-slate-900">${t.name??"-"}</h1>
            <p class="text-sm text-slate-500">${t.email??"-"}</p>
            <div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
              ${Sa(t.status??0,La(t.status??0))}
              <span class="rounded-full border border-slate-200 px-3 py-1 text-slate-500">Terdaftar: ${Oa(t.registered_at)}</span>
              ${t.last_login?`<span class="rounded-full border border-slate-200 px-3 py-1 text-slate-500">Login terakhir: ${Oa(t.last_login)}</span>`:""}
              <span class="rounded-full border border-slate-200 px-3 py-1 text-slate-500">Email ${t.verified_email?"terverifikasi":"belum terverifikasi"}</span>
            </div>
          </div>
          <a href="/users/${e}" data-link class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Kembali</a>
        </div>
      </header>
      <div class="grid gap-6 lg:grid-cols-3">
        ${Pb(e,t,a)}
      </div>
    </section>
  `}function Pb(e,t,a){switch(e){case"anggota":return`${Nb(t,a)}${vu(a)}`;case"umum":return $b(t,a);case"mitra":return`${Tb(t,a)}${vu(a)}`;case"kwarda":return Eb(t,a);case"admin":return jb(t,a);default:return Cb(t)}}function Nb(e,t){return`
    ${_a("Informasi Identitas",[Fe("NIP Pramuka",gt(t.nip_pramuka)),Fe("Tingkat Keanggotaan",gt(t.tingkat_keanggotaan)),Fe("Tanggal Lahir",gt(t.tanggal_lahir)),Fe("NIK",gt(t.nik))])}
    ${_a("Wilayah & Kontak",[Fe("Kwarda",gt(e.kwarda_name)),Fe("ID Kwarda",gt(t.kwarda_id)),Fe("Alamat Lengkap",gt(t.alamat_lengkap)),Fe("Email Login",gt(e.email))])}
    ${_a("Riwayat & Status",[Fe("Terdaftar sejak",Oa(e.registered_at)),Fe("Login terakhir",e.last_login?Oa(e.last_login):"-"),Fe("Status Akun",Sa(e.status??0,La(e.status??0)))])}
  `}function $b(e,t){return`
    ${_a("Informasi Dasar",[Fe("Nama Lengkap",gt(e.name)),Fe("Tanggal Lahir",gt(t.tanggal_lahir)),Fe("NIK",gt(t.nik))])}
    ${_a("Kontak & Alamat",[Fe("Email Login",gt(e.email)),Fe("Alamat Lengkap",gt(t.alamat_lengkap)),Fe("Email terverifikasi",e.verified_email?"Ya":"Belum")])}
    ${_a("Status Akun",[Fe("Terdaftar sejak",Oa(e.registered_at)),Fe("Login terakhir",e.last_login?Oa(e.last_login):"-"),Fe("Status Akun",Sa(e.status??0,La(e.status??0)))])}
  `}function Tb(e,t){return`
    ${_a("Data Perusahaan",[Fe("Nama Entitas",gt(e.name)),Fe("Alamat Perusahaan",gt(t.alamat_perusahaan)),Fe("Alamat Gudang",gt(t.alamat_gudang)),Fe("Email Perusahaan",gt(t.email_perusahaan)),Fe("Telepon",gt(t.telepon_perusahaan))])}
    ${_a("Kontak PIC",[Fe("Nama PIC",gt(t.nama_pic)),Fe("No. KTP PIC",gt(t.no_ktp)),Fe("Alamat PIC",gt(t.alamat_pic)),Fe("Telepon PIC",gt(t.telepon_pic))])}
    ${_a("Status & Dokumen",[Fe("Terdaftar sejak",Oa(e.registered_at)),Fe("Login terakhir",e.last_login?Oa(e.last_login):"-"),Fe("Status Akun",Sa(e.status??0,La(e.status??0)))])}
  `}function Eb(e,t){return`
    ${_a("Profil Admin Kwarda",[Fe("Nama",gt(e.name)),Fe("Kwarda",gt(e.kwarda_name)),Fe("NIP Pramuka",gt(t.nip_pramuka)),Fe("Tanggal Lahir",gt(t.tanggal_lahir)),Fe("Alamat",gt(t.alamat_lengkap))])}
    ${_a("Kontak & Validasi",[Fe("Email",gt(e.email)),Fe("Email terverifikasi",e.verified_email?"Ya":"Belum"),Fe("Status Akun",Sa(e.status??0,La(e.status??0)))])}
    ${_a("Riwayat",[Fe("Terdaftar sejak",Oa(e.registered_at)),Fe("Login terakhir",e.last_login?Oa(e.last_login):"-"),Fe("Catatan Peran",gt(t.tingkat_keanggotaan))])}
  `}function jb(e,t){return`
    ${_a("Profil Internal",[Fe("Nama",gt(e.name)),Fe("Peran",Bf[e.role]||e.role||"Admin"),Fe("NIK",gt(t.nik)),Fe("Alamat",gt(t.alamat)),Fe("Tanggal Lahir",gt(t.tanggal_lahir))])}
    ${_a("Kontak",[Fe("Email",gt(e.email)),Fe("Telepon",gt(t.telepon)),Fe("Email terverifikasi",e.verified_email?"Ya":"Belum")])}
    ${_a("Aktivitas",[Fe("Terdaftar sejak",Oa(e.registered_at)),Fe("Login terakhir",e.last_login?Oa(e.last_login):"-"),Fe("Status Akun",Sa(e.status??0,La(e.status??0)))])}
  `}function Cb(e,t){return`
    ${_a("Informasi Dasar",[Fe("Nama",gt(e.name)),Fe("Email",gt(e.email)),Fe("Status Akun",Sa(e.status??0,La(e.status??0)))])}
    ${_a("Riwayat",[Fe("Terdaftar sejak",Oa(e.registered_at)),Fe("Login terakhir",e.last_login?Oa(e.last_login):"-")])}
  `}function vu(e){const a=[{key:"nib_url",label:"NIB"},{key:"npwp_url",label:"NPWP"}].filter(r=>typeof(e==null?void 0:e[r.key])=="string"&&e[r.key].trim()!=="");return a.length?`
    <article class="rounded-3xl bg-white p-6 shadow-sm lg:col-span-3">
      <h2 class="text-lg font-semibold text-slate-900 mb-4">Dokumen Legal</h2>
      <div class="flex flex-wrap gap-3">
        ${a.map(r=>`
              <button
                type="button"
                class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-primary-600 transition hover:border-primary-400 hover:bg-primary-50"
                data-doc-url="${e[r.key]}"
                data-doc-label="${r.label}"
              >
                ${r.label}
              </button>
            `).join("")}
      </div>
    </article>
  `:""}function qb(e){e&&e.addEventListener("click",t=>{const a=t.target.closest("[data-doc-url]");if(!a)return;t.preventDefault();const r=a.getAttribute("data-doc-url"),n=a.getAttribute("data-doc-label")??"Dokumen";r&&Mb({title:n,url:r})})}function Mb({title:e,url:t}){const a=document.createElement("div");a.className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 p-4",a.innerHTML=`
    <div class="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
      <div class="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <p class="text-sm font-semibold text-slate-500">Dokumen</p>
          <h2 class="text-lg font-semibold text-slate-900">${e}</h2>
        </div>
        <button type="button" class="text-slate-500 transition hover:text-slate-900" data-modal-close>
          <i class="ri-close-line text-2xl"></i>
        </button>
      </div>
      <div class="h-[80vh] bg-slate-900">
        <iframe class="h-full w-full" src="${t}" frameborder="0"></iframe>
      </div>
    </div>
  `,document.body.appendChild(a);const r=()=>{a.remove()};a.querySelector("[data-modal-close]").addEventListener("click",r),a.addEventListener("click",n=>{n.target===a&&r()})}function _a(e,t){return`
    <article class="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">
      <h2 class="text-lg font-semibold text-slate-900 mb-4">${e}</h2>
      <div class="grid gap-4 md:grid-cols-2">
        ${t.join("")}
      </div>
    </article>
  `}function Fe(e,t){return`
    <div>
      <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">${e}</p>
      <p class="text-sm font-semibold text-slate-900">${t}</p>
    </div>
  `}function Oa(e){if(!e)return"-";const t=new Date(e);return Number.isNaN(t.getTime())?e:Sb.format(t)}function Ib(){return{html:`
      <section class="space-y-6">
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Produk Kwarda</p>
          <h1 class="text-2xl font-semibold text-slate-900">Laporan Stok</h1>
          <p class="text-sm text-slate-500">Pantau stok produk Kwarda berdasarkan wilayah Anda.</p>
        </header>

        <div data-report-body class="rounded-3xl bg-white p-6 shadow-xl">
          ${Db()}
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-report-body]");if(!e)return;const t=typeof fe.getKwarda=="function"?fe.getKwarda():null,a=(t==null?void 0:t.id)??null;if(!a){e.innerHTML=wu("Akun tidak terhubung ke Kwarda.");return}try{const n=((await $f({kwarda_id:a,per_page:200})).items??[]).filter(s=>Number(s.stokAkhir??s.stok_akhir??s.stok??0)>0);if(!n.length){e.innerHTML='<p class="text-sm text-slate-500">Tidak ada stok produk.</p>';return}e.innerHTML=Rb(n)}catch(r){console.error("[product-kwarda-stock-report] load failed",r),e.innerHTML=wu(r.message||"Tidak dapat memuat laporan stok."),ge({title:"Gagal memuat",message:r.message||"Tidak dapat mengambil data stok.",type:"error"})}}}}function Db(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>`
            <div class="skeleton h-14 rounded-2xl"></div>
          `).join("")}
    </div>
  `}function wu(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function Rb(e=[]){return`
    <div class="space-y-3">
      <div class="hidden grid-cols-[60px,1fr,120px] items-center rounded-2xl bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid">
        <span>No</span>
        <span>Nama Produk</span>
        <span class="text-right">Stok</span>
      </div>
      ${e.map((a,r)=>{const n=a.product_name??a.name??"-",s=Number(a.stokAkhir??a.stok_akhir??a.stok??0),l=r+1;return`
        <div class="grid gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow">
          <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-400 sm:hidden">
            <span>Data</span>
            <span class="text-slate-500">#${l}</span>
          </div>
          <div class="grid gap-2 sm:grid-cols-[60px,1fr,120px] sm:items-center sm:gap-4">
            <div class="hidden text-sm font-semibold text-slate-500 sm:block">#${l}</div>
            <div>
              <p class="text-sm font-semibold text-slate-900">${n}</p>
            </div>
            <div class="text-sm font-semibold text-primary-700 sm:text-right">Stok: ${s}</div>
          </div>
        </div>
      `}).join("")}
    </div>
  `}const ku="pramuka-app:cart",Vo=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function Fb(){return{html:`
      <section class="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div class="flex flex-col gap-4">
          <div class="rounded-3xl bg-white p-6 shadow-xl">
            <header class="flex items-start justify-between">
              <div>
                <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Keranjang</p>
                <h1 class="text-2xl font-semibold text-slate-900">Daftar Produk Dipilih</h1>
                <p class="text-sm text-slate-500">
                  Perbarui jumlah atau hapus produk sebelum melanjutkan proses pemesanan.
                </p>
              </div>
              <span class="rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold text-primary-600" data-cart-count>0 item</span>
            </header>
          </div>
          <div class="flex flex-col gap-4" data-cart-items>
            ${Ub(2)}
          </div>
        </div>
        <aside class="flex flex-col gap-4">
          <div class="rounded-3xl bg-white p-6 shadow-xl" data-cart-summary>
            ${Hb()}
          </div>
        </aside>
      </section>
    `,afterRender:async({navigate:e})=>{const t=document.querySelector("[data-cart-items]"),a=document.querySelector("[data-cart-summary]"),r=document.querySelector("[data-cart-count]"),n={items:[],updatedAt:null};function s(){if(typeof window>"u")return{items:[]};try{return JSON.parse(window.localStorage.getItem(ku))??{items:[]}}catch{return{items:[]}}}function l(){typeof window>"u"||window.localStorage.setItem(ku,JSON.stringify(n))}function i(){const w=n.items.reduce((b,_)=>b+_.price*_.quantity,0);return{subtotal:w,total:w}}function d(){if(r){const w=n.items.reduce((b,_)=>b+_.quantity,0);r.textContent=`${w} item`}t&&(n.items.length?t.innerHTML=n.items.map(w=>Ob(w)).join(""):t.innerHTML=Kb()),a&&(a.innerHTML=Bb(i()),c())}function c(){const w=a==null?void 0:a.querySelector('[data-action="sync-cart"]'),b=a==null?void 0:a.querySelector('[data-action="clear-cart"]'),_=a==null?void 0:a.querySelector('[data-action="go-checkout"]');w&&w.addEventListener("click",()=>{mt(w,async()=>{await un(400),ge({title:"Keranjang diperbarui",message:"Perubahan tersimpan di lokalstorage.",type:"success"})})}),b&&b.addEventListener("click",()=>{Oe({title:"Kosongkan keranjang?",message:"Tindakan ini akan menghapus semua item dari keranjang.",confirmLabel:"Kosongkan",onConfirm:()=>{n.items=[],l(),d()}})}),_&&_.addEventListener("click",S=>{if(S.preventDefault(),!n.items.length){ge({title:"Keranjang masih kosong",message:"Tambahkan produk sebelum melanjutkan.",type:"warning"});return}e("/checkout")})}function f(w,b){return w==null?!1:(w.id!=null?String(w.id):"")===String(b??"")}function h(w,b){const _=n.items.find(A=>f(A,w));if(!_)return;const S=_.quantity+b;if(S<1){ge({title:"Jumlah minimal 1",message:"Kurangi item menggunakan tombol hapus jika tidak ingin membeli.",type:"info"});return}_.quantity=S,l(),d()}function y(w,b,_){const S=n.items.find(L=>f(L,w));if(!S)return;const A=Number.parseInt(b,10);if(!Number.isInteger(A)||A<1){ge({title:"Jumlah tidak valid",message:"Masukkan angka minimal 1.",type:"warning"}),_&&(_.value=S.quantity);return}S.quantity=A,l(),d()}function p(w){const b=n.items.find(_=>f(_,w));b&&Oe({title:`Hapus ${b.name}?`,message:"Item akan dihapus dari keranjang. Lanjutkan?",confirmLabel:'<i class="ri-delete-bin-line text-base"></i><span class="ml-2">Hapus</span>',cancelLabel:'<i class="ri-close-line text-base"></i><span class="ml-2">Batal</span>',onConfirm:()=>{n.items=n.items.filter(_=>!f(_,w)),l(),d()}})}t==null||t.addEventListener("click",w=>{const b=w.target.closest('[data-action="remove-item"]');if(b){w.preventDefault(),p(b.dataset.itemId);return}const _=w.target.closest('[data-action="increase"]'),S=w.target.closest('[data-action="decrease"]');_&&(w.preventDefault(),h(_.dataset.itemId,1)),S&&(w.preventDefault(),h(S.dataset.itemId,-1))}),t==null||t.addEventListener("change",w=>{const b=w.target.closest("input[data-quantity-input]");b&&y(b.dataset.itemId,b.value,b)});try{const w=s();n.items=Array.isArray(w.items)?w.items:[],n.updatedAt=w.updatedAt??null,d()}catch(w){console.error("Gagal memuat keranjang lokal",w),t&&(t.innerHTML=Su("Keranjang tidak dapat dimuat. Coba lagi nanti.")),a&&(a.innerHTML=Su("Ringkasan tidak tersedia."))}}}}function Ob(e){return`
      <article class="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div class="flex items-start gap-4">
          <div class="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
            <img src="${e.image}" alt="${e.name}" class="h-full w-full object-cover" loading="lazy" />
          </div>
          <div class="flex-1 space-y-1">
            <p class="text-sm font-semibold text-slate-900">${e.name}</p>
            ${Array.isArray(e.categories)&&e.categories.length?`<div class="flex flex-wrap gap-2">${e.categories.slice(0,2).map(t=>`<span class="text-[11px] font-medium uppercase tracking-wide text-slate-500">#${t}</span>`).join("")}</div>`:""}
            <p class="text-sm font-medium text-primary-600">${Vo.format(e.price)}</p>
          </div>
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-red-300 hover:text-red-600"
            data-action="remove-item"
            data-item-id="${e.id}"
            aria-label="Hapus ${e.name}"
          >
            <i class="ri-delete-bin-line text-lg"></i>
          </button>
        </div>
      <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div class="flex flex-col gap-2">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Jumlah</p>
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-lg text-slate-600 transition hover:bg-slate-200"
              data-action="decrease"
              data-item-id="${e.id}"
            >
              <i class="ri-subtract-line"></i>
            </button>
            <input
              type="number"
              min="1"
              step="1"
              inputmode="numeric"
              class="h-10 w-24 rounded-2xl border border-slate-200 px-3 text-center text-sm font-semibold text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-quantity-input
              data-item-id="${e.id}"
              value="${e.quantity}"
            />
            <button
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-600 text-lg text-white transition hover:bg-primary-500"
              data-action="increase"
              data-item-id="${e.id}"
            >
              <i class="ri-add-line"></i>
            </button>
          </div>
        </div>
        <div class="text-right">
          <p class="text-xs text-slate-400">Subtotal</p>
          <p class="text-base font-semibold text-slate-900">${Vo.format(e.price*e.quantity)}</p>
        </div>
      </div>
    </article>
  `}function Bb(e){return`
    <header class="flex flex-col gap-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Ringkasan</p>
      <h2 class="text-xl font-semibold text-slate-900">Total Pembayaran</h2>
    </header>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      <div class="flex items-center justify-between">
        <dt>Subtotal</dt>
        <dd class="font-medium text-slate-700">${Vo.format(e.subtotal)}</dd>
      </div>
      <div class="h-px bg-slate-100"></div>
      <div class="flex items-center justify-between text-base font-semibold text-slate-900">
        <dt>Total</dt>
        <dd>${Vo.format(e.total)}</dd>
      </div>
    </dl>
    <div class="mt-6 flex flex-col gap-2">
      <button
        type="button"
        class="rounded-full bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-500"
        data-action="sync-cart"
      >
        Simpan Perubahan
      </button>
      <button
        type="button"
        class="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        data-action="clear-cart"
      >
        Kosongkan Keranjang
      </button>
      <a
        href="/checkout"
        data-action="go-checkout"
        class="flex items-center justify-center gap-2 rounded-full border border-transparent bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
      >
        Lanjut ke Checkout
        <i class="ri-arrow-right-line text-base"></i>
      </a>
    </div>
  `}function Ub(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-32 rounded-3xl"></div>').join("")}function Hb(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-5 w-28"></div>
      <div class="skeleton h-8 w-3/4"></div>
      <div class="skeleton h-24 rounded-2xl"></div>
      <div class="skeleton h-12 rounded-full"></div>
      <div class="skeleton h-12 rounded-full"></div>
      <div class="skeleton h-12 rounded-full"></div>
    </div>
  `}function Kb(){return`
    <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-10 text-center">
      <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-500">
        <i class="ri-shopping-cart-line text-2xl"></i>
      </div>
      <p class="mt-4 text-base font-semibold text-slate-700">Keranjang masih kosong</p>
      <p class="mt-2 text-sm text-slate-500">Jelajahi katalog produk untuk menambahkan item baru.</p>
      <a href="/products" data-link class="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-500">
        Lihat Produk
        <i class="ri-arrow-right-line text-base"></i>
      </a>
    </div>
  `}function Su(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function Uf(e,t){if(!e.ok||(t==null?void 0:t.status)!=="success"){const a=(t==null?void 0:t.message)??"Gagal memuat data checkout.";throw new Error(a)}return(t==null?void 0:t.data)??{}}async function Gb(){const e=await Te("/checkout/info");return Uf(e.response,e.payload)}async function zb(e){const t=await Te("/checkout/order",{method:"POST",body:JSON.stringify(e)});return Uf(t.response,t.payload)}const Lu=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),Hf="pramuka-app:cart";function Wb(){if(typeof window>"u")return{items:[]};try{return JSON.parse(window.localStorage.getItem(Hf))??{items:[]}}catch{return{items:[]}}}function Vb(e){const t=(e??[]).reduce((a,r)=>{const n=Number.isFinite(Number(r.quantity??r.qty??0))?Number(r.quantity??r.qty??0):0,s=Number.isFinite(Number(r.price??r.harga??0))?Number(r.price??r.harga??0):0;return a+n*s},0);return{subtotal:t,total:t}}function Jb(){return{html:`
      <section class="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <form class="flex flex-col gap-6" data-checkout-form>
          <section class="rounded-3xl bg-white p-6 shadow-xl">
            <header class="flex items-start justify-between">
              <div>
                <h1 class="text-2xl font-semibold text-slate-900" data-checkout-heading>Pengambilan Pesanan</h1>
                <p class="text-sm text-slate-500" data-checkout-description>Silakan pilih titik pengambilan atau alamat pengantaran.</p>
              </div>
              <a href="/dashboard/profile" data-link class="rounded-full border border-slate-200 px-4 py-2 text-[10px] font-semibold text-slate-600 transition hover:bg-slate-50">
                Update Alamat
              </a>
            </header>
            <div class="mt-6" data-kwarda-location>
              ${Qb()}
            </div>
            <div class="mt-6 grid gap-3" data-address-list>
              ${Yb(2)}
            </div>
          </section>

          <section class="rounded-3xl bg-white p-6 shadow-xl">
            <header>
              <h2 class="text-xl font-semibold text-slate-900">Catatan Pesanan (Opsional)</h2>
            </header>
            <div class="mt-4 space-y-2">
              <label for="order-notes" class="text-sm font-medium text-slate-600">Pesan untuk admin / kurir</label>
              <textarea
                id="order-notes"
                name="orderNotes"
                rows="4"
                class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                placeholder="Contoh: Mohon kirim setelah jam 15.00 atau titip ke satpam."
              ></textarea>
            </div>
          </section>

          <div class="flex flex-col items-end gap-3">
            
            <button
              type="submit"
              class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              Konfirmasi Pesanan
              <i class="ri-arrow-right-line text-base"></i>
            </button>
          </div>
        </form>
        <aside class="rounded-3xl bg-white p-6 shadow-xl" data-checkout-summary>
          ${Xb()}
        </aside>
      </section>
    `,afterRender:async({navigate:e})=>{var p,w;const t=document.querySelector("[data-checkout-form]"),a=document.querySelector("[data-address-list]"),r=document.querySelector("[data-checkout-summary]"),n=document.querySelector("[data-checkout-heading]"),s=document.querySelector("[data-checkout-description]"),l=document.querySelector("[data-kwarda-location]"),i={cart:{items:[]},addresses:[],selectedAddressId:null,kwarda:null,userRole:"anggota"};function d(){return Vb(i.cart.items??[])}function c(b){return b.length?b.map(_=>{const S=i.selectedAddressId?i.selectedAddressId===_.id:_.isDefault;S&&!i.selectedAddressId&&(i.selectedAddressId=_.id);const A=[_.recipient,_.phone].filter(Boolean).join(" • "),L=Au(_)||"Detail alamat belum tersedia.",k=_.type==="pickup"?"Pengambilan":"Pengiriman";return`
              <label class="flex cursor-pointer items-start gap-4 rounded-3xl border ${S?"border-primary-200 bg-primary-50":"border-slate-200 bg-white"} p-4 transition hover:border-primary-200">
                <input
                  type="radio"
                  name="address"
                  value="${_.id}"
                  class="mt-1"
                  ${S?"checked":""}
                />
                <div>
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-semibold text-slate-900">${_.label}</p>
                    ${_.isDefault?'<span class="rounded-full bg-primary-600 px-2 py-0.5 text-[10px] font-semibold text-white">Utama</span>':""}
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">${k}</span>
                  </div>
                  ${A?`<p class="text-xs text-slate-500">${A}</p>`:""}
                  <p class="mt-1 text-xs text-slate-500">${L}</p>
                  ${_.notes?`<p class="mt-2 rounded-2xl bg-white/70 px-3 py-1 text-xs text-slate-500">${_.notes}</p>`:""}
                </div>
              </label>
            `}).join(""):`
              <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-8 text-center">
                <p class="text-sm font-medium text-slate-600">Belum ada lokasi yang tersimpan.</p>
                <p class="mt-2 text-xs text-slate-500">Tambahkan minimal satu lokasi untuk melanjutkan.</p>
              </div>
            `}function f(b){const _=i.addresses.find(k=>k.id===i.selectedAddressId)??null,S=_?Au(_)||"Detail alamat belum tersedia.":"Pilih salah satu opsi di atas untuk melanjutkan.",A=_!=null&&_.notes?`<p class="mt-2 rounded-xl bg-white px-3 py-2 text-xs text-slate-500">Catatan: ${_.notes}</p>`:"",L=i.userRole==="mitra"?"Alamat Pengiriman":"Lokasi Pengambilan";return`
        <div class="flex flex-col gap-2">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Ringkasan</p>
          <h2 class="text-xl font-semibold text-slate-900">Detail Pembayaran</h2>
          <p class="text-xs text-slate-500">Harga akhir mengikuti kesepakatan dengan petugas.</p>
        </div>
        <dl class="mt-4 space-y-2 text-sm text-slate-600">
              <div class="flex items-center justify-between">
                <dt>Subtotal Produk</dt>
                <dd class="font-medium text-slate-700">${Lu.format(b.subtotal)}</dd>
              </div>
              <div class="h-px bg-slate-100"></div>
              <div class="flex items-center justify-between text-base font-semibold text-slate-900">
                <dt>Total Dibayar</dt>
                <dd>${Lu.format(b.total)}</dd>
              </div>
            </dl>
            <div class="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">${L}</p>
                <p class="text-sm font-semibold text-slate-900">${_?_.label:"Belum dipilih"}</p>
                <p class="text-xs text-slate-500">${S}</p>
                ${_?`<p class="mt-1 text-xs text-slate-500">${_.recipient} • ${_.phone}</p>`:""}
                ${A}
              </div>
            </div>
            <div class="rounded-2xl bg-amber-50/70 px-4 py-3 text-xs text-amber-700 mt-3">
              Biaya pengantaran atau layanan kurir disepakati di luar sistem dan tidak ditagihkan di halaman ini.
            </div>
          `}function h(b){n&&(b==="mitra"?(n.textContent="Alamat Pengiriman",s&&(s.textContent="Pilih salah satu alamat perusahaan, gudang, atau PIC yang terdaftar.")):(n.textContent="Pengambilan Pesanan",s&&(s.textContent="Silakan pilih titik pengambilan atau alamat pengantaran.")))}function y(){if(!r)return;const b=d();r.innerHTML=f(b)}a==null||a.addEventListener("change",b=>{b.target.name==="address"&&(i.selectedAddressId=b.target.value,y())}),t==null||t.addEventListener("submit",b=>{b.preventDefault();const _=t.querySelector('button[type="submit"]');_&&mt(_,async()=>{if(!i.selectedAddressId){ge({title:"Lokasi belum dipilih",message:"Pilih salah satu lokasi pengambilan terlebih dahulu.",type:"warning"});return}if(!i.cart.items.length){ge({title:"Keranjang kosong",message:"Tambahkan produk ke keranjang sebelum checkout.",type:"warning"});return}const S=d(),A=new FormData(t).get("orderNotes")??"";try{await zb({addressId:i.selectedAddressId,notes:A,items:i.cart.items,totals:S,paymentMethod:"transfer"}),ge({title:"Checkout berhasil",message:"Pesanan sudah dikirim ke sistem. Lihat status di halaman pesanan.",type:"success"}),typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(Hf),e("/dashboard/orders")}catch(L){ge({title:"Gagal konfirmasi",message:(L==null?void 0:L.message)??"Terjadi kesalahan saat mengirim pesanan.",type:"error"})}})});try{const b=await Gb(),_=Wb();i.cart.items=Array.isArray(_.items)?_.items:[],i.addresses=Array.isArray(b.addresses)?b.addresses:[],i.userRole=b.userRole??"anggota",h(i.userRole),i.kwarda=i.userRole==="mitra"?null:b.kwarda??null,i.selectedAddressId=((p=i.addresses.find(S=>S.isDefault))==null?void 0:p.id)??((w=i.addresses[0])==null?void 0:w.id)??null,a&&(a.innerHTML=c(i.addresses)),l&&(i.kwarda?(l.classList.remove("hidden"),l.innerHTML=Zb(i.kwarda,i.userRole==="mitra")):(l.innerHTML="",l.classList.add("hidden"))),y()}catch(b){console.error("Gagal memuat data checkout",b),r&&(r.innerHTML=_u("Ringkasan checkout tidak dapat dimuat.")),a&&(a.innerHTML=_u("Lokasi pengambilan tidak tersedia.")),l&&(l.innerHTML="",l.classList.add("hidden"))}}}}function Yb(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-24 rounded-3xl"></div>').join("")}function Xb(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-4 w-24"></div>
      <div class="skeleton h-6 w-44"></div>
      <div class="skeleton h-32 rounded-2xl"></div>
      <div class="skeleton h-28 rounded-2xl"></div>
    </div>
  `}function Zb(e,t=!1){return t?`
      <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-600">
        <p class="text-sm font-semibold text-slate-900">Pengiriman Mitra</p>
        <p class="mt-1 text-xs text-slate-500">Gunakan alamat perusahaan, gudang, atau PIC yang tersedia di atas untuk pengiriman langsung.</p>
      </div>
    `:e?`
    <div class="rounded-3xl border border-primary-100 bg-primary-50/70 p-4">
      <div class="flex items-center gap-3">
        <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary-600">
          <i class="ri-map-pin-line text-xl"></i>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-primary-500">Kwarda Anda</p>
          <p class="text-base font-semibold text-slate-900">${e.officeName??`Kwarda ${e.nama}`}</p>
          <p class="text-xs text-slate-500">${e.contactPerson??""}</p>
        </div>
      </div>
      <div class="mt-3 space-y-1 text-xs text-slate-600">
        <p>${e.address}</p>
        ${e.phone?`<p>Telp: ${e.phone}</p>`:""}
        ${e.email?`<p>Email: ${e.email}</p>`:""}
        ${e.serviceHours?`<p>Jam layanan: ${e.serviceHours}</p>`:""}
      </div>
      ${e.mapLink?`<a href="${e.mapLink}" target="_blank" rel="noreferrer" class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-500">
              Lihat peta
              <i class="ri-external-link-line text-xs"></i>
            </a>`:""}
    </div>
  `:`
      <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-4 text-sm text-slate-500">
        Informasi Kwarda belum tersedia.
      </div>
    `}function Qb(){return`
    <div class="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-4">
      <div class="skeleton h-12 w-12 rounded-2xl"></div>
      <div class="flex-1 space-y-2">
        <div class="skeleton h-3 w-24"></div>
        <div class="skeleton h-4 w-40"></div>
        <div class="skeleton h-3 w-32"></div>
      </div>
    </div>
  `}function _u(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function Au(e){return e?[e.detail,e.city,e.province,e.postalCode].filter(Boolean).join(", "):""}const Mi={"Content-Type":"application/json"};async function e2({email:e,password:t}){if(console.log("[rest/auth] login payload",{email:e,password:t}),!e||!t)return{success:!1,error:"Email dan password wajib diisi.",data:null};try{const a=await fetch(`${kr}/auth/login`,{method:"POST",headers:Mi,body:JSON.stringify({email:e,password:t})});if(!a.ok){let n;try{n=await a.json()}catch{return{success:!1,error:`Gagal masuk. Kode error: ${a.status}`,data:null}}const s=n.message||"Gagal masuk. Silakan coba lagi.";return console.warn("[rest/auth] Login response error:",s),{success:!1,error:s,data:null}}const r=await a.json();return r.status!=="success"?{success:!1,error:r.message||"Gagal masuk. Silakan coba lagi.",data:null}:{success:!0,error:null,data:r.data}}catch(a){return console.error("[rest/auth] Login error:",a),{success:!1,error:a.message||"Terjadi kesalahan saat login.",data:null}}}async function Kf(e){console.log("[rest/auth] forgot password request for:",e);try{const t=await fetch(`${kr}/auth/forgot-password`,{method:"POST",headers:Mi,body:JSON.stringify({email:e})});if(!t.ok){let r;try{r=await t.json()}catch{return{success:!1,error:`Gagal mengirim link reset password. Kode error: ${t.status}`,data:null}}return{success:!1,error:r.message||"Gagal mengirim link reset password. Silakan coba lagi.",data:null}}const a=await t.json();return a.status!=="success"?{success:!1,error:a.message||"Gagal mengirim link reset password. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}}catch(t){return console.error("[rest/auth] Forgot password error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat mengirim link reset password.",data:null}}}async function t2(e,t){console.log("[rest/auth] reset password request",e);try{const a=await fetch(`${kr}/auth/reset-password`,{method:"POST",headers:Mi,body:JSON.stringify({token:e,password:t})});if(!a.ok){let n;try{n=await a.json()}catch{return{success:!1,error:`Gagal mereset password. Kode error: ${a.status}`,data:null}}return{success:!1,error:n.message||"Gagal mereset password. Silakan coba lagi.",data:null}}const r=await a.json();return r.status!=="success"?{success:!1,error:r.message||"Gagal mereset password. Silakan coba lagi.",data:null}:{success:!0,error:null,data:r.data}}catch(a){return console.error("[rest/auth] Reset password error:",a),{success:!1,error:a.message||"Terjadi kesalahan saat mereset password.",data:null}}}async function a2(){console.log("[rest/auth] logout request");const e=fe.getToken(),t=typeof fe.getRefreshToken=="function"?fe.getRefreshToken():null;if(!e||!t)return console.warn("[rest/auth] Missing access/refresh token, skipping API logout"),{success:!1,error:"Token logout tidak tersedia.",data:null,skipped:!0};try{const{response:a,payload:r}=await Te("/auth/logout",{method:"POST",body:JSON.stringify({refresh_token:t})}),n=a.ok&&(r==null?void 0:r.status)==="success";return{success:n,error:n?null:(r==null?void 0:r.message)??`Logout gagal. Kode: ${a.status}`,data:(r==null?void 0:r.data)??!0}}catch(a){return console.error("[rest/auth] Logout error:",a),a.isAuthError?{success:!1,error:a.message,data:null}:{success:!1,error:a.message||"Terjadi kesalahan saat logout.",data:null}}}async function Gf(){console.log("[rest/auth] get user profile");try{const{response:e,payload:t}=await Te("/auth/profile",{method:"GET"});return e.ok?t.status!=="success"?{success:!1,error:t.message||"Gagal mengambil profil. Silakan coba lagi.",data:null}:{success:!0,error:null,data:t.data}:{success:!1,error:t.message??"Gagal mengambil profil. Silakan coba lagi.",data:null}}catch(e){return console.error("[rest/auth] Get profile error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat mengambil profil.",data:null}}}async function r2(e={}){console.log("[rest/auth] update user profile",e);try{const{response:t,payload:a}=await Te("/auth/profile",{method:"PUT",body:JSON.stringify(e)});return t.ok?a.status!=="success"?{success:!1,error:a.message||"Gagal memperbarui profil. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}:{success:!1,error:a.message||"Gagal memperbarui profil. Silakan coba lagi.",data:null}}catch(t){return console.error("[rest/auth] Update profile error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat memperbarui profil.",data:null}}}async function n2(e){console.log("[rest/auth] resend verification email for:",e);try{const t=await fetch(`${kr}/auth/resend-verification`,{method:"POST",headers:Mi,body:JSON.stringify({email:e})});if(!t.ok){let r;try{r=await t.json()}catch{return{success:!1,error:`Gagal mengirim ulang email verifikasi. Kode error: ${t.status}`,data:null}}return{success:!1,error:r.message||"Gagal mengirim ulang email verifikasi. Silakan coba lagi.",data:null}}const a=await t.json();return a.status!=="success"?{success:!1,error:a.message||"Gagal mengirim ulang email verifikasi. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}}catch(t){return console.error("[rest/auth] Resend verification email error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat mengirim ulang email verifikasi.",data:null}}}async function s2(e){console.log("[rest/auth] check latest status for:",e);try{const t=await fetch(`${kr}/auth/check-status`,{method:"POST",headers:Mi,body:JSON.stringify({email:e})});if(!t.ok){let r;try{r=await t.json()}catch{return{success:!1,error:`Gagal memeriksa status. Kode error: ${t.status}`,data:null}}return{success:!1,error:r.message||"Gagal memeriksa status. Silakan coba lagi.",data:null}}const a=await t.json();return a.status!=="success"?{success:!1,error:a.message||"Gagal memeriksa status. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}}catch(t){return console.error("[rest/auth] Check status error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat memeriksa status.",data:null}}}const i2=[];i2.reduce((e,t)=>(e[t.role]=t,e),{});const o2=[["expires_at"],["tokens","expires_at"],["data","expires_at"],["data","tokens","expires_at"],["data","data","expires_at"],["data","data","tokens","expires_at"]],l2=[["expires_in"],["tokens","expires_in"],["data","expires_in"],["data","tokens","expires_in"],["data","data","expires_in"],["data","data","tokens","expires_in"]];function Pu(e,t){let a=e;for(const r of t){if(a==null)return null;a=a[r]}return a??null}function d2(e){if(!e)return null;for(const t of o2){const a=Pu(e,t);if(a!==null)return{value:a,relative:!1}}for(const t of l2){const a=Pu(e,t);if(a!==null)return{value:a,relative:!0}}return null}function c2(e={}){return{html:`
      <section class="mx-auto flex max-w-md flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2 text-center">
          <h1 class="text-2xl font-semibold text-slate-900">Masuk ke Akun Anggota</h1>
          <p class="text-sm text-slate-600">Gunakan email terdaftar untuk mengakses dashboard anggota.</p>
        </header>
        <div class="space-y-4">
          
          <form class="flex flex-col gap-6" data-form="login">
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700" for="email">Email</label>
            <input id="email" type="email" name="email" autocomplete="email" required placeholder="nama@domain.com" class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-medium text-slate-700" for="password">Password</label>
            <input id="password" type="password" name="password" autocomplete="current-password" required placeholder="******" class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" />
          </div>
          <div class="flex items-center justify-between text-sm">
            <a class="text-primary-600 hover:text-primary-500" href="/forgot-password" data-link>Lupa password?</a>
            <a class="text-slate-500 hover:text-primary-500" href="/register" data-link>Belum punya akun?</a>
          </div>
          <button type="submit" class="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
            Masuk
          </button>
          </form>
        </div>
      </section>
    `,afterRender:({navigate:t,auth:a})=>{const r=document.querySelector('[data-form="login"]');document.querySelectorAll("[data-quick-login]"),r&&r.addEventListener("submit",n=>{n.preventDefault();const s=new FormData(r),l=Object.fromEntries(s.entries()),i=r.querySelector('button[type="submit"]');mt(i,async()=>{var d,c,f,h,y,p,w,b,_,S,A,L,k,I,j,W,F,q,J,P,C,M,D,Q,le,se,X,ce,me;try{const re=await e2(l);if(!(re!=null&&re.success)||!(re!=null&&re.data))throw(d=re==null?void 0:re.error)!=null&&d.includes("ditangguhkan")||(c=re==null?void 0:re.error)!=null&&c.includes("suspended")?new Error("Akun Anda telah ditangguhkan. Silakan hubungi administrator untuk informasi lebih lanjut."):new Error((re==null?void 0:re.error)||"Gagal masuk. Silakan coba lagi.");console.log("[pages/login] login API success");let v=null;(f=re.data)!=null&&f.token?v=re.data.token:(y=(h=re.data)==null?void 0:h.tokens)!=null&&y.access_token?v=re.data.tokens.access_token:(p=re.data)!=null&&p.access_token?v=re.data.access_token:(b=(w=re.data)==null?void 0:w.data)!=null&&b.token?v=re.data.data.token:(A=(S=(_=re.data)==null?void 0:_.data)==null?void 0:S.tokens)!=null&&A.access_token&&(v=re.data.data.tokens.access_token);const O=((k=(L=re.data)==null?void 0:L.tokens)==null?void 0:k.refresh_token)??((I=re.data)==null?void 0:I.refresh_token)??((F=(W=(j=re.data)==null?void 0:j.data)==null?void 0:W.tokens)==null?void 0:F.refresh_token)??null;v&&(a.setToken(v),console.log("[pages/login] access token stored in Auth")),O&&typeof a.setRefreshToken=="function"&&(a.setRefreshToken(O),console.log("[pages/login] refresh token stored in Auth"));const V=d2(re);if(V){const Se=a.setTokenExpiry(V.value,{relative:V.relative});Se&&console.log("[pages/login] token expiry stored",new Date(Se).toISOString())}const Y=await Gf();if(!(Y!=null&&Y.success)||!(Y!=null&&Y.data))throw(q=Y==null?void 0:Y.error)!=null&&q.includes("ditangguhkan")||(J=Y==null?void 0:Y.error)!=null&&J.includes("suspended")?new Error("Akun Anda telah ditangguhkan. Silakan hubungi administrator untuk informasi lebih lanjut."):new Error((Y==null?void 0:Y.error)||"Gagal mengambil data profil.");const U=Y.data;if((U==null?void 0:U.user_status)===2)throw new Error("Akun Anda telah ditangguhkan. Silakan hubungi administrator untuk informasi lebih lanjut.");const Z=(U==null?void 0:U.email_verified)??(U==null?void 0:U.verified_email)??((P=U==null?void 0:U.meta)==null?void 0:P.email_verified)??((C=U==null?void 0:U.meta)==null?void 0:C.verified_email)??!0,de=(U==null?void 0:U.role)??((D=(M=re.data)==null?void 0:M.user)==null?void 0:D.role)??"member",ie=(U==null?void 0:U.approved)??((Q=U==null?void 0:U.meta)==null?void 0:Q.approved)??((le=U==null?void 0:U.meta)!=null&&le.approval_status?U.meta.approval_status==="approved":void 0)??(typeof(U==null?void 0:U.status)=="number"?U.status===1:void 0)??!0,he={role:de,name:((X=(se=re.data)==null?void 0:se.user)==null?void 0:X.name)??(U==null?void 0:U.name)??"Anggota Pramuka",email:((me=(ce=re.data)==null?void 0:ce.user)==null?void 0:me.email)??(U==null?void 0:U.email)??l.email,profile:{kwardaId:(U==null?void 0:U.kwarda_id)??Ul.id,kwardaName:(U==null?void 0:U.kwarda_name)??Ul.nama,kwarda:(U==null?void 0:U.kwarda_name)??Ul.nama,approved:ie}};if(console.log("[pages/login] profile fetched",{role:he.role,emailVerified:Z,approved:ie}),a.login(he),a.setApproved(ie),!Z){console.log("[pages/login] email not verified, redirecting to /verify-email"),t("/verify-email");return}if(de!=="member"&&!ie){console.log("[pages/login] user not approved, redirecting to /waiting-approval"),t("/waiting-approval");return}console.log("[pages/login] login complete, redirecting to dashboard"),ge({title:"Berhasil masuk",message:"Selamat datang kembali.",type:"success"}),t("/dashboard")}catch(re){try{Oe({title:"Gagal Masuk",message:re.message??"Terjadi kesalahan saat memproses permintaan."})}catch(v){console.error("Error showing modal:",v),ge({title:"Gagal Masuk",message:re.message??"Terjadi kesalahan saat memproses permintaan.",type:"error"})}}})})}}}async function zf({navigate:e,redirectDelay:t=600,silentToast:a=!1}={}){const r=typeof fe.getToken=="function"?fe.getToken():null,n=typeof fe.getRefreshToken=="function"?fe.getRefreshToken():null;console.log("[logout-flow] perform logout",{hasAccessToken:!!r,hasRefreshToken:!!n});try{const s=await a2();!(s!=null&&s.success)&&!(s!=null&&s.skipped)?console.warn("[logout-flow] API logout failed:",s==null?void 0:s.error):s!=null&&s.skipped&&console.info("[logout-flow] API logout skipped:",s==null?void 0:s.error)}catch(s){console.error("[logout-flow] API logout error:",s)}fe.logout(),console.log("[logout-flow] local auth cleared"),a||ge({title:"Berhasil keluar",message:"Sampai jumpa kembali.",type:"info"});try{await un(t)}catch{}typeof e=="function"?e("/login",{replace:!0}):window.location.href="/login"}function u2(e={}){return{html:`
      <section class="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl">
        <div class="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <i class="ri-logout-circle-line text-2xl"></i>
        </div>
        <h1 class="text-xl font-semibold text-slate-900">Keluar dari sesi</h1>
        <p class="text-sm text-slate-600">Menutup sesi akun Anda dan mengarahkan ke halaman masuk.</p>
      </section>
    `,afterRender:async({navigate:t})=>{await zf({navigate:t})}}}function p2(e={}){return{html:`
      <section class="space-y-10">
        <header class="text-center">
          <h1 class="text-3xl font-semibold text-slate-900">Pilih Jenis Akun</h1>
          <p class="mt-3 text-sm text-slate-600">Registrasi sesuai peran untuk mendapatkan akses yang tepat.</p>
        </header>
        <div class="grid gap-6 md:grid-cols-2">
          ${[{icon:"ri-shield-user-line",title:"Admin KGA",description:"Kelola admin KGA dan monitoring anggota.",path:"/register/kga"},{icon:"ri-community-line",title:"Admin Kwarda",description:"Akses penuh data wilayah dan validasi anggota.",path:"/register/kwarda"},{icon:"ri-store-2-line",title:"Mitra Produksi",description:"Kolaborasi produksi dan distribusi merchandise resmi.",path:"/register/mitra"},{icon:"ri-id-card-line",title:"Umum",description:"Akun publik untuk belanja dan mengikuti informasi terbaru.",path:"/register/umum"},{icon:"ri-user-add-line",title:"Anggota",description:"Akses katalog produk dan informasi kegiatan.",path:"/register/anggota"}].map(a=>`
                <a href="${a.path}" data-link class="card-shadow group flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
                  <div class="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
                    <i class="${a.icon} text-xl"></i>
                  </div>
                  <div class="flex flex-col gap-1">
                    <h2 class="text-lg font-semibold text-slate-900">${a.title}</h2>
                    <p class="text-sm text-slate-600">${a.description}</p>
                  </div>
                  <span class="inline-flex items-center gap-1 text-sm font-medium text-primary-600">
                    Registrasi sekarang
                    <i class="ri-arrow-right-up-line"></i>
                  </span>
                </a>
              `).join("")}
        </div>
      </section>
    `}}const rl={"Content-Type":"application/json"};async function f2(e){console.log("[rest/registration] register Anggota",e);try{const t=await fetch(`${kr}/auth/register/anggota`,{method:"POST",headers:rl,body:JSON.stringify({email:e.email,password:e.password,nama_lengkap:e.fullName,nip_pramuka:e.nip,tingkat_keanggotaan:e.membershipLevel,alamat_lengkap:e.address,tanggal_lahir:e.birthDate,nik:e.nik,kwarda_id:e.kwarda})});if(!t.ok){let r;try{r=await t.json()}catch{return{success:!1,error:`Gagal mendaftar anggota. Kode error: ${t.status}`,data:null}}return{success:!1,error:r.message||"Gagal mendaftar anggota. Silakan coba lagi.",data:null}}const a=await t.json();if(a.status!=="success")throw new Error(a.message||"Gagal mendaftar anggota. Silakan coba lagi.");return a.data}catch(t){return console.error("[rest/registration] Register Anggota error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat registrasi anggota.",data:null}}}async function m2(e){var t;console.log("[rest/registration] register Umum",e);try{const a=await fetch(`${kr}/auth/register/umum`,{method:"POST",headers:rl,body:JSON.stringify({email:e.email,password:e.password,nama_lengkap:e.fullName,alamat_lengkap:e.address,tanggal_lahir:e.birthDate,nik:e.nik})});if(!a.ok){let n;try{n=await a.json()}catch{return{success:!1,error:`Gagal mendaftar akun umum. Kode error: ${a.status}`,data:null}}return{success:!1,error:n.message||"Gagal mendaftar akun umum. Silakan coba lagi.",data:null}}const r=await a.json();return r.status!=="success"?{success:!1,error:r.message||"Gagal mendaftar akun umum. Silakan coba lagi.",data:null}:{success:!0,message:((t=r.data)==null?void 0:t.message)??r.message??"Registrasi berhasil.",data:r.data}}catch(a){return console.error("[rest/registration] Register Umum error:",a),{success:!1,error:a.message||"Terjadi kesalahan saat registrasi umum.",data:null}}}async function h2(e){console.log("[rest/registration] register Mitra",e);try{const t=new FormData;t.append("nama_perusahaan",e.entityName||""),t.append("alamat_perusahaan",e.companyAddress||""),t.append("alamat_gudang",e.warehouseAddress||""),t.append("telepon_perusahaan",e.companyPhone||""),t.append("email_perusahaan",e.companyEmail||""),t.append("rekening",e.rekening||""),e.nibDocument instanceof File?t.append("nibDocument",e.nibDocument):e.nibDocument&&typeof e.nibDocument=="object"&&"files"in e.nibDocument&&e.nibDocument.files[0]&&t.append("nibDocument",e.nibDocument.files[0]),e.npwpDocument instanceof File?t.append("npwpDocument",e.npwpDocument):e.npwpDocument&&typeof e.npwpDocument=="object"&&"files"in e.npwpDocument&&e.npwpDocument.files[0]&&t.append("npwpDocument",e.npwpDocument.files[0]),t.append("nama_pic",e.picName||""),t.append("no_ktp",e.picIdNumber||""),t.append("alamat_pic",e.picAddress||""),t.append("telepon_pic",e.picPhone||""),t.append("email",e.picEmail||""),t.append("password",e.password||"");const a=await fetch(`${kr}/auth/register/mitra`,{method:"POST",body:t});if(!a.ok){let n;try{n=await a.json()}catch{throw new Error(`Gagal mendaftar mitra. Kode error: ${a.status}`)}throw new Error(n.message||"Gagal mendaftar mitra. Silakan coba lagi.")}const r=await a.json();if(r.status!=="success")throw new Error(r.message||"Gagal mendaftar mitra. Silakan coba lagi.");return{success:!0,message:r.message??"Registrasi berhasil.",data:r.data}}catch(t){return console.error("[rest/registration] Register Mitra error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat registrasi mitra.",data:null}}}async function g2(e){console.log("[rest/registration] register Kwarda",e);try{const t=await fetch(`${kr}/auth/register/kwarda`,{method:"POST",headers:rl,body:JSON.stringify({email:e.email,password:e.password,nama_lengkap:e.fullName,nip_pramuka:e.nip,alamat_lengkap:e.address,tanggal_lahir:e.birthDate,nik:e.nik,kwarda_id:e.kwarda})});if(!t.ok){const r={success:!1};let n;try{n=await t.json(),r.error=n.message||"Gagal mendaftar admin kwarda. Silakan coba lagi."}catch{r.error=`Gagal mendaftar admin kwarda. Kode error: ${t.status}`}return r}const a=await t.json();return a.status!=="success"?(a.success=!1,a.error=a.message):a.success=!0,a}catch(t){return console.error("[rest/registration] Register Kwarda error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat registrasi admin kwarda.",data:null}}}async function b2(e){console.log("[rest/registration] register KGA",e);try{const t=await fetch(`${kr}/auth/register/kga`,{method:"POST",headers:rl,body:JSON.stringify({email:e.email,password:e.password,nama_lengkap:e.fullName,tanggal_lahir:e.birthDate,alamat:e.address,nik:e.nik})});if(!t.ok){let r;try{r=await t.json()}catch{throw new Error(`Gagal mendaftar admin kga. Kode error: ${t.status}`)}throw new Error(r.message||"Gagal mendaftar admin kga. Silakan coba lagi.")}const a=await t.json();if(a.status!=="success")throw new Error(a.message||"Gagal mendaftar admin kga. Silakan coba lagi.");return{success:!0,message:a.message??"Registrasi berhasil.",data:a.data}}catch(t){return console.error("[rest/registration] Register KGA error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat registrasi admin kga.",data:null}}}function Us(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Nu):Nu()}function Nu(){const e=window.location.pathname;e.includes("/register/kga")?x2():e.includes("/register/kwarda")?y2():e.includes("/register/mitra")?v2():e.includes("/register/umum")?w2():e.includes("/register/anggota")&&k2()}function x2(){const e=document.querySelector('[data-form="register-kga"]');if(!e)return;Object.entries({email:"kga.demo@example.com",password:"DemoPassword123!",fullName:"Administrator KGA Demo",birthDate:"1985-05-15",address:"Jl. Pramuka No. 1, Jakarta Pusat",nik:"3273123456789012"}).forEach(([a,r])=>{const n=e.querySelector(`[name="${a}"]`);n&&(n.value=r)})}function y2(){const e=document.querySelector('[data-form="register-kwarda"]');if(!e)return;Object.entries({email:"kwarda.demo@example.com",password:"DemoPassword123!",fullName:"Administrator Kwarda Demo",nip:"KWARD-2023-001",membershipLevel:"KWARDA",address:"Jl. Kwarda No. 1, Semarang",birthDate:"1980-07-22",nik:"3374012345678901"}).forEach(([r,n])=>{const s=e.querySelector(`[name="${r}"]`);s&&s.type!=="file"&&(s.value=n)});const a=e.querySelector('select[name="kwarda"]');a&&a.options.length>1&&(a.selectedIndex=1)}function v2(){const e=document.querySelector('[data-form="register-mitra"]');if(!e)return;Object.entries({entityName:"CV. Demo Mitra Produksi",companyPhone:"+6281234567890",companyAddress:"Jl. Industri No. 123, Bandung",warehouseAddress:"Gudang Demo, Jl. Gudang No. 45, Bandung",companyEmail:"demo@mitraproduksi.com",picName:"PIC Demo Perusahaan",picIdNumber:"3273012345678901",picAddress:"Rumah PIC Demo, Jl. PIC No. 78, Bandung",picPhone:"+6282123456789",picEmail:"pic@demo.com"}).forEach(([a,r])=>{const n=e.querySelector(`[name="${a}"]`);n&&n.type!=="file"&&(n.value=r)})}function w2(){const e=document.querySelector('[data-form="register-umum"]');if(!e)return;Object.entries({email:"user.umum@example.com",password:"DemoPassword123!",fullName:"Pengguna Umum Demo",address:"Jl. Melati No. 5, Depok",birthDate:"1995-08-17",nik:"3175012345678902"}).forEach(([a,r])=>{const n=e.querySelector(`[name="${a}"]`);n&&n.type!=="file"&&(n.value=r)})}function k2(){const e=document.querySelector('[data-form="register-anggota"]');if(!e)return;Object.entries({email:"anggota.demo@example.com",password:"DemoPassword123!",fullName:"Anggota Pramuka Demo",nip:"ANG-2023-001",address:"Jl. Anggota No. 10, Surabaya",birthDate:"2000-03-10",nik:"3578012345678901"}).forEach(([n,s])=>{const l=e.querySelector(`[name="${n}"]`);l&&l.type!=="file"&&(l.value=s)});const a=e.querySelector('select[name="membershipLevel"]');a&&(a.value="GUDEP");const r=e.querySelector('select[name="kwarda"]');r&&r.options.length>1&&(r.selectedIndex=1)}Us();const S2=[{name:"email",label:"Email",type:"email",autocomplete:"email",required:!0},{name:"password",label:"Password",type:"password",autocomplete:"new-password",required:!0},{name:"fullName",label:"Nama Lengkap",type:"text",autocomplete:"name",required:!0},{name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0},{name:"address",label:"Alamat",type:"text",required:!0},{name:"nik",label:"Nomor NIK (opsional)",type:"text",required:!1}];function L2(e={}){return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Admin KGA</h1>
          <p class="text-sm text-slate-600">Isi data berikut untuk mengajukan akses sebagai Admin KGA.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-kga">
          ${_2(S2)}
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Admin KGA
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:t})=>{Us();const a=document.querySelector('[data-form="register-kga"]');a&&a.addEventListener("submit",r=>{r.preventDefault();const n=new FormData(a),s=Object.fromEntries(n.entries()),l=a.querySelector('button[type="submit"]');mt(l,async()=>{try{const i=await b2(s);if(!i.success){Oe({title:"Registrasi gagal",message:i.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Permohonan Admin KGA menunggu verifikasi.",type:"success"}),t("/verify-email?email="+encodeURIComponent(s.email))}catch(i){Oe({title:"Registrasi gagal",message:i.message??"Terjadi kendala saat mengirim data."})}})})}}}function _2(e){return e.map(t=>`
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-slate-700" for="${t.name}">${t.label}${t.required?" *":""}</label>
          <input
            id="${t.name}"
            name="${t.name}"
            type="${t.type}"
            ${t.autocomplete?`autocomplete="${t.autocomplete}"`:""}
            ${t.required?"required":""}
            class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
      `).join("")}async function ec(e={}){const a=`/kwarda?status=${e.status||"aktif"}`;try{console.log("[rest/kwarda] fetch kwarda list",{endpoint:a,params:e}),await un(700);const{response:r,payload:n}=await Te(a,{method:"GET"});if(!r.ok)throw new Error((n==null?void 0:n.message)??`HTTP error! status: ${r.status}`);if((n==null?void 0:n.status)!=="success")throw new Error((n==null?void 0:n.message)||"Gagal mengambil data kwarda");if(console.log("result : ",n),n.data&&Array.isArray(n.data))return n.data.map(s=>({id:s.id,nama:s.nama_kwarda||s.nama}));if(n.data&&n.data.items&&Array.isArray(n.data.items))return n.data.items.map(s=>({id:s.id,nama:s.nama_kwarda||s.nama}));throw new Error("Format data kwarda tidak dikenal")}catch(r){throw console.error("[rest/kwarda] Error fetching kwarda list:",r),r}}async function A2(e={}){let t=[];try{t=await ec()}catch(r){console.error("Error fetching kwarda list:",r),ge({title:"Gagal memuat data",message:"Tidak dapat memuat daftar Kwarda, coba lagi nanti.",type:"error"})}Array.isArray(t)||(t=[]);const a=new Map(t.map(r=>[r.id,r.nama]));return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Admin Kwarda</h1>
          <p class="text-sm text-slate-600">Data ini akan diverifikasi oleh tim pusat sebelum akun aktif.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-kwarda">
          ${$n({name:"email",label:"Email",type:"email",required:!0,autocomplete:"email"})}
          ${$n({name:"password",label:"Password",type:"password",required:!0,autocomplete:"new-password"})}
          ${$n({name:"fullName",label:"Nama Lengkap",type:"text",required:!0,autocomplete:"name"})}
          ${$n({name:"nip",label:"NIP Pramuka",type:"text",required:!0})}
          ${$n({name:"membershipLevel",label:"Tingkat Keanggotaan",type:"text",required:!0,value:"KWARDA",readonly:!0})}
          ${$n({name:"address",label:"Alamat Lengkap",type:"text",required:!0,autocomplete:"street-address"})}
          ${$n({name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0})}
          ${$n({name:"nik",label:"NIK (opsional)",type:"text"})}
          <div class="md:col-span-2 flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="kwarda">Pilih Kwarda *</label>
            <select id="kwarda" name="kwarda" required class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200">
              <option value="">Pilih wilayah</option>
              ${Array.isArray(t)?t.map(r=>`<option value="${r.id}">${r.nama}</option>`).join(""):""}
            </select>
          </div>
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Admin Kwarda
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:r})=>{Us();const n=document.querySelector('[data-form="register-kwarda"]');n&&n.addEventListener("submit",s=>{s.preventDefault();const l=new FormData(n),i=Object.fromEntries(l.entries());i.kwarda&&(i.kwardaName=a.get(i.kwarda)??"");const d=n.querySelector('button[type="submit"]');mt(d,async()=>{try{const c=await g2(i);if(!c.success){console.log("register-kwarda.js gaga : ",c),Oe({title:"Registrasi gagal",message:c.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Permohonan Admin Kwarda sedang diproses.",type:"success"}),r("/verify-email?email="+encodeURIComponent(i.email))}catch(c){Oe({title:"Registrasi gagal",message:c.message??"Terjadi kendala saat mengirim data."})}})})}}}function $n({name:e,label:t,type:a,required:r,autocomplete:n,value:s,readonly:l}){return`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${e}">${t}${r?" *":""}</label>
      <input
        id="${e}"
        name="${e}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${r?"required":""}
        ${s?`value="${s}"`:""}
        ${l?"readonly":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${l?"bg-slate-50 text-slate-500":""}"
      />
    </div>
  `}function P2(e={}){return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Mitra Produksi</h1>
          <p class="text-sm text-slate-600">Kolaborasi dengan marketplace resmi untuk menyalurkan produk Pramuka.</p>
        </header>
        <form class="flex flex-col gap-8" data-form="register-mitra">
          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Data Perusahaan</h2>
              <p class="text-sm text-slate-500">Lengkapi identitas perusahaan dan lokasi operasional.</p>
            </div>
            <div class="grid gap-6 md:grid-cols-2">
              ${Ra({name:"entityName",label:"Nama Entitas / Perusahaan",type:"text",required:!0})}
              ${Ra({name:"companyPhone",label:"No. Telp Perusahaan",type:"tel",required:!0})}
              <div class="md:col-span-2">
                ${Ra({name:"companyAddress",label:"Alamat Perusahaan",type:"textarea",required:!0,placeholder:"Tuliskan alamat kantor pusat atau domisili usaha."})}
              </div>
              <div class="md:col-span-2">
                ${Ra({name:"warehouseAddress",label:"Alamat Gudang",type:"textarea",required:!0,placeholder:"Cantumkan lokasi gudang penyimpanan utama."})}
              </div>
              ${Ra({name:"companyEmail",label:"Email Perusahaan",type:"email",required:!0})}
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Lampiran / Dokumen Perusahaan</h2>
              <p class="text-sm text-slate-500">Unggah dokumen legal perusahaan dalam format PDF atau gambar.</p>
            </div>
            <div class="grid gap-6 md:grid-cols-2">
              ${Ra({name:"nibDocument",label:"NIB (Nomor Induk Berusaha)",type:"file",required:!0,accept:".pdf,.jpg,.jpeg,.png",hint:"Maksimal 5 MB, format PDF/JPG/PNG."})}
              ${Ra({name:"npwpDocument",label:"NPWP",type:"file",required:!0,accept:".pdf,.jpg,.jpeg,.png",hint:"Maksimal 5 MB, format PDF/JPG/PNG."})}
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Penanggung Jawab / PIC</h2>
              <p class="text-sm text-slate-500">Data kontaktor utama yang akan berkoordinasi dengan tim kami.</p>
            </div>
            <div class="grid gap-6 md:grid-cols-2">
              ${Ra({name:"picName",label:"Nama PIC",type:"text",required:!0})}
              ${Ra({name:"picIdNumber",label:"No KTP",type:"text",required:!0})}
              <div class="md:col-span-2">
                ${Ra({name:"picAddress",label:"Alamat PIC",type:"textarea",required:!0,placeholder:"Tuliskan alamat domisili lengkap penanggung jawab."})}
              </div>
              ${Ra({name:"picPhone",label:"Nomor telepon PIC",type:"tel",required:!0})}
              ${Ra({name:"picEmail",label:"Email PIC",type:"email",required:!0})}
              ${Ra({name:"password",label:"Password Akun",type:"password",required:!0,autocomplete:"new-password"})}
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Rekening Pembayaran</h2>
              <p class="text-sm text-slate-500">Digunakan untuk transaksi pencairan hasil produksi.</p>
            </div>
            <div class="md:col-span-2">
              ${Ra({name:"rekening",label:"Nomor Rekening & Bank",type:"textarea",required:!0,placeholder:"Contoh: Bank Mandiri 1234567890 a.n. PT Maju Jaya"})}
            </div>
          </div>

          <div>
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Kirim Pengajuan Mitra
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:t})=>{Us();const a=document.querySelector('[data-form="register-mitra"]');a&&a.addEventListener("submit",r=>{r.preventDefault();const n=new FormData(a),s=Object.fromEntries(n.entries()),l=a.querySelector('button[type="submit"]');mt(l,async()=>{try{const i=await h2(s);if(!i.success){Oe({title:"Registrasi gagal",message:i.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Mitra akan dihubungi setelah verifikasi.",type:"success"}),t("/verify-email?email="+encodeURIComponent(s.picEmail||s.companyEmail))}catch(i){Oe({title:"Registrasi gagal",message:i.message??"Terjadi kendala saat mengirim data."})}})})}}}function Ra({name:e,label:t,type:a="text",required:r,autocomplete:n,placeholder:s,accept:l,hint:i}){const d=" *",c="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200";return a==="textarea"?`
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" for="${e}">${t}${d}</label>
        <textarea
          id="${e}"
          name="${e}"
          rows="3"
          required
          ${s?`placeholder="${s}"`:""}
          class="${c} h-28 resize-none"
        ></textarea>
        ${i?`<p class="text-xs text-slate-500">${i}</p>`:""}
      </div>
    `:a==="file"?`
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" for="${e}">${t}${d}</label>
        <input
          id="${e}"
          name="${e}"
          type="file"
          ${l?`accept="${l}"`:""}
          required
          class="block w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-primary-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
        ${i?`<p class="text-xs text-slate-500">${i}</p>`:""}
      </div>
    `:`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${e}">${t}${d}</label>
      <input
        id="${e}"
        name="${e}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${s?`placeholder="${s}"`:""}
        required
        class="${c}"
      />
      ${i?`<p class="text-xs text-slate-500">${i}</p>`:""}
    </div>
  `}function N2(e={}){return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Pengguna Umum</h1>
          <p class="text-sm text-slate-600">Buat akun untuk akses katalog, transaksi, dan informasi terbaru.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-umum">
          ${Ns({name:"email",label:"Email",type:"email",required:!0,autocomplete:"email"})}
          ${Ns({name:"password",label:"Password",type:"password",required:!0,autocomplete:"new-password"})}
          ${Ns({name:"fullName",label:"Nama Lengkap",type:"text",required:!0,autocomplete:"name"})}
          ${Ns({name:"address",label:"Alamat Lengkap",type:"text",required:!0,autocomplete:"street-address"})}
          ${Ns({name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0})}
          ${Ns({name:"nik",label:"NIK (opsional)",type:"text",required:!1})}
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Akun Umum
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:t})=>{Us();const a=document.querySelector('[data-form="register-umum"]');a&&a.addEventListener("submit",r=>{r.preventDefault();const n=new FormData(a),s=Object.fromEntries(n.entries()),l=a.querySelector('button[type="submit"]');mt(l,async()=>{try{const i=await m2(s);if(!i.success){Oe({title:"Registrasi gagal",message:i.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Silakan cek email untuk verifikasi akun.",type:"success"}),t("/verify-email?email="+encodeURIComponent(s.email))}catch(i){Oe({title:"Registrasi gagal",message:i.message??"Terjadi kendala saat mengirim data."})}})})}}}function Ns({name:e,label:t,type:a,required:r,autocomplete:n}){return`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${e}">${t}${r?" *":""}</label>
      <input
        id="${e}"
        name="${e}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${r?"required":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
      />
    </div>
  `}const $2=["GUDEP","KWARAN","KWARCAB","KWARDA","KWARNAS"];async function T2(e={}){let t=[];try{t=await ec()}catch(r){console.error("Error fetching kwarda list:",r),ge({title:"Gagal memuat data",message:"Tidak dapat memuat daftar Kwarda, coba lagi nanti.",type:"error"})}Array.isArray(t)||(t=[]);const a=new Map(t.map(r=>[r.id,r.nama]));return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Anggota</h1>
          <p class="text-sm text-slate-600">Masukkan data lengkap untuk keperluan verifikasi keanggotaan.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-anggota">
          ${Zn({name:"email",label:"Email",type:"email",required:!0,autocomplete:"email"})}
          ${Zn({name:"password",label:"Password",type:"password",required:!0,autocomplete:"new-password"})}
          ${Zn({name:"fullName",label:"Nama Lengkap",type:"text",required:!0,autocomplete:"name"})}
          ${Zn({name:"nip",label:"NIP Pramuka",type:"text",required:!0})}
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="membershipLevel">Tingkat Keanggotaan *</label>
            <select id="membershipLevel" name="membershipLevel" required class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200">
              <option value="">Pilih tingkat</option>
              ${$2.map(r=>`<option value="${r}">${r}</option>`).join("")}
            </select>
          </div>
          ${Zn({name:"address",label:"Alamat Lengkap",type:"text",required:!0,autocomplete:"street-address"})}
          ${Zn({name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0})}
          ${Zn({name:"nik",label:"NIK (opsional)",type:"text",required:!1})}
          <div class="md:col-span-2 flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="kwarda">Pilih Kwarda *</label>
            <select id="kwarda" name="kwarda" required class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200">
              <option value="">Pilih wilayah</option>
              ${Array.isArray(t)?t.map(r=>`<option value="${r.id}">${r.nama}</option>`).join(""):""}
            </select>
          </div>
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Anggota
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:r})=>{Us();const n=document.querySelector('[data-form="register-anggota"]');n&&n.addEventListener("submit",s=>{s.preventDefault();const l=new FormData(n),i=Object.fromEntries(l.entries());i.kwarda&&(i.kwardaName=a.get(i.kwarda)??"");const d=n.querySelector('button[type="submit"]');mt(d,async()=>{try{const c=await f2(i);if(!c.success){Oe({title:"Registrasi gagal",message:c.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Akun Anda menunggu approval dari Kwarda.",type:"success"}),r("/verify-email?email="+encodeURIComponent(i.email))}catch(c){Oe({title:"Registrasi gagal",message:c.message??"Terjadi kendala saat mengirim data."})}})})}}}function Zn({name:e,label:t,type:a,required:r,autocomplete:n}){return`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${e}">${t}${r?" *":""}</label>
      <input
        id="${e}"
        name="${e}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${r?"required":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
      />
    </div>
  `}function E2(e={}){return{html:`
      <section class="mx-auto flex max-w-lg flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <i class="ri-mail-check-line text-2xl"></i>
        </div>
        <h1 class="text-2xl font-semibold text-slate-900">Verifikasi Email</h1>
        <p class="text-sm text-slate-600">Kami telah mengirim email verifikasi ke <span class="font-semibold" id="email-display">${e.searchParams.get("email")||"email@anda.com"}</span>. Silakan cek inbox atau folder spam untuk menyelesaikan proses aktivasi akun.</p>
        <button type="button" class="mx-auto inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2" data-action="resend-email">
          <i class="ri-send-plane-line text-base"></i>
          Kirim ulang email verifikasi
        </button>
        <div class="text-center">
          <a href="/login" class="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-primary-600" data-link>
            <i class="ri-login-box-line text-base"></i>
            Sudah verifikasi? Masuk sekarang
          </a>
        </div>
      </section>
    `,afterRender:({params:t,searchParams:a})=>{const r=document.querySelector('[data-action="resend-email"]');if(!r)return;let s=a.get("email");if(!s){const i=fe.getProfile();s=i==null?void 0:i.email}if(!s){ge({title:"Email tidak ditemukan",message:"Silakan login kembali atau daftar ulang.",type:"error"});return}const l=document.getElementById("email-display");l&&(l.textContent=s),r.addEventListener("click",()=>{mt(r,async()=>{try{await n2(s),ge({title:"Email dikirim ulang",message:"Periksa kotak masuk Anda dalam beberapa menit.",type:"success"})}catch(i){ge({title:"Gagal mengirim ulang email",message:i.message,type:"error"})}})})}}}function j2(e={}){return{html:`
      <section class="mx-auto flex max-w-lg flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <div class="flex items-center gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <i class="ri-timer-line text-xl"></i>
          </div>
          <div>
            <h1 class="text-xl font-semibold text-slate-900">Menunggu Verifikasi</h1>
            <p class="text-sm text-slate-600">Tim kami sedang meninjau permohonan akun Anda.</p>
          </div>
        </div>
        <ul class="space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          <li class="flex items-start gap-3">
            <i class="ri-check-line mt-1 text-base text-primary-500"></i>
            Data Anda telah diterima dan dalam proses validasi.
          </li>
          <li class="flex items-start gap-3">
            <i class="ri-check-line mt-1 text-base text-primary-500"></i>
            Pastikan nomor kontak aktif untuk verifikasi lanjutan.
          </li>
          <li class="flex items-start gap-3">
            <i class="ri-check-line mt-1 text-base text-primary-500"></i>
            Anda akan mendapatkan notifikasi via email setelah disetujui.
          </li>
        </ul>
        
        <button type="button" class="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2" data-action="refresh-status">
          <i class="ri-refresh-line text-base"></i>
          Cek status terbaru
        </button>
        <div class="text-center">
          <button type="button" data-action="logout-now" class="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-primary-600">
            <i class="ri-logout-circle-line text-base"></i>
            Keluar dari akun
          </button>
        </div>
      </section>
    `,afterRender:()=>{const t=document.querySelector('[data-action="refresh-status"]');t&&t.addEventListener("click",()=>{mt(t,async()=>{try{const a=fe.getProfile(),r=a==null?void 0:a.email;if(!r)throw new Error("Email tidak ditemukan. Silakan login kembali.");const n=await s2(r);if(!n.success)throw new Error(n.error??"Tidak dapat memeriksa status akun.");const s=n.data??{};if(s.approved){ge({title:"Akun aktif",message:"Status Anda sudah aktif. Anda akan diarahkan ke dashboard.",type:"success"}),setTimeout(()=>{window.location.href="/dashboard"},1200);return}Oe({title:"Status Akun",message:s.message??"Akun Anda belum aktif. Silakan tunggu persetujuan dari administrator.",actions:[{label:"Tutup",type:"default"}]})}catch(a){Oe({title:"Gagal memeriksa status",message:a.message??"Terjadi kesalahan saat memeriksa status akun."})}})})}}}function C2(e={}){return{html:`
      <section class="mx-auto flex max-w-md flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2 text-center">
          <h1 class="text-2xl font-semibold text-slate-900">Reset Password</h1>
          <p class="text-sm text-slate-600">Masukkan email terdaftar untuk menerima tautan reset password.</p>
        </header>
        <form class="flex flex-col gap-4" data-form="forgot-password">
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="email">Email</label>
            <input id="email" name="email" type="email" required autocomplete="email" placeholder="nama@domain.com" class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" />
          </div>
          <button type="submit" class="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
            Kirim tautan reset
          </button>
        </form>
      </section>
    `,afterRender:()=>{const t=document.querySelector('[data-form="forgot-password"]');t&&t.addEventListener("submit",a=>{a.preventDefault();const r=new FormData(t),n=Object.fromEntries(r.entries()),s=t.querySelector('button[type="submit"]');mt(s,async()=>{var l;try{const i=(n.email??"").trim();if(!i)throw new Error("Email wajib diisi.");const d=await Kf(i);if(!d.success)throw new Error(d.error??"Tidak dapat mengirim link reset password.");Oe({title:"Cek Email",message:((l=d.data)==null?void 0:l.message)??"Kami telah mengirimkan tautan reset password. Silakan cek kotak masuk atau folder spam.",actions:[{label:"Tutup",type:"default"}]}),t.reset()}catch(i){Oe({title:"Permintaan gagal",message:i.message??"Tidak dapat memproses permintaan reset."})}})})}}}const q2=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function M2(e={}){const a=((e==null?void 0:e.searchParams)instanceof URLSearchParams?e.searchParams:new URLSearchParams(window.location.search)).get("token")??"",r=!!a;return{html:`
      <section class="mx-auto flex max-w-md flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <div class="space-y-2 text-center">
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <i class="ri-lock-password-line text-2xl"></i>
          </div>
          <h1 class="text-2xl font-semibold text-slate-900">Reset Password</h1>
          <p class="text-sm text-slate-600">${r?"Masukkan password baru yang kuat untuk akun Anda.":"Permintaan reset password tidak valid. Silakan kirim ulang tautan melalui formulir yang tersedia."}</p>
        </div>
        <form class="flex flex-col gap-4" data-form="reset-password">
          <input type="hidden" name="token" value="${q2(a)}" />
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="password">Password baru</label>
            <input id="password" name="password" type="password" autocomplete="new-password" placeholder="Minimal 8 karakter" class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" ${r?"":"disabled"} required />
          </div>
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="confirm_password">Konfirmasi password</label>
            <input id="confirm_password" name="confirm_password" type="password" autocomplete="new-password" placeholder="Ketik ulang password" class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200" ${r?"":"disabled"} required />
          </div>
          <button type="submit" class="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2" ${r?"":"disabled"}>
            Reset password
          </button>
        </form>
        <p class="text-center text-xs text-slate-400">
          Tidak menerima email?
          <a href="/forgot-password" data-link class="font-semibold text-primary-600 hover:text-primary-500">Kirim ulang tautan reset</a>
        </p>
      </section>
    `,afterRender:()=>{const s=document.querySelector('[data-form="reset-password"]');if(!s)return;const l=s.querySelector('button[type="submit"]');if(!r){Oe({title:"Token tidak tersedia",message:"Link reset password tidak valid atau telah kedaluwarsa. Silakan kirim ulang permintaan melalui halaman reset password."}),l==null||l.setAttribute("disabled","disabled");return}s.addEventListener("submit",i=>{var f,h;i.preventDefault();const d=(((f=s.elements.password)==null?void 0:f.value)??"").trim(),c=(((h=s.elements.confirm_password)==null?void 0:h.value)??"").trim();mt(l,async()=>{var y;try{if(d.length<8)throw new Error("Password minimal 8 karakter.");if(d!==c)throw new Error("Password dan konfirmasi tidak cocok.");const p=await t2(a,d);if(!p.success)throw new Error(p.error??"Gagal mereset password.");ge({title:"Password berhasil diperbarui",message:((y=p.data)==null?void 0:y.message)??"Anda bisa masuk menggunakan password baru Anda.",type:"success"}),s.reset(),setTimeout(()=>{window.location.href="/login"},1500)}catch(p){Oe({title:"Reset gagal",message:p.message??"Tidak dapat memproses reset password."})}})})}}}function I2(e={}){return{html:`
      <section class="mx-auto flex max-w-lg flex-col items-center gap-6 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl">
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
          <i class="ri-error-warning-line text-2xl"></i>
        </div>
        <h1 class="text-2xl font-semibold text-slate-900">Halaman tidak ditemukan</h1>
        <p class="text-sm text-slate-600">URL yang Anda akses tidak tersedia atau telah dipindahkan.</p>
        <a href="/login" data-link class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
          <i class="ri-arrow-left-line text-base"></i>
          Kembali ke Login
        </a>
      </section>
    `}}function tc(e){const t=(e.categories??[]).slice(0,3),a=e.thumbnail||e.image||"/dummy/products/seragam.svg",r=e.slug?`/product/${e.slug}`:"#",n=Wd(e);return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <a href="${r}" data-link class="relative block h-48 w-full overflow-hidden bg-slate-100">
        <img src="${a}" alt="${e.name}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
      </a>
      <div class="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Produk</p>
          <h3 class="text-xl font-semibold text-slate-900">${e.name}</h3>
        </div>
        <div class="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-500">
          ${t.length?t.map(s=>`<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">${s}</span>`).join(""):'<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">- Belum ada kategori</span>'}
        </div>
        <p class="text-2xl font-bold text-primary-600">${Vd(n)}</p>
        <a href="${r}" data-link class="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Lihat detail
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function D2(e={}){const t=new URLSearchParams;Object.entries(e).forEach(([r,n])=>{n==null||n===""||t.set(r,String(n))});const a=t.toString();return a?`?${a}`:""}async function ac(e={}){const{response:t,payload:a}=await Te(`/categories${D2(e)}`,{method:"GET"});if(!t.ok)throw new Error(a.message??"Gagal memuat daftar kategori.");return a.data??{items:[],meta:{}}}const R2="product",Do="product_mitra",Wf=new Set(["admin_kga","super_admin"]);function cs(e){return e?e.toString().toLowerCase():typeof fe.getRole=="function"?(fe.getRole()??"anggota").toString().toLowerCase():"anggota"}function F2(e){const t=(e??"").toString().toLowerCase();return t==="mitra"||Wf.has(t)}function nl(e,t){const a=cs(e);return(t??"").toString().toLowerCase()===Do||a==="mitra"?"mitra":a==="umum"?"umum":a==="anggota"?"anggota":null}function Ii(e,t){const a=cs(e);return(t??"").toString().toLowerCase()===Do&&F2(a)||a==="mitra"?Do:Wf.has(a)?null:R2}function O2(e={}){return{html:`
      <section class="space-y-10">
        <header class="flex flex-col gap-6 rounded-3xl bg-white p-8 shadow-xl">
          <div class="flex flex-col gap-2">
            <p class="text-sm font-medium uppercase tracking-wide text-primary-600">Katalog Produk</p>
            <h1 class="text-3xl font-semibold text-slate-900">Produk Nasional Anggota Pramuka</h1>
            <p class="text-sm text-slate-600">Akses katalog resmi dari berbagai Kwarda dan mitra terverifikasi.</p>
          </div>
          <form class="flex flex-col gap-3 md:flex-row md:items-center" data-product-search>
            <div class="flex-1">
              <input
                type="search"
                name="q"
                placeholder="Cari produk, kategori, atau tag..."
                class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>
            <button
              type="submit"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
            >
              <i class="ri-search-line text-base"></i>
              Cari produk
            </button>
          </form>
        </header>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-slate-900">Kategori Populer</h2>
            <a href="/categories" data-link class="text-sm font-medium text-primary-600 hover:text-primary-500">
              Lihat semua
            </a>
          </div>
          <div class="grid gap-4 md:grid-cols-3" data-category-chips>
            ${U2(3)}
          </div>
        </section>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-slate-900">Semua Produk</h2>
            <span class="text-sm text-slate-500"></span>
          </div>
          <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-product-grid>
            ${B2(6)}
          </div>
        </section>
      </section>
    `,afterRender:async({searchParams:t,navigate:a})=>{const r=document.querySelector("[data-product-search]");r&&r.addEventListener("submit",c=>{c.preventDefault();const h=(new FormData(r).get("q")??"").toString().trim(),y=r.querySelector('button[type="submit"]');mt(y,async()=>{await un(300),h&&a(`/product/search?q=${encodeURIComponent(h)}`)})});const n=document.querySelector("[data-category-chips]"),s=document.querySelector("[data-product-grid]"),l=cs(),i=((t==null?void 0:t.get("taxonomy"))??"").toString().trim(),d=Ii(l,i);try{const[c,f]=await Promise.all([ac(z2(d)),os(G2(l,d))]),h=Array.isArray(c==null?void 0:c.items)?c.items:[];let y=Array.isArray(f==null?void 0:f.items)?f.items:[];if(y.length===0&&l==="mitra"){const p=await os({type:"mitra",taxonomy:"product_mitra",per_page:24});y=Array.isArray(p==null?void 0:p.items)?p.items:y}H2(n,h),K2(s,y)}catch(c){console.error("[productsPage] Failed to load products or categories",c),n&&(n.innerHTML='<div class="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">Kategori tidak dapat dimuat.</div>'),s&&(s.innerHTML='<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Gagal memuat produk. Silakan coba lagi nanti.</div>')}}}}function B2(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-80"></div>').join("")}function U2(e){return Array.from({length:e}).map(()=>`
        <div class="skeleton h-24"></div>
      `).join("")}function H2(e,t){if(e){if(!t.length){e.innerHTML='<div class="text-sm text-slate-500">Belum ada kategori.</div>';return}e.innerHTML=t.map(a=>{const r=a.taxonomy?`?taxonomy=${encodeURIComponent(a.taxonomy)}`:"";return`
          <a
            href="/product-category/${a.slug}${r}"
            data-link
            class="group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4 transition hover:border-primary-200 hover:shadow-md"
          >
            <div class="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100">
              <img src="${a.image||"https://gerakin.id/media/1.png"}" alt="${a.name}" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="flex-1">
              <p class="text-sm font-semibold text-slate-900">${a.name}</p>
              <p class="text-xs text-slate-500">${a.description||"Deskripsi belum tersedia."}</p>
            </div>
            <i class="ri-arrow-right-line text-lg text-slate-400 transition group-hover:text-primary-500"></i>
          </a>
        `}).join("")}}function K2(e,t){if(e){if(!t.length){e.innerHTML='<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Belum ada produk dalam katalog.</div>';return}e.innerHTML=t.map(a=>tc(a)).join("")}}function G2(e,t){const a={search:"",per_page:24};t&&(a.taxonomy=t);const r=nl(e,t);r&&(a.type=r),e==="mitra"&&!a.type&&(a.type="mitra");const n=W2();return n&&["anggota","admin_kwarda"].includes(e)&&(a.kwarda_id=n),a}function z2(e){const t={per_page:6};return e&&(t.taxonomy=e),t}function W2(){if(typeof fe.getKwarda=="function"){const e=fe.getKwarda();return(e==null?void 0:e.id)??null}return null}function Fr(e=[]){if(!Array.isArray(e)||e.length===0)return"";const t=e.length-1;return`
    <nav class="text-sm text-slate-500" aria-label="Breadcrumb">
      <ol class="flex flex-wrap items-center gap-2">
        ${e.map((a,r)=>{const n=r===t,s=a.label??"";return s?n||!a.href?`<li class="flex items-center gap-2">
                <span class="font-medium text-slate-700">${s}</span>
              </li>`:`<li class="flex items-center gap-2">
              <a href="${a.href}" data-link class="text-slate-500 transition hover:text-primary-600">${s}</a>
              <i class="ri-arrow-right-s-line text-xs text-slate-400"></i>
            </li>`:""}).join("")}
      </ol>
    </nav>
  `}const Vf="pramuka-app:cart";function V2(e={}){return{html:`
      <section class="space-y-8" data-product-detail>
        <div class="skeleton h-8 w-48"></div>
        <div class="grid gap-8 lg:grid-cols-[2fr_3fr]">
          <div class="skeleton h-80 w-full rounded-3xl"></div>
          <div class="space-y-4">
            <div class="skeleton h-10 w-full"></div>
            <div class="skeleton h-28 w-full"></div>
            <div class="skeleton h-24 w-full"></div>
          </div>
        </div>
      </section>
    `,afterRender:async({params:t,navigate:a,auth:r})=>{const n=t==null?void 0:t.slug;if(!n){Oe({title:"Produk tidak ditemukan",message:"Slug produk tidak valid."}),a("/products");return}const s=typeof(r==null?void 0:r.getRole)=="function"?r.getRole():cs(),l=Ii(s,""),i=nl(s,l),d=await os(J2(n,l,i)),c=((d==null?void 0:d.items)??[]).find(M=>M.slug===n)??null;if(!c){Oe({title:"Produk tidak ditemukan",message:"Data produk mungkin telah dihapus."}),a("/products");return}const f=Array.isArray(c.categories)?c.categories:[],h=Array.isArray(c.categoryPaths)?c.categoryPaths:[],y=h.length?h:f,p=y.map($u),w=y[0]??null,b=p.length?p.slice(0,3).join(", "):"Belum ditentukan",_=Wd(c,{role:s}),S=Y2(s,c),A=p.slice(0,3).map(M=>`<span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">${M}</span>`).join(""),L=Jf(s),k=tx(L,c.type),I=document.querySelector("[data-product-detail]");if(!I)return;const j=[{label:"Beranda",href:"/"},{label:"Katalog Produk",href:"/products"}];w&&j.push({label:$u(w)}),j.push({label:c.name}),I.innerHTML=`
        ${Fr(j)}

        <div class="grid gap-10 lg:grid-cols-[2fr_1.8fr]">
          <div class="space-y-4">
            <div class="overflow-hidden rounded-3xl bg-slate-100">
              <img src="${c.thumbnail||c.image||"/dummy/products/seragam.svg"}" alt="${c.name}" class="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>

          <div class="space-y-6">
            <div class="flex flex-col gap-2">
              <span class="inline-flex w-fit items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600">
                ${c.stockStatus??"Status tidak tersedia"}
              </span>
              <h1 class="text-3xl font-semibold text-slate-900">${c.name}</h1>
              <div class="flex flex-wrap gap-2">${A||'<span class="text-xs text-slate-400">- Kategori belum tersedia</span>'}</div>
            </div>

            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div class="space-y-2">
                <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">${S}</p>
                <p class="text-3xl font-semibold text-primary-600">${Vd(_)}</p>
              </div>

              <dl class="mt-6 space-y-3 text-sm text-slate-600">
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-slate-500">SKU</dt>
                  <dd class="font-semibold text-slate-900">${c.sku||"Belum tersedia"}</dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-slate-500">Kategori</dt>
                  <dd class="font-semibold text-slate-900">${b}</dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-slate-500">Status</dt>
                  <dd class="font-semibold text-slate-900">${c.status??"Draft"}</dd>
                </div>
              </dl>

              ${k?`<div class="mt-6 flex flex-wrap items-center gap-3">
                      <div class="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">
                        <button
                          type="button"
                          class="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-lg text-slate-600 transition hover:bg-slate-100"
                          data-action="decrease-qty"
                        >
                          <i class="ri-subtract-line"></i>
                        </button>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          inputmode="numeric"
                          class="h-10 w-20 rounded-2xl border border-slate-200 px-3 text-center text-sm font-semibold text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                          data-product-quantity-input
                          value="1"
                        />
                        <button
                          type="button"
                          class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-600 text-lg text-white transition hover:bg-primary-500"
                          data-action="increase-qty"
                        >
                          <i class="ri-add-line"></i>
                        </button>
                      </div>
                      <button
                        type="button"
                        class="flex flex-1 min-w-[188px] items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
                        data-action="add-to-cart"
                      >
                        <i class="ri-shopping-cart-2-line text-base"></i>
                        Tambahkan ke keranjang
                      </button>
                    </div>`:""}
            </div>
          </div>
        </div>
        <div class="space-y-3">
          <h2 class="text-lg font-semibold text-slate-900">Deskripsi</h2>
          ${Array.isArray(c.description)?c.description.map(M=>`<p class="text-sm text-slate-600">${M}</p>`).join(""):`<p class="text-sm text-slate-600">${c.description??"Deskripsi belum tersedia."}</p>`}
        </div>
      `;const W=I.querySelector("[data-product-quantity-input]"),F=I.querySelector('[data-action="decrease-qty"]'),q=I.querySelector('[data-action="increase-qty"]');let J=1;function P(M){const D=Number.parseInt(M,10),Q=Number.isInteger(D)&&D>=1?D:1;return J=Q,W&&(W.value=Q),Q}F==null||F.addEventListener("click",M=>{M.preventDefault(),P(J-1)}),q==null||q.addEventListener("click",M=>{M.preventDefault(),P(J+1)}),W==null||W.addEventListener("change",M=>{P(M.target.value)});const C=I.querySelector('[data-action="add-to-cart"]');C&&C.addEventListener("click",()=>{const M=P((W==null?void 0:W.value)??J),D={id:c.id,slug:c.slug,name:c.name,price:_,image:c.thumbnail||c.image||"/dummy/products/seragam.svg",quantity:M,categories:f,categoryLabels:y,type:c.type},Q=Q2(D);ex(Q,a)})}}}function J2(e,t,a){const r={search:e,per_page:5};if(t&&(r.taxonomy=t),a&&(r.type=a),!a){const n=typeof(Auth==null?void 0:Auth.getRole)=="function"?Auth.getRole():null;n&&n.toLowerCase()==="mitra"&&(r.type="mitra",r.taxonomy=r.taxonomy??"product_mitra")}return r}function Y2(e,t){const a=(e??"").toString().toLowerCase();return["mitra","admin_kga","super_admin"].includes(a)||(t==null?void 0:t.type)==="mitra"?"Harga Mitra":["anggota","admin_kwarda"].includes(a)?"Harga Kwarda":"Harga"}function X2(){if(typeof window>"u")return{items:[]};try{return JSON.parse(window.localStorage.getItem(Vf))??{items:[]}}catch{return{items:[]}}}function Z2(e){typeof window>"u"||window.localStorage.setItem(Vf,JSON.stringify(e))}function Q2(e){const t=X2(),a=t.items.find(n=>n.id===e.id);let r;return a?(a.quantity=Math.max(1,a.quantity+e.quantity),r={...a}):(t.items.push({...e}),r={...e}),Z2(t),r}function ex(e,t){if(!e)return;const a=e.image||"/dummy/products/seragam.svg";Oe({message:`
      <div class="flex items-start gap-4">
        <div class="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
          <img src="${a}" alt="${e.name}" class="h-full w-full object-cover" loading="lazy" />
        </div>
        <div class="flex-1 space-y-1">
          <p class="text-base font-semibold text-slate-900">${e.name}</p>
          <p class="text-sm text-slate-500">Produk telah ditambahkan ke keranjang (${e.quantity??1}x).</p>
        </div>
      </div>
    `,confirmLabel:'<i class="ri-shopping-cart-2-line text-base"></i><span class="ml-2">Lihat Keranjang</span>',cancelLabel:'<i class="ri-refresh-line text-base"></i><span class="ml-2">Beli Lagi</span>',showIcon:!1,onConfirm:()=>{typeof t=="function"&&t("/keranjang")}})}function Jf(e){const t=(e??"").toString().toLowerCase();return t==="member"?"anggota":t}function tx(e,t){const a=Jf(e),r=(t??"").toLowerCase();return new Set(["anggota","mitra","umum"]).has(a)?r?a===r:!0:!1}function $u(e=""){const t=e.split(">").map(r=>ax(r.trim())).filter(Boolean);return t.length===0?"":t.join(' <i class="ri-arrow-right-s-line text-xs text-slate-400"></i> ')}function ax(e=""){return e.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rx(e={}){return{html:`
      <section class="space-y-10" data-product-category>
        <div class="skeleton h-8 w-64"></div>
        <div class="skeleton h-40 w-full rounded-3xl"></div>
        <div class="skeleton h-80 w-full rounded-3xl"></div>
      </section>
    `,afterRender:async({params:t,searchParams:a,navigate:r})=>{const n=t==null?void 0:t.slug;if(!n){Oe({title:"Kategori tidak ditemukan",message:"Slug kategori produk tidak valid."}),r("/products");return}let s;try{const c=cs(),f=((a==null?void 0:a.get("taxonomy"))??"").toString().trim(),h=Ii(c,f);console.log("[productCategoryPage] fetch params",{slug:n,role:c,taxonomy:h});const y=nl(c,h);s=await eu(n,Tu({taxonomy:h,type:y})),(!(s!=null&&s.items)||s.items.length===0)&&c==="mitra"&&(s=await eu(n,Tu({taxonomy:"product_mitra",type:"mitra"})))}catch(c){Oe({title:"Kategori tidak ditemukan",message:(c==null?void 0:c.message)??"Kategori belum tersedia."}),r("/categories");return}const l=(s==null?void 0:s.category)??null;if(!l){Oe({title:"Kategori tidak ditemukan",message:"Kategori tidak tersedia."}),r("/categories");return}const i=Array.isArray(s==null?void 0:s.items)?s.items:[],d=document.querySelector("[data-product-category]");d&&(d.innerHTML=`
        ${Fr([{label:"Beranda",href:"/"},{label:"Katalog Produk",href:"/products"},{label:l.name}])}

        <header class="grid gap-6 rounded-3xl bg-white p-8 shadow-xl lg:grid-cols-[1.6fr_1fr]">
          <div class="space-y-4">
            <h1 class="text-3xl font-semibold text-slate-900">${l.name}</h1>
            <p class="text-sm text-slate-600">${l.description}</p>
            <div class="flex flex-wrap gap-2">
              ${i.slice(0,4).map(c=>{var f;return`<span class="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">#${((f=c.tags)==null?void 0:f[0])??"produk"}</span>`}).join("")}
            </div>
          </div>
          <div class="overflow-hidden rounded-3xl bg-slate-100">
            <img src="${l.image??l.thumbnail??"https://gerakin.id/media/11.png"}" alt="${l.name}" class="h-full w-full object-cover" loading="lazy" />
          </div>
        </header>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold text-slate-900">Produk dalam kategori ini</h2>
            <a href="/products" data-link class="text-sm font-medium text-primary-600 hover:text-primary-500">Kembali ke katalog</a>
          </div>
            ${i.length?`<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    ${i.map(c=>tc(c)).join("")}
                </div>`:`<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Belum ada produk pada kategori ini.
                </div>`}
        </section>

      `)}}}function Tu({taxonomy:e,type:t}={}){const a={per_page:24};return e&&(a.taxonomy=e),!t&&e==="product_mitra"&&(t="mitra"),t&&(a.type=t),a}function nx(e={}){return{html:`
      <section class="space-y-8" data-categories>
        <div class="skeleton h-8 w-48"></div>
        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          ${sx(6)}
        </div>
      </section>
    `,afterRender:async({searchParams:t})=>{const a=document.querySelector("[data-categories]");if(a)try{const r=cs(),n=((t==null?void 0:t.get("taxonomy"))??"").toString().trim(),s=Ii(r,n),l=await ac(dx(s)),i=Array.isArray(l==null?void 0:l.items)?l.items:[];a.innerHTML=ix(i)}catch(r){console.error("[categoriesPage] Failed to load categories",r),a.innerHTML=lx()}}}}function sx(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-72"></div>').join("")}function ix(e){const t=e.length?e.map(a=>ox(a)).join(""):`<div class="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Belum ada kategori tersedia untuk ditampilkan.
      </div>`;return`
    ${Fr([{label:"Beranda",href:"/"},{label:"Kategori Produk"}])}
    <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      ${t}
    </section>
  `}function ox(e){const t=e.thumbnail||"https://gerakin.id/media/1.png",a=e.description||"Deskripsi belum tersedia.",r=e.name||"Kategori",n=e.slug||"#",s=e.taxonomy?`?taxonomy=${encodeURIComponent(e.taxonomy)}`:"";return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div class="h-40 w-full overflow-hidden bg-slate-100">
        <img src="${t}" alt="${r}" class="h-full w-full object-cover" loading="lazy" />
      </div>
      <div class="flex flex-1 flex-col gap-3 p-6">
        <h2 class="text-lg font-semibold text-slate-900">${r}</h2>
        <p class="flex-1 text-sm text-slate-600">${a}</p>
        <a href="/product-category/${n}${s}" data-link class="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Lihat produk
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function lx(){return`
    ${Fr([{label:"Beranda",href:"/"},{label:"Kategori Produk"}])}
    <section class="rounded-3xl border border-dashed border-red-200 bg-red-50 p-8 text-center text-sm font-semibold text-red-700">
      Gagal memuat kategori. Silakan coba lagi nanti.
    </section>
  `}function dx(e){const t={per_page:24};return e&&(t.taxonomy=e),t}function cx(e={}){return e.searchParams??new URLSearchParams,{html:`
      <section class="space-y-8" data-product-search-result>
        <div class="skeleton h-8 w-64"></div>
        <div class="skeleton h-32 w-full rounded-3xl"></div>
      </section>
    `,afterRender:async({searchParams:t,navigate:a})=>{const r=(t.get("q")??"").toString().trim();if(!r){a("/products");return}const n=document.querySelector("[data-product-search-result]");if(!n)return;const s=cs(),l=((t==null?void 0:t.get("taxonomy"))??"").toString().trim(),i=Ii(s,l);console.log("[productSearchPage] query params",{currentQuery:r,role:s,taxonomy:i});try{const[d,c]=await Promise.all([os(fx(r,i,s)),ac(mx(i))]);let f=Array.isArray(d==null?void 0:d.items)?d.items:[];if(f.length===0&&s==="mitra"){const y=await os({search:r,taxonomy:"product_mitra",type:"mitra",per_page:24});f=Array.isArray(y==null?void 0:y.items)?y.items:f}const h=Array.isArray(c==null?void 0:c.items)?c.items:[];console.log("[productSearchPage] search result counts",{resultList:f.length,categoryList:h.length}),n.innerHTML=ux(f,h,r)}catch(d){console.error("[productSearchPage] Failed to fetch search results",d),n.innerHTML=px(r)}}}}function ux(e,t,a){const r=Yf(a);return`
    ${Fr([{label:"Beranda",href:"/"},{label:"Katalog Produk",href:"/products"},{label:`Pencarian: ${r}`}])}

    <header class="rounded-3xl bg-white px-6 py-6 shadow-sm">
      <h1 class="text-2xl font-semibold text-slate-900">Hasil pencarian produk</h1>
      <p class="mt-2 text-sm text-slate-600">Menampilkan ${e.length} hasil untuk kata kunci "<span class="font-semibold text-primary-600">${r}</span>".</p>
    </header>

    ${e.length?`<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            ${e.map(n=>tc(n)).join("")}
          </div>`:`<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center">
            <p class="text-base font-semibold text-slate-700">Tidak menemukan produk yang cocok.</p>
            <p class="mt-2 text-sm text-slate-500">Coba gunakan kata kunci lain atau telusuri kategori populer di bawah ini.</p>
          </div>`}

    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-slate-900">Kategori rekomendasi</h2>
      </div>
      <div class="flex flex-wrap gap-3">
        ${t.length?t.map(n=>{const s=n.taxonomy?`?taxonomy=${encodeURIComponent(n.taxonomy)}`:"";return`
                      <a href="/product-category/${n.slug}${s}" data-link class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
                        <i class="ri-layout-grid-line"></i>
                        ${n.name}
                      </a>
                    `}).join(""):'<span class="text-sm text-slate-500">Belum ada kategori rekomendasi.</span>'}
      </div>
    </section>
  `}function px(e){return`
    <header class="rounded-3xl bg-white px-6 py-6 shadow-sm">
      <h1 class="text-2xl font-semibold text-slate-900">Hasil pencarian produk</h1>
      <p class="mt-2 text-sm text-slate-600">Tidak dapat memproses pencarian untuk "<span class="font-semibold text-primary-600">${Yf(e)}</span>". Silakan coba lagi nanti.</p>
    </header>
    <div class="rounded-3xl border border-red-200 bg-red-50 p-10 text-center text-sm font-semibold text-red-700">
      Gagal memuat hasil pencarian. Silakan coba lagi dalam beberapa saat.
    </div>
  `}function fx(e,t,a){const r={search:e,per_page:24};t&&(r.taxonomy=t);const n=nl(a,t);return n?r.type=n:a==="mitra"&&(r.type="mitra"),r}function mx(e){const t={per_page:6};return e&&(t.taxonomy=e),t}function Yf(e){return e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[t]??t)}function Xf(e={}){const t=new URLSearchParams;Object.entries(e).forEach(([r,n])=>{n==null||n===""||t.set(r,String(n))});const a=t.toString();return a?`?${a}`:""}async function hx(e={}){const{response:t,payload:a}=await Te(`/topics${Xf(e)}`,{method:"GET"});if(!t.ok)throw new Error(a.message??"Gagal memuat topik.");return a.data??{items:[],meta:{}}}async function gx(e,t={}){const a=`/topics/${encodeURIComponent(e)}/posts${Xf(t)}`,{response:r,payload:n}=await Te(a,{method:"GET"});if(!r.ok)throw new Error(n.message??"Gagal memuat artikel topik.");return n.data??{topic:null,posts:[],meta:{}}}function bx(e={}){return{html:`
      <section class="space-y-8" data-topics>
        <div class="skeleton h-8 w-48"></div>
        <div class="grid gap-6 md:grid-cols-2">
          ${xx(4)}
        </div>
      </section>
    `,afterRender:async()=>{const t=document.querySelector("[data-topics]");if(t)try{const{items:a=[]}=await hx({per_page:12});t.innerHTML=yx(Array.isArray(a)?a:[])}catch(a){console.error("[topicsPage] Failed to load topics",a),t.innerHTML=wx()}}}}function xx(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-72"></div>').join("")}function yx(e){const t=e.length?e.map(a=>vx(a)).join(""):`<div class="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Belum ada topik untuk ditampilkan.
      </div>`;return`
    ${Fr([{label:"Beranda",href:"/"},{label:"Topik Artikel"}])}
    <section class="grid gap-6 md:grid-cols-2">
      ${t}
    </section>
  `}function vx(e){const t=e.thumbnail||"https://gerakin.id/media/11.png",a=e.name||"Topik",r=e.description||"Deskripsi belum tersedia.",n=e.slug||"#";return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div class="h-40 w-full overflow-hidden bg-slate-100">
        <img src="${t}" alt="${a}" class="h-full w-full object-cover" loading="lazy" />
      </div>
      <div class="flex flex-1 flex-col gap-3 p-6">
        <h2 class="text-lg font-semibold text-slate-900">${a}</h2>
        <p class="flex-1 text-sm text-slate-600">${r}</p>
        <a href="/topik/${n}" data-link class="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Jelajahi topik
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function wx(){return`
    ${Fr([{label:"Beranda",href:"/"},{label:"Topik Artikel"}])}
    <section class="rounded-3xl border border-dashed border-red-200 bg-red-50 p-8 text-center text-sm font-semibold text-red-700">
      Gagal memuat topik. Silakan coba lagi nanti.
    </section>
  `}function rc(e,{topicLabel:t}={}){const a=e.image??"/dummy/articles/marketplace.svg",r=`/informasi/${e.slug}`;return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <a href="${r}" data-link class="relative block h-44 w-full overflow-hidden bg-slate-100">
        <img src="${a}" alt="${e.title}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
        <span class="sr-only">Baca ${e.title}</span>
      </a>
      <div class="flex flex-1 flex-col gap-4 p-6">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          ${t?`<span class="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500">${t}</span>`:""}
          <span>${kx(e.publishedAt)}</span>
          ${e.readTime?`<span>&bull; ${e.readTime}</span>`:""}
        </div>
        <h3 class="text-lg font-semibold text-slate-900">
          <a href="${r}" data-link class="text-slate-900 transition hover:text-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white">
            ${e.title}
          </a>
        </h3>
        <p class="flex-1 text-sm text-slate-600">${e.excerpt}</p>
        <a href="${r}" data-link class="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Baca artikel
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function kx(e){return e?new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(e)):""}function Sx(e={}){return{html:`
      <section class="space-y-8" data-topic-detail>
        <div class="skeleton h-8 w-56"></div>
        <div class="skeleton h-36 w-full rounded-3xl"></div>
        <div class="skeleton h-72 w-full rounded-3xl"></div>
      </section>
    `,afterRender:async({params:t,navigate:a})=>{const r=t==null?void 0:t.slug;if(!r){Oe({title:"Topik tidak ditemukan",message:"Slug topik tidak valid."}),a("/topik");return}let n;try{n=await gx(r)}catch(f){Oe({title:"Topik tidak ditemukan",message:(f==null?void 0:f.message)??"Topik belum tersedia."}),a("/topik");return}const s=(n==null?void 0:n.topic)??null;if(!s){Oe({title:"Topik tidak ditemukan",message:"Topik belum tersedia."}),a("/topik");return}const l=Array.isArray(n==null?void 0:n.posts)?n.posts:[],i=(n==null?void 0:n.meta)??{},d=typeof i.total<"u"&&Number.isFinite(Number(i.total))?Number(i.total):l.length,c=document.querySelector("[data-topic-detail]");c&&(c.innerHTML=`
        ${Fr([{label:"Beranda",href:"/"},{label:"Topik Artikel",href:"/topik"},{label:s.name}])}

        <header class="grid gap-6 rounded-3xl bg-white p-8 shadow-xl lg:grid-cols-[1.4fr_1fr]">
          <div class="space-y-4">
            <h1 class="text-3xl font-semibold text-slate-900">${s.name}</h1>
            <p class="text-sm text-slate-600">${s.description}</p>
          </div>
          <div class="overflow-hidden rounded-3xl bg-slate-100">
            <img src="${s.image??"https://gerakin.id/media/11.png"}" alt="${s.name}" class="h-full w-full object-cover" loading="lazy" />
          </div>
        </header>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold text-slate-900">Artikel pada topik ini</h2>
            <div class="flex items-center gap-4">
              <p class="text-sm text-slate-500">Menampilkan ${d} informasi</p>
              <a href="/informasi" data-link class="text-sm font-medium text-primary-600 hover:text-primary-500">Lihat semua artikel</a>
            </div>
          </div>
          ${l.length?`<div class="grid gap-6 md:grid-cols-2">
                  ${l.map(f=>rc(f,{topicLabel:s.name})).join("")}
                </div>`:`<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Belum ada artikel yang dipublikasikan untuk topik ini.
                </div>`}
        </section>

      `)}}}function Lx(e={}){return{html:`
      <section class="space-y-8" data-informasi>
        <div class="skeleton h-8 w-56"></div>
        <div class="skeleton h-40 w-full rounded-3xl"></div>
        <div class="grid gap-6 md:grid-cols-2">
          ${_x(4)}
        </div>
      </section>
    `,afterRender:async()=>{const[t,a]=await Promise.all([_f(),Xh()]),r=document.querySelector("[data-informasi]");if(!r)return;const n=new Map(a.map(s=>[s.slug,s.name]));r.innerHTML=`
        ${Fr([{label:"Beranda",href:"/"},{label:"Informasi Publik"}])}

        <header class="rounded-3xl bg-white p-8 shadow-xl">
          <p class="text-sm font-medium uppercase tracking-wide text-primary-600">Informasi</p>
          <h1 class="mt-2 text-3xl font-semibold text-slate-900">Artikel & Berita Publik</h1>
          <p class="mt-3 text-sm text-slate-600">Update program nasional, panduan registrasi, dan informasi lain yang relevan untuk seluruh anggota.</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${a.map(s=>`
                  <a href="/topik/${s.slug}" data-link class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
                    <i class="ri-hashtag"></i>
                    ${s.name}
                  </a>
                `).join("")}
          </div>
        </header>

        <section class="grid gap-6 md:grid-cols-2">
          ${t.map(s=>rc(s,{topicLabel:n.get(s.topicSlug)})).join("")}
        </section>
      `}}}function _x(e){return Array.from({length:e}).map(()=>'<div class="skeleton h-72"></div>').join("")}const Ax=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"});function Px(e={}){return{html:`
      <article class="space-y-8" data-article-detail>
        <div class="skeleton h-8 w-56"></div>
        <div class="skeleton h-80 w-full rounded-3xl"></div>
        <div class="skeleton h-32 w-full rounded-3xl"></div>
      </article>
    `,afterRender:async({params:t,navigate:a})=>{const r=t==null?void 0:t.slug;if(!r){Oe({title:"Artikel tidak ditemukan",message:"Slug artikel tidak valid."}),a("/informasi");return}const[n,s]=await Promise.all([Qh(r),_f()]);if(!n){Oe({title:"Artikel tidak ditemukan",message:"Informasi mungkin telah diarsipkan."}),a("/informasi");return}const[l,i]=await Promise.all([Zh(n.topicSlug),Yh(n.categorySlug)]),d=s.filter(h=>h.slug!==r).slice(0,3),c=document.querySelector("[data-article-detail]");if(!c)return;const f=[{label:"Beranda",href:"/"},{label:"Informasi Publik",href:"/informasi"},l?{label:l.name,href:`/topik/${l.slug}`}:null,{label:n.title}].filter(Boolean);c.innerHTML=`
        ${Fr(f)}

        <header class="space-y-4 rounded-3xl bg-white p-8 shadow-xl">
          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            ${l?`<span class="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-primary-600">
                    <i class="ri-hashtag"></i>${l.name}
                  </span>`:""}
            <span>${Ax.format(new Date(n.publishedAt))}</span>
            ${n.readTime?`<span>• ${n.readTime}</span>`:""}
            ${i?`<span>• ${i.name}</span>`:""}
          </div>
          <h1 class="text-3xl font-semibold text-slate-900">${n.title}</h1>
          <p class="text-sm text-slate-600">${n.excerpt}</p>
          <div class="flex items-center gap-3 text-xs text-slate-500">
            <i class="ri-user-3-line"></i>
            <span>${n.author??"Redaksi Nasional"}</span>
          </div>
        </header>

        <figure class="overflow-hidden rounded-3xl bg-slate-100">
          <img src="${n.image}" alt="${n.title}" class="h-full w-full object-cover" loading="lazy" />
        </figure>

        <section class="space-y-4 rounded-3xl bg-white p-8 shadow-sm">
          ${Array.isArray(n.body)?n.body.map(h=>`<p class="text-base leading-relaxed text-slate-700">${h}</p>`).join(""):`<p class="text-base leading-relaxed text-slate-700">${n.body??""}</p>`}
        </section>

        ${d.length?`<section class="space-y-4">
                <h2 class="text-xl font-semibold text-slate-900">Artikel terkait</h2>
                <div class="grid gap-6 md:grid-cols-3">
                  ${d.map(h=>rc(h,{topicLabel:h.topicSlug===(l==null?void 0:l.slug)?l.name:null})).join("")}
                </div>
              </section>`:""}
      `}}}const Nx=["GUDEP","KWARAN","KWARCAB","KWARDA","KWARNAS"],Zf={anggota:"Anggota",umum:"Umum",admin_kwarda:"Admin Kwarda",admin_kga:"Admin KGA",mitra:"Mitra Produksi",super_admin:"Super Admin"},$x={0:"Menunggu Aktivasi",1:"Aktif",2:"Ditangguhkan"},ht={fullName:{id:"fullName",label:"Nama Lengkap",type:"text",payloadKey:["display_name","user_nicename"],valueKey:"fullName",required:!0,autocomplete:"name"},email:{id:"email",label:"Email",type:"email",payloadKey:"user_email",valueKey:"email",required:!0,autocomplete:"email"},membershipLevel:{id:"membershipLevel",label:"Tingkat Keanggotaan",type:"select",payloadKey:"tingkat_keanggotaan",valueKey:"membershipLevel",required:!0,options:Nx},membershipLevelReadonly:{id:"membershipLevel",label:"Tingkat Keanggotaan",type:"text",payloadKey:"tingkat_keanggotaan",valueKey:"membershipLevel",required:!0,disabled:!0},kwarda:{id:"kwarda",label:"Kwarda Terdaftar",type:"select",payloadKey:"kwarda_id",valueKey:"kwardaId",helper:"Ubah wilayah hanya dapat dilakukan oleh administrator.",disabled:!0},nip:{id:"nip",label:"NIP Pramuka",type:"text",payloadKey:"nip_pramuka",valueKey:"nip",required:!0},address:{id:"address",label:"Alamat Lengkap",type:"textarea",payloadKey:"alamat_lengkap",valueKey:"address",required:!0},birthDate:{id:"birthDate",label:"Tanggal Lahir",type:"date",payloadKey:"tanggal_lahir",valueKey:"birthDate",required:!0},nik:{id:"nik",label:"NIK (opsional)",type:"text",payloadKey:"nik",valueKey:"nik",required:!1,allowEmpty:!0},companyName:{id:"companyName",label:"Nama Entitas / Perusahaan",type:"text",payloadKey:["display_name","user_nicename","nama_perusahaan"],valueKey:"companyName",required:!0,autocomplete:"organization"},companyEmail:{id:"companyEmail",label:"Email Perusahaan",type:"email",payloadKey:"email_perusahaan",valueKey:"companyEmail",required:!0,autocomplete:"email"},companyPhone:{id:"companyPhone",label:"No. Telepon Perusahaan",type:"tel",payloadKey:"telepon_perusahaan",valueKey:"companyPhone",required:!0,autocomplete:"tel"},companyAddress:{id:"companyAddress",label:"Alamat Perusahaan",type:"textarea",payloadKey:"alamat_perusahaan",valueKey:"companyAddress",required:!0},warehouseAddress:{id:"warehouseAddress",label:"Alamat Gudang",type:"textarea",payloadKey:"alamat_gudang",valueKey:"warehouseAddress",required:!0},picName:{id:"picName",label:"Nama Penanggung Jawab (PIC)",type:"text",payloadKey:"nama_pic",valueKey:"picName",required:!0},picIdNumber:{id:"picIdNumber",label:"No. KTP",type:"text",payloadKey:"no_ktp",valueKey:"picIdNumber",required:!0},picAddress:{id:"picAddress",label:"Alamat PIC",type:"textarea",payloadKey:"alamat_pic",valueKey:"picAddress",required:!0},picPhone:{id:"picPhone",label:"Nomor Telepon PIC",type:"tel",payloadKey:"telepon_pic",valueKey:"picPhone",required:!0,autocomplete:"tel"},picEmail:{id:"picEmail",label:"Email PIC",type:"email",payloadKey:"user_email",valueKey:"picEmail",required:!0,autocomplete:"email"},companyRekening:{id:"companyRekening",label:"Rekening Perusahaan",type:"textarea",payloadKey:"rekening",valueKey:"companyRekening",required:!0,placeholder:"Contoh: Bank Mandiri 1234567890 a.n. PT Maju Jaya"}},Jo={anggota:{sections:[{title:"Informasi Dasar",description:"Perbarui nama, email, dan nomor identitas agar verifikasi berjalan lancar.",layout:"grid gap-5 md:grid-cols-2",fields:[ht.fullName,ht.email,ht.membershipLevel,ht.kwarda,ht.nip,ht.birthDate,ht.address,ht.nik]}]},umum:{sections:[{title:"Informasi Dasar",description:"Perbarui nama, email, dan alamat Anda.",layout:"grid gap-5 md:grid-cols-2",fields:[ht.fullName,ht.email,ht.address,ht.birthDate,ht.nik]}]},admin_kwarda:{sections:[{title:"Profil Admin Kwarda",description:"Data ini digunakan untuk validasi wilayah dan otorisasi kegiatan kwarda.",layout:"grid gap-5 md:grid-cols-2",fields:[ht.fullName,ht.email,ht.membershipLevelReadonly,ht.kwarda,ht.nip,ht.birthDate,ht.address,ht.nik]}]},admin_kga:{sections:[{title:"Profil Admin KGA",description:"Kelola informasi pribadi untuk tetap terhubung dengan tim koordinasi pusat.",layout:"grid gap-5 md:grid-cols-2",fields:[ht.fullName,ht.email,ht.address,ht.birthDate,ht.nik]}]},mitra:{sections:[{title:"Profil Perusahaan",description:"Perbarui identitas bisnis agar kanal distribusi dan logistik tetap sinkron.",layout:"grid gap-6",fields:[ht.companyName,ht.companyEmail,ht.companyPhone,{...ht.companyAddress,wrapperClass:"md:col-span-2"},{...ht.warehouseAddress,wrapperClass:"md:col-span-2"},{...ht.companyRekening,wrapperClass:"md:col-span-2"}]},{title:"Penanggung Jawab (PIC)",description:"Kontak utama yang akan melakukan koordinasi harian atas pesanan.",layout:"grid gap-6 md:grid-cols-2",fields:[ht.picName,ht.picIdNumber,{...ht.picAddress,wrapperClass:"md:col-span-2"},ht.picPhone,ht.picEmail]}]}};Jo.super_admin=Jo.admin_kga;function Tx(){return{html:`
      <section class="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <header>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Profil Akun</p>
            <h1 class="text-2xl font-semibold text-slate-900">Data Identitas</h1>
            <p class="text-sm text-slate-500">Kelola informasi yang relevan dengan peran Anda di platform.</p>
          </header>
          <form class="mt-6 space-y-6" data-profile-form>
            ${Ox()}
          </form>
          <div class="mt-6 rounded-3xl border border-slate-200 bg-slate-50/80 p-5" data-reset-password>
            <div class="flex flex-col gap-2">
              <p class="text-sm font-semibold text-slate-700">Butuh ganti password?</p>
              <p class="text-sm text-slate-500">Kirim tautan reset ke email terdaftar kapan saja.</p>
            </div>
            <button
              type="button"
              class="mt-3 w-full rounded-full border border-primary-600 bg-white px-5 py-3 text-sm font-semibold text-primary-600 transition hover:bg-primary-50"
              data-action="send-reset-link"
            >
              Kirim tautan reset password
            </button>
          </div>
        </div>
        <aside class="space-y-4">
          <div class="rounded-3xl bg-white p-6 shadow-xl" data-profile-summary>
            ${Bx()}
          </div>
        </aside>
      </section>
    `,afterRender:async({auth:e})=>{const t=document.querySelector("[data-profile-form]"),a=document.querySelector("[data-profile-summary]"),r=document.querySelector('[data-action="send-reset-link"]');let n=null,s=[],l=[],i=!1;const d=async b=>{if(b.preventDefault(),!t)return;const _=t.querySelector('button[type="submit"]');if(!_)return;const S=Dx(new FormData(t),s);if(!Object.keys(S).length){ge({title:"Tidak ada perubahan",message:"Silakan ubah setidaknya satu nilai sebelum menyimpan.",type:"info"});return}mt(_,async()=>{try{const A=await r2(S);if(!(A!=null&&A.success)||!(A!=null&&A.data))throw new Error((A==null?void 0:A.error)||"Tidak dapat menyimpan perubahan.");n=ju(A.data),Jl(n,t,s),h(n,a),Cu(e,n),ge({title:"Profil disimpan",message:"Data pribadi berhasil diperbarui.",type:"success"})}catch(A){console.error("Update profil gagal",A),ge({title:"Gagal menyimpan",message:A.message||"Silakan coba lagi nanti.",type:"error"})}})};function c(){if(!t||i)return;const b=t.querySelector('[data-action="reset-form"]');b==null||b.addEventListener("click",()=>{n&&confirm("Kembalikan perubahan ke data semula?")&&Jl(n,t,s)}),t.addEventListener("submit",d),i=!0}function f(b){if(!t)return;const _=Ex(b.role);s=_.sections.flatMap(S=>S.fields??[]),t.innerHTML=`
          ${jx(b,_,{kwardaOptions:l})}
          <div class="flex justify-end gap-3 pt-2">
            
            <button
              type="submit"
              class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              Simpan Perubahan
              <i class="ri-save-3-line text-base"></i>
            </button>
          </div>
        `,Jl(b,t,s),c()}function h(b){a&&(a.innerHTML=Rx(b))}async function y(){try{const b=await Gf();if(!(b!=null&&b.success)||!(b!=null&&b.data))throw new Error((b==null?void 0:b.error)||"Gagal memuat data profil.");n=ju(b.data),f(n),h(n),Cu(e,n)}catch(b){console.error("Gagal mengambil profil",b),t&&(t.innerHTML=Eu("Profil tidak dapat dimuat saat ini.")),a&&(a.innerHTML=Eu("Ringkasan profil tidak tersedia."))}}function p(b){b&&b.addEventListener("click",()=>{const _=(n==null?void 0:n.email)??"";if(!_){Oe({title:"Reset tidak tersedia",message:"Email tidak ditemukan."});return}mt(b,async()=>{var S;try{const A=await Kf(_);if(!(A!=null&&A.success))throw new Error((A==null?void 0:A.error)||"Gagal mengirim tautan reset.");Oe({title:"Cek Email",message:((S=A.data)==null?void 0:S.message)??"Kami telah mengirimkan tautan reset password. Silakan cek kotak masuk atau folder spam.",actions:[{label:"Tutup",type:"default"}]})}catch(A){console.error("Reset password gagal",A),Oe({title:"Permintaan gagal",message:A.message??"Silakan coba lagi nanti."})}})})}async function w(){try{const b=await ec();Array.isArray(b)&&(l=b)}catch(b){console.error("Gagal memuat daftar Kwarda",b),ge({title:"Data wilayah gagal dimuat",message:"Silakan coba lagi nanti.",type:"error"})}}await w(),await y(),p(r)}}}function Ex(e){return Jo[e]??Jo.anggota}function jx(e,t,a={}){var r;return(r=t==null?void 0:t.sections)!=null&&r.length?t.sections.map(n=>{const s=n.layout??"grid gap-5 md:grid-cols-2";return`
        <section class="space-y-4">
          <div class="space-y-2">
            <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">${n.title}</p>
            ${n.description?`<p class="text-sm text-slate-500">${n.description}</p>`:""}
          </div>
          <div class="${s}">
            ${n.fields.map(l=>Cx(l,e,a)).join("")}
          </div>
        </section>
      `}).join(""):'<div class="text-sm text-slate-500">Tidak ada konfigurasi formulir untuk peran ini.</div>'}function Cx(e,t,a={}){const r=Qf(t,e),n={id:e.id,label:e.label,value:r,required:e.required,helper:e.helper,placeholder:e.placeholder,autocomplete:e.autocomplete,readonly:e.readonly,disabled:e.disabled,wrapperClass:e.wrapperClass??""};if(e.type==="textarea")return Mx(n);if(e.type==="select"){const s=e.id==="kwarda"?a.kwardaOptions??[]:e.options??[];return Ix({...n,options:s})}return qx({...n,type:e.type??"text"})}function qx({id:e,label:t,type:a="text",value:r="",required:n=!1,disabled:s=!1,readonly:l=!1,autocomplete:i,placeholder:d,helper:c,wrapperClass:f=""}){return`
    <div class="flex flex-col gap-2 ${f}">
      <label for="${e}" class="text-sm font-medium text-slate-600">
        ${t}${n?" *":""}
      </label>
      <input
        id="${e}"
        name="${e}"
        type="${a}"
        ${i?`autocomplete="${i}"`:""}
        ${d?`placeholder="${d}"`:""}
        ${n?"required":""}
        ${s?"disabled":""}
        ${l?"readonly":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${s||l?"cursor-not-allowed bg-slate-50 text-slate-500":""}"
        value="${r??""}"
      />
      ${c?`<p class="text-xs text-slate-400">${c}</p>`:""}
    </div>
  `}function Mx({id:e,label:t,value:a="",required:r=!1,disabled:n=!1,readonly:s=!1,placeholder:l,helper:i,wrapperClass:d=""}){return`
    <div class="flex flex-col gap-2 ${d}">
      <label for="${e}" class="text-sm font-medium text-slate-600">
        ${t}${r?" *":""}
      </label>
      <textarea
        id="${e}"
        name="${e}"
        rows="3"
        ${r?"required":""}
        ${l?`placeholder="${l}"`:""}
        ${n?"disabled":""}
        ${s?"readonly":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${n||s?"cursor-not-allowed bg-slate-50 text-slate-500":""}"
      >${a??""}</textarea>
      ${i?`<p class="text-xs text-slate-400">${i}</p>`:""}
    </div>
  `}function Ix({id:e,label:t,options:a=[],value:r,required:n=!1,disabled:s=!1,helper:l,wrapperClass:i=""}){const d=a.map(f=>{const h=String(f.id??f.value??f.nama??f.label??f),y=f.nama??f.label??h;return`<option value="${h}" ${h===String(r??"")?"selected":""}>${y}</option>`}).join(""),c=r&&a.every(f=>String(f.id??f.value??f.nama??f.label??f)!==String(r))?`<option value="${r}" selected>${r}</option>`:"";return`
    <div class="flex flex-col gap-2 ${i}">
      <label for="${e}" class="text-sm font-medium text-slate-600">
        ${t}${n?" *":""}
      </label>
      <select
        id="${e}"
        name="${e}"
        ${n?"required":""}
        ${s?"disabled":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${s?"cursor-not-allowed bg-slate-50 text-slate-500":""}"
      >
        <option value="">Pilih ${t.toLowerCase()}</option>
        ${c}
        ${d}
      </select>
      ${l?`<p class="text-xs text-slate-400">${l}</p>`:""}
    </div>
  `}function Qf(e,t){return e?t.valueKey&&e[t.valueKey]!==void 0?e[t.valueKey]:t.metaKey&&e.meta?e.meta[t.metaKey]??"":e[t.id]??"":""}function Dx(e,t){const a={};return t.forEach(r=>{if(!r.payloadKey)return;const n=e.get(r.id);if(n===null)return;const s=typeof n=="string"?n.trim():n;if(s===""&&!r.allowEmpty)return;(Array.isArray(r.payloadKey)?r.payloadKey:[r.payloadKey]).forEach(i=>{a[i]=s})}),a}function Jl(e,t,a){!e||!t||a.forEach(r=>{const n=t.querySelector(`[name="${r.id}"]`);if(!n)return;const s=Qf(e,r)??"";if(n.tagName==="TEXTAREA"){n.value=s;return}n.value=s})}function Rx(e){var n;const t=Zf[e.role]??e.role??"Pengguna",a=$x[e.status]??"Status tidak diketahui",r=Fx(e);return`
    <div class="flex flex-col items-center gap-3 text-center">
      <div class="flex h-20 w-20 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <i class="ri-user-3-line text-3xl"></i>
      </div>
      <div>
        <p class="text-base font-semibold text-slate-900">${e.fullName||"-"}</p>
        <p class="text-xs text-slate-500">${t}</p>
        <p class="text-[11px] text-slate-400">${((n=r.find(s=>s.label==="Kwarda"))==null?void 0:n.value)??""}</p>
      </div>
    </div>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      ${r.map(s=>`
            <div class="flex items-center justify-between gap-4">
              <dt>${s.label}</dt>
              <dd class="font-medium text-slate-700">${s.value??"-"}</dd>
            </div>
          `).join("")}
      <div class="flex items-center justify-between gap-4">
        <dt>Status Akun</dt>
        <dd class="font-medium text-primary-600">${a}</dd>
      </div>
      <div class="flex items-center justify-between gap-4">
        <dt>Email aktif</dt>
        <dd class="font-medium text-slate-700">${e.verifiedEmail?"Terverifikasi":"Belum terverifikasi"}</dd>
      </div>
    </dl>
  `}function Fx(e){const t=[{label:"Email",value:e.email},{label:"Role",value:Zf[e.role]??e.role}];return(e.role==="anggota"||e.role==="admin_kwarda")&&t.push({label:"NIP Pramuka",value:e.nip},{label:"Tingkat Keanggotaan",value:e.membershipLevel},{label:"Kwarda",value:e.kwardaName?`${e.kwardaName}`:"-"}),e.role==="mitra"&&(t.push({label:"Perusahaan",value:e.companyName}),t.push({label:"PIC",value:e.picName}),t.push({label:"Email PIC",value:e.picEmail}),t.push({label:"Rekening",value:e.companyRekening})),(e.role==="admin_kga"||e.role==="super_admin")&&t.push({label:"Tanggal Lahir",value:Ux(e.birthDate)}),t.filter(a=>a.value!==void 0&&a.value!==null&&a.value!=="")}function Ox(){return`
    <div class="space-y-6">
      ${Array.from({length:2}).map(()=>`
            <div class="rounded-2xl border border-slate-100 p-4">
              <div class="skeleton h-4 w-48"></div>
              <div class="mt-4 grid gap-5 md:grid-cols-2">
                ${Array.from({length:6}).map(()=>'<div class="skeleton h-14 rounded-2xl"></div>').join("")}
              </div>
            </div>
          `).join("")}
    </div>
    <div class="mt-4 flex justify-end gap-3">
      <div class="skeleton h-12 w-32 rounded-full"></div>
      <div class="skeleton h-12 w-40 rounded-full"></div>
    </div>
  `}function Bx(){return`
    <div class="flex flex-col items-center gap-3">
      <div class="skeleton h-20 w-20 rounded-full"></div>
      <div class="skeleton h-5 w-36"></div>
      <div class="skeleton h-4 w-24"></div>
    </div>
    <div class="mt-4 space-y-2">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-4 w-full rounded-full"></div>').join("")}
    </div>
  `}function Eu(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function ju(e){const t=(e==null?void 0:e.meta)??{};return{id:(e==null?void 0:e.id)??null,role:(e==null?void 0:e.role)??"anggota",email:(e==null?void 0:e.email)??"",picEmail:(e==null?void 0:e.email)??"",fullName:(e==null?void 0:e.name)??"",membershipLevel:(t==null?void 0:t.tingkat_keanggotaan)??"",kwardaId:(e==null?void 0:e.kwarda_id)??(t==null?void 0:t.kwarda_id)??"",kwardaName:(e==null?void 0:e.kwarda_name)??(t==null?void 0:t.kwarda_name)??"",nip:(t==null?void 0:t.nip_pramuka)??"",address:(t==null?void 0:t.alamat_lengkap)??"",birthDate:(t==null?void 0:t.tanggal_lahir)??"",nik:(t==null?void 0:t.nik)??"",status:(e==null?void 0:e.status)??0,verifiedEmail:(e==null?void 0:e.verified_email)??!1,companyName:(t==null?void 0:t.nama_perusahaan)??(e==null?void 0:e.name)??"",companyPhone:(t==null?void 0:t.telepon_perusahaan)??"",companyEmail:(t==null?void 0:t.email_perusahaan)??"",companyAddress:(t==null?void 0:t.alamat_perusahaan)??"",warehouseAddress:(t==null?void 0:t.alamat_gudang)??"",picName:(t==null?void 0:t.nama_pic)??"",picIdNumber:(t==null?void 0:t.no_ktp)??"",picAddress:(t==null?void 0:t.alamat_pic)??"",picPhone:(t==null?void 0:t.telepon_pic)??"",companyRekening:(t==null?void 0:t.rekening)??"",nibUrl:(t==null?void 0:t.nib_url)??"",npwpUrl:(t==null?void 0:t.npwp_url)??"",meta:t}}function Cu(e,t){var a;(a=e==null?void 0:e.setProfile)==null||a.call(e,{name:t.fullName,email:t.email,kwardaId:t.kwardaId,kwardaName:t.kwardaName})}function Ux(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(e))}catch(t){return console.error("Format tanggal gagal",t),e}}const Hx="modulepreload",Kx=function(e){return"/"+e},qu={},Yl=function(t,a,r){let n=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),i=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));n=Promise.allSettled(a.map(d=>{if(d=Kx(d),d in qu)return;qu[d]=!0;const c=d.endsWith(".css"),f=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${f}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":Hx,c||(h.as="script"),h.crossOrigin="",h.href=d,i&&h.setAttribute("nonce",i),document.head.appendChild(h),c)return new Promise((y,p)=>{h.addEventListener("load",y),h.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(l){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=l,window.dispatchEvent(i),!i.defaultPrevented)throw l}return n.then(l=>{for(const i of l||[])i.status==="rejected"&&s(i.reason);return t().catch(s)})};function jt(e){"@babel/helpers - typeof";return jt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},jt(e)}var wr=Uint8Array,Za=Uint16Array,nc=Int32Array,sc=new wr([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ic=new wr([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mu=new wr([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),em=function(e,t){for(var a=new Za(31),r=0;r<31;++r)a[r]=t+=1<<e[r-1];for(var n=new nc(a[30]),r=1;r<30;++r)for(var s=a[r];s<a[r+1];++s)n[s]=s-a[r]<<5|r;return{b:a,r:n}},tm=em(sc,2),Gx=tm.b,Td=tm.r;Gx[28]=258,Td[258]=28;var zx=em(ic,0),Iu=zx.r,Ed=new Za(32768);for(var Bt=0;Bt<32768;++Bt){var Tn=(Bt&43690)>>1|(Bt&21845)<<1;Tn=(Tn&52428)>>2|(Tn&13107)<<2,Tn=(Tn&61680)>>4|(Tn&3855)<<4,Ed[Bt]=((Tn&65280)>>8|(Tn&255)<<8)>>1}var Ai=function(e,t,a){for(var r=e.length,n=0,s=new Za(t);n<r;++n)e[n]&&++s[e[n]-1];var l=new Za(t);for(n=1;n<t;++n)l[n]=l[n-1]+s[n-1]<<1;var i;if(a){i=new Za(1<<t);var d=15-t;for(n=0;n<r;++n)if(e[n])for(var c=n<<4|e[n],f=t-e[n],h=l[e[n]-1]++<<f,y=h|(1<<f)-1;h<=y;++h)i[Ed[h]>>d]=c}else for(i=new Za(r),n=0;n<r;++n)e[n]&&(i[n]=Ed[l[e[n]-1]++]>>15-e[n]);return i},ls=new wr(288);for(var Bt=0;Bt<144;++Bt)ls[Bt]=8;for(var Bt=144;Bt<256;++Bt)ls[Bt]=9;for(var Bt=256;Bt<280;++Bt)ls[Bt]=7;for(var Bt=280;Bt<288;++Bt)ls[Bt]=8;var Yo=new wr(32);for(var Bt=0;Bt<32;++Bt)Yo[Bt]=5;var Wx=Ai(ls,9,0),Vx=Ai(Yo,5,0),am=function(e){return(e+7)/8|0},Jx=function(e,t,a){return(a==null||a>e.length)&&(a=e.length),new wr(e.subarray(t,a))},on=function(e,t,a){a<<=t&7;var r=t/8|0;e[r]|=a,e[r+1]|=a>>8},yi=function(e,t,a){a<<=t&7;var r=t/8|0;e[r]|=a,e[r+1]|=a>>8,e[r+2]|=a>>16},Xl=function(e,t){for(var a=[],r=0;r<e.length;++r)e[r]&&a.push({s:r,f:e[r]});var n=a.length,s=a.slice();if(!n)return{t:nm,l:0};if(n==1){var l=new wr(a[0].s+1);return l[a[0].s]=1,{t:l,l:1}}a.sort(function(I,j){return I.f-j.f}),a.push({s:-1,f:25001});var i=a[0],d=a[1],c=0,f=1,h=2;for(a[0]={s:-1,f:i.f+d.f,l:i,r:d};f!=n-1;)i=a[a[c].f<a[h].f?c++:h++],d=a[c!=f&&a[c].f<a[h].f?c++:h++],a[f++]={s:-1,f:i.f+d.f,l:i,r:d};for(var y=s[0].s,r=1;r<n;++r)s[r].s>y&&(y=s[r].s);var p=new Za(y+1),w=jd(a[f-1],p,0);if(w>t){var r=0,b=0,_=w-t,S=1<<_;for(s.sort(function(j,W){return p[W.s]-p[j.s]||j.f-W.f});r<n;++r){var A=s[r].s;if(p[A]>t)b+=S-(1<<w-p[A]),p[A]=t;else break}for(b>>=_;b>0;){var L=s[r].s;p[L]<t?b-=1<<t-p[L]++-1:++r}for(;r>=0&&b;--r){var k=s[r].s;p[k]==t&&(--p[k],++b)}w=t}return{t:new wr(p),l:w}},jd=function(e,t,a){return e.s==-1?Math.max(jd(e.l,t,a+1),jd(e.r,t,a+1)):t[e.s]=a},Du=function(e){for(var t=e.length;t&&!e[--t];);for(var a=new Za(++t),r=0,n=e[0],s=1,l=function(d){a[r++]=d},i=1;i<=t;++i)if(e[i]==n&&i!=t)++s;else{if(!n&&s>2){for(;s>138;s-=138)l(32754);s>2&&(l(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(l(n),--s;s>6;s-=6)l(8304);s>2&&(l(s-3<<5|8208),s=0)}for(;s--;)l(n);s=1,n=e[i]}return{c:a.subarray(0,r),n:t}},vi=function(e,t){for(var a=0,r=0;r<t.length;++r)a+=e[r]*t[r];return a},rm=function(e,t,a){var r=a.length,n=am(t+2);e[n]=r&255,e[n+1]=r>>8,e[n+2]=e[n]^255,e[n+3]=e[n+1]^255;for(var s=0;s<r;++s)e[n+s+4]=a[s];return(n+4+r)*8},Ru=function(e,t,a,r,n,s,l,i,d,c,f){on(t,f++,a),++n[256];for(var h=Xl(n,15),y=h.t,p=h.l,w=Xl(s,15),b=w.t,_=w.l,S=Du(y),A=S.c,L=S.n,k=Du(b),I=k.c,j=k.n,W=new Za(19),F=0;F<A.length;++F)++W[A[F]&31];for(var F=0;F<I.length;++F)++W[I[F]&31];for(var q=Xl(W,7),J=q.t,P=q.l,C=19;C>4&&!J[Mu[C-1]];--C);var M=c+5<<3,D=vi(n,ls)+vi(s,Yo)+l,Q=vi(n,y)+vi(s,b)+l+14+3*C+vi(W,J)+2*W[16]+3*W[17]+7*W[18];if(d>=0&&M<=D&&M<=Q)return rm(t,f,e.subarray(d,d+c));var le,se,X,ce;if(on(t,f,1+(Q<D)),f+=2,Q<D){le=Ai(y,p,0),se=y,X=Ai(b,_,0),ce=b;var me=Ai(J,P,0);on(t,f,L-257),on(t,f+5,j-1),on(t,f+10,C-4),f+=14;for(var F=0;F<C;++F)on(t,f+3*F,J[Mu[F]]);f+=3*C;for(var re=[A,I],v=0;v<2;++v)for(var O=re[v],F=0;F<O.length;++F){var V=O[F]&31;on(t,f,me[V]),f+=J[V],V>15&&(on(t,f,O[F]>>5&127),f+=O[F]>>12)}}else le=Wx,se=ls,X=Vx,ce=Yo;for(var F=0;F<i;++F){var Y=r[F];if(Y>255){var V=Y>>18&31;yi(t,f,le[V+257]),f+=se[V+257],V>7&&(on(t,f,Y>>23&31),f+=sc[V]);var U=Y&31;yi(t,f,X[U]),f+=ce[U],U>3&&(yi(t,f,Y>>5&8191),f+=ic[U])}else yi(t,f,le[Y]),f+=se[Y]}return yi(t,f,le[256]),f+se[256]},Yx=new nc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),nm=new wr(0),Xx=function(e,t,a,r,n,s){var l=s.z||e.length,i=new wr(r+l+5*(1+Math.ceil(l/7e3))+n),d=i.subarray(r,i.length-n),c=s.l,f=(s.r||0)&7;if(t){f&&(d[0]=s.r>>3);for(var h=Yx[t-1],y=h>>13,p=h&8191,w=(1<<a)-1,b=s.p||new Za(32768),_=s.h||new Za(w+1),S=Math.ceil(a/3),A=2*S,L=function(Be){return(e[Be]^e[Be+1]<<S^e[Be+2]<<A)&w},k=new nc(25e3),I=new Za(288),j=new Za(32),W=0,F=0,q=s.i||0,J=0,P=s.w||0,C=0;q+2<l;++q){var M=L(q),D=q&32767,Q=_[M];if(b[D]=Q,_[M]=D,P<=q){var le=l-q;if((W>7e3||J>24576)&&(le>423||!c)){f=Ru(e,d,0,k,I,j,F,J,C,q-C,f),J=W=F=0,C=q;for(var se=0;se<286;++se)I[se]=0;for(var se=0;se<30;++se)j[se]=0}var X=2,ce=0,me=p,re=D-Q&32767;if(le>2&&M==L(q-re))for(var v=Math.min(y,le)-1,O=Math.min(32767,q),V=Math.min(258,le);re<=O&&--me&&D!=Q;){if(e[q+X]==e[q+X-re]){for(var Y=0;Y<V&&e[q+Y]==e[q+Y-re];++Y);if(Y>X){if(X=Y,ce=re,Y>v)break;for(var U=Math.min(re,Y-2),Z=0,se=0;se<U;++se){var de=q-re+se&32767,ie=b[de],he=de-ie&32767;he>Z&&(Z=he,Q=de)}}}D=Q,Q=b[D],re+=D-Q&32767}if(ce){k[J++]=268435456|Td[X]<<18|Iu[ce];var Se=Td[X]&31,Pe=Iu[ce]&31;F+=sc[Se]+ic[Pe],++I[257+Se],++j[Pe],P=q+X,++W}else k[J++]=e[q],++I[e[q]]}}for(q=Math.max(q,P);q<l;++q)k[J++]=e[q],++I[e[q]];f=Ru(e,d,c,k,I,j,F,J,C,q-C,f),c||(s.r=f&7|d[f/8|0]<<3,f-=7,s.h=_,s.p=b,s.i=q,s.w=P)}else{for(var q=s.w||0;q<l+c;q+=65535){var Ne=q+65535;Ne>=l&&(d[f/8|0]=c,Ne=l),f=rm(d,f+1,e.subarray(q,Ne))}s.i=l}return Jx(i,0,r+am(f)+n)},sm=function(){var e=1,t=0;return{p:function(a){for(var r=e,n=t,s=a.length|0,l=0;l!=s;){for(var i=Math.min(l+2655,s);l<i;++l)n+=r+=a[l];r=(r&65535)+15*(r>>16),n=(n&65535)+15*(n>>16)}e=r,t=n},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},Zx=function(e,t,a,r,n){if(!n&&(n={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),l=new wr(s.length+e.length);l.set(s),l.set(e,s.length),e=l,n.w=s.length}return Xx(e,t.level==null?6:t.level,t.mem==null?n.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,a,r,n)},im=function(e,t,a){for(;a;++t)e[t]=a,a>>>=8},Qx=function(e,t){var a=t.level,r=a==0?0:a<6?1:a==9?3:2;if(e[0]=120,e[1]=r<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var n=sm();n.p(t.dictionary),im(e,2,n.d())}};function Cd(e,t){t||(t={});var a=sm();a.p(e);var r=Zx(e,t,t.dictionary?6:2,4);return Qx(r,t),im(r,r.length-4,a.d()),r}var e1=typeof TextDecoder<"u"&&new TextDecoder,t1=0;try{e1.decode(nm,{stream:!0}),t1=1}catch{}function a1(e){if(Array.isArray(e))return e}function r1(e,t){var a=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(a!=null){var r,n,s,l,i=[],d=!0,c=!1;try{if(s=(a=a.call(e)).next,t!==0)for(;!(d=(r=s.call(a)).done)&&(i.push(r.value),i.length!==t);d=!0);}catch(f){c=!0,n=f}finally{try{if(!d&&a.return!=null&&(l=a.return(),Object(l)!==l))return}finally{if(c)throw n}}return i}}function Fu(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function n1(e,t){if(e){if(typeof e=="string")return Fu(e,t);var a={}.toString.call(e).slice(8,-1);return a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set"?Array.from(e):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?Fu(e,t):void 0}}function s1(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ou(e,t){return a1(e)||r1(e,t)||n1(e,t)||s1()}function Bu(e,t="utf8"){return new TextDecoder(t).decode(e)}const i1=new TextEncoder;function o1(e){return i1.encode(e)}const l1=1024*8,d1=(()=>{const e=new Uint8Array(4),t=new Uint32Array(e.buffer);return!((t[0]=1)&e[0])})(),Zl={int8:globalThis.Int8Array,uint8:globalThis.Uint8Array,int16:globalThis.Int16Array,uint16:globalThis.Uint16Array,int32:globalThis.Int32Array,uint32:globalThis.Uint32Array,uint64:globalThis.BigUint64Array,int64:globalThis.BigInt64Array,float32:globalThis.Float32Array,float64:globalThis.Float64Array};class oc{constructor(t=l1,a={}){Tt(this,"buffer");Tt(this,"byteLength");Tt(this,"byteOffset");Tt(this,"length");Tt(this,"offset");Tt(this,"lastWrittenByte");Tt(this,"littleEndian");Tt(this,"_data");Tt(this,"_mark");Tt(this,"_marks");let r=!1;typeof t=="number"?t=new ArrayBuffer(t):(r=!0,this.lastWrittenByte=t.byteLength);const n=a.offset?a.offset>>>0:0,s=t.byteLength-n;let l=n;(ArrayBuffer.isView(t)||t instanceof oc)&&(t.byteLength!==t.buffer.byteLength&&(l=t.byteOffset+n),t=t.buffer),r?this.lastWrittenByte=s:this.lastWrittenByte=0,this.buffer=t,this.length=s,this.byteLength=s,this.byteOffset=l,this.offset=0,this.littleEndian=!0,this._data=new DataView(this.buffer,l,s),this._mark=0,this._marks=[]}available(t=1){return this.offset+t<=this.length}isLittleEndian(){return this.littleEndian}setLittleEndian(){return this.littleEndian=!0,this}isBigEndian(){return!this.littleEndian}setBigEndian(){return this.littleEndian=!1,this}skip(t=1){return this.offset+=t,this}back(t=1){return this.offset-=t,this}seek(t){return this.offset=t,this}mark(){return this._mark=this.offset,this}reset(){return this.offset=this._mark,this}pushMark(){return this._marks.push(this.offset),this}popMark(){const t=this._marks.pop();if(t===void 0)throw new Error("Mark stack empty");return this.seek(t),this}rewind(){return this.offset=0,this}ensureAvailable(t=1){if(!this.available(t)){const r=(this.offset+t)*2,n=new Uint8Array(r);n.set(new Uint8Array(this.buffer)),this.buffer=n.buffer,this.length=r,this.byteLength=r,this._data=new DataView(this.buffer)}return this}readBoolean(){return this.readUint8()!==0}readInt8(){return this._data.getInt8(this.offset++)}readUint8(){return this._data.getUint8(this.offset++)}readByte(){return this.readUint8()}readBytes(t=1){return this.readArray(t,"uint8")}readArray(t,a){const r=Zl[a].BYTES_PER_ELEMENT*t,n=this.byteOffset+this.offset,s=this.buffer.slice(n,n+r);if(this.littleEndian===d1&&a!=="uint8"&&a!=="int8"){const i=new Uint8Array(this.buffer.slice(n,n+r));i.reverse();const d=new Zl[a](i.buffer);return this.offset+=r,d.reverse(),d}const l=new Zl[a](s);return this.offset+=r,l}readInt16(){const t=this._data.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}readUint16(){const t=this._data.getUint16(this.offset,this.littleEndian);return this.offset+=2,t}readInt32(){const t=this._data.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}readUint32(){const t=this._data.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}readFloat32(){const t=this._data.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}readFloat64(){const t=this._data.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}readBigInt64(){const t=this._data.getBigInt64(this.offset,this.littleEndian);return this.offset+=8,t}readBigUint64(){const t=this._data.getBigUint64(this.offset,this.littleEndian);return this.offset+=8,t}readChar(){return String.fromCharCode(this.readInt8())}readChars(t=1){let a="";for(let r=0;r<t;r++)a+=this.readChar();return a}readUtf8(t=1){return Bu(this.readBytes(t))}decodeText(t=1,a="utf8"){return Bu(this.readBytes(t),a)}writeBoolean(t){return this.writeUint8(t?255:0),this}writeInt8(t){return this.ensureAvailable(1),this._data.setInt8(this.offset++,t),this._updateLastWrittenByte(),this}writeUint8(t){return this.ensureAvailable(1),this._data.setUint8(this.offset++,t),this._updateLastWrittenByte(),this}writeByte(t){return this.writeUint8(t)}writeBytes(t){this.ensureAvailable(t.length);for(let a=0;a<t.length;a++)this._data.setUint8(this.offset++,t[a]);return this._updateLastWrittenByte(),this}writeInt16(t){return this.ensureAvailable(2),this._data.setInt16(this.offset,t,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeUint16(t){return this.ensureAvailable(2),this._data.setUint16(this.offset,t,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeInt32(t){return this.ensureAvailable(4),this._data.setInt32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeUint32(t){return this.ensureAvailable(4),this._data.setUint32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat32(t){return this.ensureAvailable(4),this._data.setFloat32(this.offset,t,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat64(t){return this.ensureAvailable(8),this._data.setFloat64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigInt64(t){return this.ensureAvailable(8),this._data.setBigInt64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigUint64(t){return this.ensureAvailable(8),this._data.setBigUint64(this.offset,t,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeChar(t){return this.writeUint8(t.charCodeAt(0))}writeChars(t){for(let a=0;a<t.length;a++)this.writeUint8(t.charCodeAt(a));return this}writeUtf8(t){return this.writeBytes(o1(t))}toArray(){return new Uint8Array(this.buffer,this.byteOffset,this.lastWrittenByte)}getWrittenByteLength(){return this.lastWrittenByte-this.byteOffset}_updateLastWrittenByte(){this.offset>this.lastWrittenByte&&(this.lastWrittenByte=this.offset)}}function Hs(e){let t=e.length;for(;--t>=0;)e[t]=0}const c1=3,u1=258,om=29,p1=256,f1=p1+1+om,lm=30,m1=512,h1=new Array((f1+2)*2);Hs(h1);const g1=new Array(lm*2);Hs(g1);const b1=new Array(m1);Hs(b1);const x1=new Array(u1-c1+1);Hs(x1);const y1=new Array(om);Hs(y1);const v1=new Array(lm);Hs(v1);const w1=(e,t,a,r)=>{let n=e&65535|0,s=e>>>16&65535|0,l=0;for(;a!==0;){l=a>2e3?2e3:a,a-=l;do n=n+t[r++]|0,s=s+n|0;while(--l);n%=65521,s%=65521}return n|s<<16|0};var qd=w1;const k1=()=>{let e,t=[];for(var a=0;a<256;a++){e=a;for(var r=0;r<8;r++)e=e&1?3988292384^e>>>1:e>>>1;t[a]=e}return t},S1=new Uint32Array(k1()),L1=(e,t,a,r)=>{const n=S1,s=r+a;e^=-1;for(let l=r;l<s;l++)e=e>>>8^n[(e^t[l])&255];return e^-1};var qr=L1,Md={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"},dm={Z_NO_FLUSH:0,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_DEFLATED:8};const _1=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);var A1=function(e){const t=Array.prototype.slice.call(arguments,1);for(;t.length;){const a=t.shift();if(a){if(typeof a!="object")throw new TypeError(a+"must be non-object");for(const r in a)_1(a,r)&&(e[r]=a[r])}}return e},P1=e=>{let t=0;for(let r=0,n=e.length;r<n;r++)t+=e[r].length;const a=new Uint8Array(t);for(let r=0,n=0,s=e.length;r<s;r++){let l=e[r];a.set(l,n),n+=l.length}return a},cm={assign:A1,flattenChunks:P1};let um=!0;try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{um=!1}const $i=new Uint8Array(256);for(let e=0;e<256;e++)$i[e]=e>=252?6:e>=248?5:e>=240?4:e>=224?3:e>=192?2:1;$i[254]=$i[254]=1;var N1=e=>{if(typeof TextEncoder=="function"&&TextEncoder.prototype.encode)return new TextEncoder().encode(e);let t,a,r,n,s,l=e.length,i=0;for(n=0;n<l;n++)a=e.charCodeAt(n),(a&64512)===55296&&n+1<l&&(r=e.charCodeAt(n+1),(r&64512)===56320&&(a=65536+(a-55296<<10)+(r-56320),n++)),i+=a<128?1:a<2048?2:a<65536?3:4;for(t=new Uint8Array(i),s=0,n=0;s<i;n++)a=e.charCodeAt(n),(a&64512)===55296&&n+1<l&&(r=e.charCodeAt(n+1),(r&64512)===56320&&(a=65536+(a-55296<<10)+(r-56320),n++)),a<128?t[s++]=a:a<2048?(t[s++]=192|a>>>6,t[s++]=128|a&63):a<65536?(t[s++]=224|a>>>12,t[s++]=128|a>>>6&63,t[s++]=128|a&63):(t[s++]=240|a>>>18,t[s++]=128|a>>>12&63,t[s++]=128|a>>>6&63,t[s++]=128|a&63);return t};const $1=(e,t)=>{if(t<65534&&e.subarray&&um)return String.fromCharCode.apply(null,e.length===t?e:e.subarray(0,t));let a="";for(let r=0;r<t;r++)a+=String.fromCharCode(e[r]);return a};var T1=(e,t)=>{const a=t||e.length;if(typeof TextDecoder=="function"&&TextDecoder.prototype.decode)return new TextDecoder().decode(e.subarray(0,t));let r,n;const s=new Array(a*2);for(n=0,r=0;r<a;){let l=e[r++];if(l<128){s[n++]=l;continue}let i=$i[l];if(i>4){s[n++]=65533,r+=i-1;continue}for(l&=i===2?31:i===3?15:7;i>1&&r<a;)l=l<<6|e[r++]&63,i--;if(i>1){s[n++]=65533;continue}l<65536?s[n++]=l:(l-=65536,s[n++]=55296|l>>10&1023,s[n++]=56320|l&1023)}return $1(s,n)},E1=(e,t)=>{t=t||e.length,t>e.length&&(t=e.length);let a=t-1;for(;a>=0&&(e[a]&192)===128;)a--;return a<0||a===0?t:a+$i[e[a]]>t?a:t},Id={string2buf:N1,buf2string:T1,utf8border:E1};function j1(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}var C1=j1;const Po=16209,q1=16191;var M1=function(t,a){let r,n,s,l,i,d,c,f,h,y,p,w,b,_,S,A,L,k,I,j,W,F,q,J;const P=t.state;r=t.next_in,q=t.input,n=r+(t.avail_in-5),s=t.next_out,J=t.output,l=s-(a-t.avail_out),i=s+(t.avail_out-257),d=P.dmax,c=P.wsize,f=P.whave,h=P.wnext,y=P.window,p=P.hold,w=P.bits,b=P.lencode,_=P.distcode,S=(1<<P.lenbits)-1,A=(1<<P.distbits)-1;e:do{w<15&&(p+=q[r++]<<w,w+=8,p+=q[r++]<<w,w+=8),L=b[p&S];t:for(;;){if(k=L>>>24,p>>>=k,w-=k,k=L>>>16&255,k===0)J[s++]=L&65535;else if(k&16){I=L&65535,k&=15,k&&(w<k&&(p+=q[r++]<<w,w+=8),I+=p&(1<<k)-1,p>>>=k,w-=k),w<15&&(p+=q[r++]<<w,w+=8,p+=q[r++]<<w,w+=8),L=_[p&A];a:for(;;){if(k=L>>>24,p>>>=k,w-=k,k=L>>>16&255,k&16){if(j=L&65535,k&=15,w<k&&(p+=q[r++]<<w,w+=8,w<k&&(p+=q[r++]<<w,w+=8)),j+=p&(1<<k)-1,j>d){t.msg="invalid distance too far back",P.mode=Po;break e}if(p>>>=k,w-=k,k=s-l,j>k){if(k=j-k,k>f&&P.sane){t.msg="invalid distance too far back",P.mode=Po;break e}if(W=0,F=y,h===0){if(W+=c-k,k<I){I-=k;do J[s++]=y[W++];while(--k);W=s-j,F=J}}else if(h<k){if(W+=c+h-k,k-=h,k<I){I-=k;do J[s++]=y[W++];while(--k);if(W=0,h<I){k=h,I-=k;do J[s++]=y[W++];while(--k);W=s-j,F=J}}}else if(W+=h-k,k<I){I-=k;do J[s++]=y[W++];while(--k);W=s-j,F=J}for(;I>2;)J[s++]=F[W++],J[s++]=F[W++],J[s++]=F[W++],I-=3;I&&(J[s++]=F[W++],I>1&&(J[s++]=F[W++]))}else{W=s-j;do J[s++]=J[W++],J[s++]=J[W++],J[s++]=J[W++],I-=3;while(I>2);I&&(J[s++]=J[W++],I>1&&(J[s++]=J[W++]))}}else if(k&64){t.msg="invalid distance code",P.mode=Po;break e}else{L=_[(L&65535)+(p&(1<<k)-1)];continue a}break}}else if(k&64)if(k&32){P.mode=q1;break e}else{t.msg="invalid literal/length code",P.mode=Po;break e}else{L=b[(L&65535)+(p&(1<<k)-1)];continue t}break}}while(r<n&&s<i);I=w>>3,r-=I,w-=I<<3,p&=(1<<w)-1,t.next_in=r,t.next_out=s,t.avail_in=r<n?5+(n-r):5-(r-n),t.avail_out=s<i?257+(i-s):257-(s-i),P.hold=p,P.bits=w};const $s=15,Uu=852,Hu=592,Ku=0,Ql=1,Gu=2,I1=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),D1=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78]),R1=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),F1=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]),O1=(e,t,a,r,n,s,l,i)=>{const d=i.bits;let c=0,f=0,h=0,y=0,p=0,w=0,b=0,_=0,S=0,A=0,L,k,I,j,W,F=null,q;const J=new Uint16Array($s+1),P=new Uint16Array($s+1);let C=null,M,D,Q;for(c=0;c<=$s;c++)J[c]=0;for(f=0;f<r;f++)J[t[a+f]]++;for(p=d,y=$s;y>=1&&J[y]===0;y--);if(p>y&&(p=y),y===0)return n[s++]=1<<24|64<<16|0,n[s++]=1<<24|64<<16|0,i.bits=1,0;for(h=1;h<y&&J[h]===0;h++);for(p<h&&(p=h),_=1,c=1;c<=$s;c++)if(_<<=1,_-=J[c],_<0)return-1;if(_>0&&(e===Ku||y!==1))return-1;for(P[1]=0,c=1;c<$s;c++)P[c+1]=P[c]+J[c];for(f=0;f<r;f++)t[a+f]!==0&&(l[P[t[a+f]]++]=f);if(e===Ku?(F=C=l,q=20):e===Ql?(F=I1,C=D1,q=257):(F=R1,C=F1,q=0),A=0,f=0,c=h,W=s,w=p,b=0,I=-1,S=1<<p,j=S-1,e===Ql&&S>Uu||e===Gu&&S>Hu)return 1;for(;;){M=c-b,l[f]+1<q?(D=0,Q=l[f]):l[f]>=q?(D=C[l[f]-q],Q=F[l[f]-q]):(D=96,Q=0),L=1<<c-b,k=1<<w,h=k;do k-=L,n[W+(A>>b)+k]=M<<24|D<<16|Q|0;while(k!==0);for(L=1<<c-1;A&L;)L>>=1;if(L!==0?(A&=L-1,A+=L):A=0,f++,--J[c]===0){if(c===y)break;c=t[a+l[f]]}if(c>p&&(A&j)!==I){for(b===0&&(b=p),W+=h,w=c-b,_=1<<w;w+b<y&&(_-=J[w+b],!(_<=0));)w++,_<<=1;if(S+=1<<w,e===Ql&&S>Uu||e===Gu&&S>Hu)return 1;I=A&j,n[I]=p<<24|w<<16|W-s|0}}return A!==0&&(n[W+A]=c-b<<24|64<<16|0),i.bits=p,0};var Pi=O1;const B1=0,pm=1,fm=2,{Z_FINISH:zu,Z_BLOCK:U1,Z_TREES:No,Z_OK:ds,Z_STREAM_END:H1,Z_NEED_DICT:K1,Z_STREAM_ERROR:cr,Z_DATA_ERROR:mm,Z_MEM_ERROR:hm,Z_BUF_ERROR:G1,Z_DEFLATED:Wu}=dm,sl=16180,Vu=16181,Ju=16182,Yu=16183,Xu=16184,Zu=16185,Qu=16186,ep=16187,tp=16188,ap=16189,Xo=16190,ln=16191,ed=16192,rp=16193,td=16194,np=16195,sp=16196,ip=16197,op=16198,$o=16199,To=16200,lp=16201,dp=16202,cp=16203,up=16204,pp=16205,ad=16206,fp=16207,mp=16208,Kt=16209,gm=16210,bm=16211,z1=852,W1=592,V1=15,J1=V1,hp=e=>(e>>>24&255)+(e>>>8&65280)+((e&65280)<<8)+((e&255)<<24);function Y1(){this.strm=null,this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}const us=e=>{if(!e)return 1;const t=e.state;return!t||t.strm!==e||t.mode<sl||t.mode>bm?1:0},xm=e=>{if(us(e))return cr;const t=e.state;return e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=t.wrap&1),t.mode=sl,t.last=0,t.havedict=0,t.flags=-1,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new Int32Array(z1),t.distcode=t.distdyn=new Int32Array(W1),t.sane=1,t.back=-1,ds},ym=e=>{if(us(e))return cr;const t=e.state;return t.wsize=0,t.whave=0,t.wnext=0,xm(e)},vm=(e,t)=>{let a;if(us(e))return cr;const r=e.state;return t<0?(a=0,t=-t):(a=(t>>4)+5,t<48&&(t&=15)),t&&(t<8||t>15)?cr:(r.window!==null&&r.wbits!==t&&(r.window=null),r.wrap=a,r.wbits=t,ym(e))},wm=(e,t)=>{if(!e)return cr;const a=new Y1;e.state=a,a.strm=e,a.window=null,a.mode=sl;const r=vm(e,t);return r!==ds&&(e.state=null),r},X1=e=>wm(e,J1);let gp=!0,rd,nd;const Z1=e=>{if(gp){rd=new Int32Array(512),nd=new Int32Array(32);let t=0;for(;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(Pi(pm,e.lens,0,288,rd,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;Pi(fm,e.lens,0,32,nd,0,e.work,{bits:5}),gp=!1}e.lencode=rd,e.lenbits=9,e.distcode=nd,e.distbits=5},km=(e,t,a,r)=>{let n;const s=e.state;return s.window===null&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new Uint8Array(s.wsize)),r>=s.wsize?(s.window.set(t.subarray(a-s.wsize,a),0),s.wnext=0,s.whave=s.wsize):(n=s.wsize-s.wnext,n>r&&(n=r),s.window.set(t.subarray(a-r,a-r+n),s.wnext),r-=n,r?(s.window.set(t.subarray(a-r,a),0),s.wnext=r,s.whave=s.wsize):(s.wnext+=n,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=n))),0},Q1=(e,t)=>{let a,r,n,s,l,i,d,c,f,h,y,p,w,b,_=0,S,A,L,k,I,j,W,F;const q=new Uint8Array(4);let J,P;const C=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(us(e)||!e.output||!e.input&&e.avail_in!==0)return cr;a=e.state,a.mode===ln&&(a.mode=ed),l=e.next_out,n=e.output,d=e.avail_out,s=e.next_in,r=e.input,i=e.avail_in,c=a.hold,f=a.bits,h=i,y=d,F=ds;e:for(;;)switch(a.mode){case sl:if(a.wrap===0){a.mode=ed;break}for(;f<16;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(a.wrap&2&&c===35615){a.wbits===0&&(a.wbits=15),a.check=0,q[0]=c&255,q[1]=c>>>8&255,a.check=qr(a.check,q,2,0),c=0,f=0,a.mode=Vu;break}if(a.head&&(a.head.done=!1),!(a.wrap&1)||(((c&255)<<8)+(c>>8))%31){e.msg="incorrect header check",a.mode=Kt;break}if((c&15)!==Wu){e.msg="unknown compression method",a.mode=Kt;break}if(c>>>=4,f-=4,W=(c&15)+8,a.wbits===0&&(a.wbits=W),W>15||W>a.wbits){e.msg="invalid window size",a.mode=Kt;break}a.dmax=1<<a.wbits,a.flags=0,e.adler=a.check=1,a.mode=c&512?ap:ln,c=0,f=0;break;case Vu:for(;f<16;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(a.flags=c,(a.flags&255)!==Wu){e.msg="unknown compression method",a.mode=Kt;break}if(a.flags&57344){e.msg="unknown header flags set",a.mode=Kt;break}a.head&&(a.head.text=c>>8&1),a.flags&512&&a.wrap&4&&(q[0]=c&255,q[1]=c>>>8&255,a.check=qr(a.check,q,2,0)),c=0,f=0,a.mode=Ju;case Ju:for(;f<32;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}a.head&&(a.head.time=c),a.flags&512&&a.wrap&4&&(q[0]=c&255,q[1]=c>>>8&255,q[2]=c>>>16&255,q[3]=c>>>24&255,a.check=qr(a.check,q,4,0)),c=0,f=0,a.mode=Yu;case Yu:for(;f<16;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}a.head&&(a.head.xflags=c&255,a.head.os=c>>8),a.flags&512&&a.wrap&4&&(q[0]=c&255,q[1]=c>>>8&255,a.check=qr(a.check,q,2,0)),c=0,f=0,a.mode=Xu;case Xu:if(a.flags&1024){for(;f<16;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}a.length=c,a.head&&(a.head.extra_len=c),a.flags&512&&a.wrap&4&&(q[0]=c&255,q[1]=c>>>8&255,a.check=qr(a.check,q,2,0)),c=0,f=0}else a.head&&(a.head.extra=null);a.mode=Zu;case Zu:if(a.flags&1024&&(p=a.length,p>i&&(p=i),p&&(a.head&&(W=a.head.extra_len-a.length,a.head.extra||(a.head.extra=new Uint8Array(a.head.extra_len)),a.head.extra.set(r.subarray(s,s+p),W)),a.flags&512&&a.wrap&4&&(a.check=qr(a.check,r,p,s)),i-=p,s+=p,a.length-=p),a.length))break e;a.length=0,a.mode=Qu;case Qu:if(a.flags&2048){if(i===0)break e;p=0;do W=r[s+p++],a.head&&W&&a.length<65536&&(a.head.name+=String.fromCharCode(W));while(W&&p<i);if(a.flags&512&&a.wrap&4&&(a.check=qr(a.check,r,p,s)),i-=p,s+=p,W)break e}else a.head&&(a.head.name=null);a.length=0,a.mode=ep;case ep:if(a.flags&4096){if(i===0)break e;p=0;do W=r[s+p++],a.head&&W&&a.length<65536&&(a.head.comment+=String.fromCharCode(W));while(W&&p<i);if(a.flags&512&&a.wrap&4&&(a.check=qr(a.check,r,p,s)),i-=p,s+=p,W)break e}else a.head&&(a.head.comment=null);a.mode=tp;case tp:if(a.flags&512){for(;f<16;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(a.wrap&4&&c!==(a.check&65535)){e.msg="header crc mismatch",a.mode=Kt;break}c=0,f=0}a.head&&(a.head.hcrc=a.flags>>9&1,a.head.done=!0),e.adler=a.check=0,a.mode=ln;break;case ap:for(;f<32;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}e.adler=a.check=hp(c),c=0,f=0,a.mode=Xo;case Xo:if(a.havedict===0)return e.next_out=l,e.avail_out=d,e.next_in=s,e.avail_in=i,a.hold=c,a.bits=f,K1;e.adler=a.check=1,a.mode=ln;case ln:if(t===U1||t===No)break e;case ed:if(a.last){c>>>=f&7,f-=f&7,a.mode=ad;break}for(;f<3;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}switch(a.last=c&1,c>>>=1,f-=1,c&3){case 0:a.mode=rp;break;case 1:if(Z1(a),a.mode=$o,t===No){c>>>=2,f-=2;break e}break;case 2:a.mode=sp;break;case 3:e.msg="invalid block type",a.mode=Kt}c>>>=2,f-=2;break;case rp:for(c>>>=f&7,f-=f&7;f<32;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if((c&65535)!==(c>>>16^65535)){e.msg="invalid stored block lengths",a.mode=Kt;break}if(a.length=c&65535,c=0,f=0,a.mode=td,t===No)break e;case td:a.mode=np;case np:if(p=a.length,p){if(p>i&&(p=i),p>d&&(p=d),p===0)break e;n.set(r.subarray(s,s+p),l),i-=p,s+=p,d-=p,l+=p,a.length-=p;break}a.mode=ln;break;case sp:for(;f<14;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(a.nlen=(c&31)+257,c>>>=5,f-=5,a.ndist=(c&31)+1,c>>>=5,f-=5,a.ncode=(c&15)+4,c>>>=4,f-=4,a.nlen>286||a.ndist>30){e.msg="too many length or distance symbols",a.mode=Kt;break}a.have=0,a.mode=ip;case ip:for(;a.have<a.ncode;){for(;f<3;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}a.lens[C[a.have++]]=c&7,c>>>=3,f-=3}for(;a.have<19;)a.lens[C[a.have++]]=0;if(a.lencode=a.lendyn,a.lenbits=7,J={bits:a.lenbits},F=Pi(B1,a.lens,0,19,a.lencode,0,a.work,J),a.lenbits=J.bits,F){e.msg="invalid code lengths set",a.mode=Kt;break}a.have=0,a.mode=op;case op:for(;a.have<a.nlen+a.ndist;){for(;_=a.lencode[c&(1<<a.lenbits)-1],S=_>>>24,A=_>>>16&255,L=_&65535,!(S<=f);){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(L<16)c>>>=S,f-=S,a.lens[a.have++]=L;else{if(L===16){for(P=S+2;f<P;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(c>>>=S,f-=S,a.have===0){e.msg="invalid bit length repeat",a.mode=Kt;break}W=a.lens[a.have-1],p=3+(c&3),c>>>=2,f-=2}else if(L===17){for(P=S+3;f<P;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}c>>>=S,f-=S,W=0,p=3+(c&7),c>>>=3,f-=3}else{for(P=S+7;f<P;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}c>>>=S,f-=S,W=0,p=11+(c&127),c>>>=7,f-=7}if(a.have+p>a.nlen+a.ndist){e.msg="invalid bit length repeat",a.mode=Kt;break}for(;p--;)a.lens[a.have++]=W}}if(a.mode===Kt)break;if(a.lens[256]===0){e.msg="invalid code -- missing end-of-block",a.mode=Kt;break}if(a.lenbits=9,J={bits:a.lenbits},F=Pi(pm,a.lens,0,a.nlen,a.lencode,0,a.work,J),a.lenbits=J.bits,F){e.msg="invalid literal/lengths set",a.mode=Kt;break}if(a.distbits=6,a.distcode=a.distdyn,J={bits:a.distbits},F=Pi(fm,a.lens,a.nlen,a.ndist,a.distcode,0,a.work,J),a.distbits=J.bits,F){e.msg="invalid distances set",a.mode=Kt;break}if(a.mode=$o,t===No)break e;case $o:a.mode=To;case To:if(i>=6&&d>=258){e.next_out=l,e.avail_out=d,e.next_in=s,e.avail_in=i,a.hold=c,a.bits=f,M1(e,y),l=e.next_out,n=e.output,d=e.avail_out,s=e.next_in,r=e.input,i=e.avail_in,c=a.hold,f=a.bits,a.mode===ln&&(a.back=-1);break}for(a.back=0;_=a.lencode[c&(1<<a.lenbits)-1],S=_>>>24,A=_>>>16&255,L=_&65535,!(S<=f);){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(A&&!(A&240)){for(k=S,I=A,j=L;_=a.lencode[j+((c&(1<<k+I)-1)>>k)],S=_>>>24,A=_>>>16&255,L=_&65535,!(k+S<=f);){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}c>>>=k,f-=k,a.back+=k}if(c>>>=S,f-=S,a.back+=S,a.length=L,A===0){a.mode=pp;break}if(A&32){a.back=-1,a.mode=ln;break}if(A&64){e.msg="invalid literal/length code",a.mode=Kt;break}a.extra=A&15,a.mode=lp;case lp:if(a.extra){for(P=a.extra;f<P;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}a.length+=c&(1<<a.extra)-1,c>>>=a.extra,f-=a.extra,a.back+=a.extra}a.was=a.length,a.mode=dp;case dp:for(;_=a.distcode[c&(1<<a.distbits)-1],S=_>>>24,A=_>>>16&255,L=_&65535,!(S<=f);){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(!(A&240)){for(k=S,I=A,j=L;_=a.distcode[j+((c&(1<<k+I)-1)>>k)],S=_>>>24,A=_>>>16&255,L=_&65535,!(k+S<=f);){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}c>>>=k,f-=k,a.back+=k}if(c>>>=S,f-=S,a.back+=S,A&64){e.msg="invalid distance code",a.mode=Kt;break}a.offset=L,a.extra=A&15,a.mode=cp;case cp:if(a.extra){for(P=a.extra;f<P;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}a.offset+=c&(1<<a.extra)-1,c>>>=a.extra,f-=a.extra,a.back+=a.extra}if(a.offset>a.dmax){e.msg="invalid distance too far back",a.mode=Kt;break}a.mode=up;case up:if(d===0)break e;if(p=y-d,a.offset>p){if(p=a.offset-p,p>a.whave&&a.sane){e.msg="invalid distance too far back",a.mode=Kt;break}p>a.wnext?(p-=a.wnext,w=a.wsize-p):w=a.wnext-p,p>a.length&&(p=a.length),b=a.window}else b=n,w=l-a.offset,p=a.length;p>d&&(p=d),d-=p,a.length-=p;do n[l++]=b[w++];while(--p);a.length===0&&(a.mode=To);break;case pp:if(d===0)break e;n[l++]=a.length,d--,a.mode=To;break;case ad:if(a.wrap){for(;f<32;){if(i===0)break e;i--,c|=r[s++]<<f,f+=8}if(y-=d,e.total_out+=y,a.total+=y,a.wrap&4&&y&&(e.adler=a.check=a.flags?qr(a.check,n,y,l-y):qd(a.check,n,y,l-y)),y=d,a.wrap&4&&(a.flags?c:hp(c))!==a.check){e.msg="incorrect data check",a.mode=Kt;break}c=0,f=0}a.mode=fp;case fp:if(a.wrap&&a.flags){for(;f<32;){if(i===0)break e;i--,c+=r[s++]<<f,f+=8}if(a.wrap&4&&c!==(a.total&4294967295)){e.msg="incorrect length check",a.mode=Kt;break}c=0,f=0}a.mode=mp;case mp:F=H1;break e;case Kt:F=mm;break e;case gm:return hm;case bm:default:return cr}return e.next_out=l,e.avail_out=d,e.next_in=s,e.avail_in=i,a.hold=c,a.bits=f,(a.wsize||y!==e.avail_out&&a.mode<Kt&&(a.mode<ad||t!==zu))&&km(e,e.output,e.next_out,y-e.avail_out),h-=e.avail_in,y-=e.avail_out,e.total_in+=h,e.total_out+=y,a.total+=y,a.wrap&4&&y&&(e.adler=a.check=a.flags?qr(a.check,n,y,e.next_out-y):qd(a.check,n,y,e.next_out-y)),e.data_type=a.bits+(a.last?64:0)+(a.mode===ln?128:0)+(a.mode===$o||a.mode===td?256:0),(h===0&&y===0||t===zu)&&F===ds&&(F=G1),F},ey=e=>{if(us(e))return cr;let t=e.state;return t.window&&(t.window=null),e.state=null,ds},ty=(e,t)=>{if(us(e))return cr;const a=e.state;return a.wrap&2?(a.head=t,t.done=!1,ds):cr},ay=(e,t)=>{const a=t.length;let r,n,s;return us(e)||(r=e.state,r.wrap!==0&&r.mode!==Xo)?cr:r.mode===Xo&&(n=1,n=qd(n,t,a,0),n!==r.check)?mm:(s=km(e,t,a,a),s?(r.mode=gm,hm):(r.havedict=1,ds))};var ry=ym,ny=vm,sy=xm,iy=X1,oy=wm,ly=Q1,dy=ey,cy=ty,uy=ay,py="pako inflate (from Nodeca project)",dn={inflateReset:ry,inflateReset2:ny,inflateResetKeep:sy,inflateInit:iy,inflateInit2:oy,inflate:ly,inflateEnd:dy,inflateGetHeader:cy,inflateSetDictionary:uy,inflateInfo:py};function fy(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}var my=fy;const Sm=Object.prototype.toString,{Z_NO_FLUSH:hy,Z_FINISH:gy,Z_OK:Ti,Z_STREAM_END:sd,Z_NEED_DICT:id,Z_STREAM_ERROR:by,Z_DATA_ERROR:bp,Z_MEM_ERROR:xy}=dm;function Di(e){this.options=cm.assign({chunkSize:1024*64,windowBits:15,to:""},e||{});const t=this.options;t.raw&&t.windowBits>=0&&t.windowBits<16&&(t.windowBits=-t.windowBits,t.windowBits===0&&(t.windowBits=-15)),t.windowBits>=0&&t.windowBits<16&&!(e&&e.windowBits)&&(t.windowBits+=32),t.windowBits>15&&t.windowBits<48&&(t.windowBits&15||(t.windowBits|=15)),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new C1,this.strm.avail_out=0;let a=dn.inflateInit2(this.strm,t.windowBits);if(a!==Ti)throw new Error(Md[a]);if(this.header=new my,dn.inflateGetHeader(this.strm,this.header),t.dictionary&&(typeof t.dictionary=="string"?t.dictionary=Id.string2buf(t.dictionary):Sm.call(t.dictionary)==="[object ArrayBuffer]"&&(t.dictionary=new Uint8Array(t.dictionary)),t.raw&&(a=dn.inflateSetDictionary(this.strm,t.dictionary),a!==Ti)))throw new Error(Md[a])}Di.prototype.push=function(e,t){const a=this.strm,r=this.options.chunkSize,n=this.options.dictionary;let s,l,i;if(this.ended)return!1;for(t===~~t?l=t:l=t===!0?gy:hy,Sm.call(e)==="[object ArrayBuffer]"?a.input=new Uint8Array(e):a.input=e,a.next_in=0,a.avail_in=a.input.length;;){for(a.avail_out===0&&(a.output=new Uint8Array(r),a.next_out=0,a.avail_out=r),s=dn.inflate(a,l),s===id&&n&&(s=dn.inflateSetDictionary(a,n),s===Ti?s=dn.inflate(a,l):s===bp&&(s=id));a.avail_in>0&&s===sd&&a.state.wrap>0&&e[a.next_in]!==0;)dn.inflateReset(a),s=dn.inflate(a,l);switch(s){case by:case bp:case id:case xy:return this.onEnd(s),this.ended=!0,!1}if(i=a.avail_out,a.next_out&&(a.avail_out===0||s===sd))if(this.options.to==="string"){let d=Id.utf8border(a.output,a.next_out),c=a.next_out-d,f=Id.buf2string(a.output,d);a.next_out=c,a.avail_out=r-c,c&&a.output.set(a.output.subarray(d,d+c),0),this.onData(f)}else this.onData(a.output.length===a.next_out?a.output:a.output.subarray(0,a.next_out));if(!(s===Ti&&i===0)){if(s===sd)return s=dn.inflateEnd(this.strm),this.onEnd(s),this.ended=!0,!0;if(a.avail_in===0)break}}return!0};Di.prototype.onData=function(e){this.chunks.push(e)};Di.prototype.onEnd=function(e){e===Ti&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=cm.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg};function yy(e,t){const a=new Di(t);if(a.push(e),a.err)throw a.msg||Md[a.err];return a.result}var vy=Di,wy=yy,ky={Inflate:vy,inflate:wy};const{Inflate:Sy,inflate:Ly}=ky;var xp=Sy,_y=Ly;const Lm=[];for(let e=0;e<256;e++){let t=e;for(let a=0;a<8;a++)t&1?t=3988292384^t>>>1:t=t>>>1;Lm[e]=t}const yp=4294967295;function Ay(e,t,a){let r=e;for(let n=0;n<a;n++)r=Lm[(r^t[n])&255]^r>>>8;return r}function Py(e,t){return(Ay(yp,e,t)^yp)>>>0}function vp(e,t,a){const r=e.readUint32(),n=Py(new Uint8Array(e.buffer,e.byteOffset+e.offset-t-4,t),t);if(n!==r)throw new Error(`CRC mismatch for chunk ${a}. Expected ${r}, found ${n}`)}function _m(e,t,a){for(let r=0;r<a;r++)t[r]=e[r]}function Am(e,t,a,r){let n=0;for(;n<r;n++)t[n]=e[n];for(;n<a;n++)t[n]=e[n]+t[n-r]&255}function Pm(e,t,a,r){let n=0;if(a.length===0)for(;n<r;n++)t[n]=e[n];else for(;n<r;n++)t[n]=e[n]+a[n]&255}function Nm(e,t,a,r,n){let s=0;if(a.length===0){for(;s<n;s++)t[s]=e[s];for(;s<r;s++)t[s]=e[s]+(t[s-n]>>1)&255}else{for(;s<n;s++)t[s]=e[s]+(a[s]>>1)&255;for(;s<r;s++)t[s]=e[s]+(t[s-n]+a[s]>>1)&255}}function $m(e,t,a,r,n){let s=0;if(a.length===0){for(;s<n;s++)t[s]=e[s];for(;s<r;s++)t[s]=e[s]+t[s-n]&255}else{for(;s<n;s++)t[s]=e[s]+a[s]&255;for(;s<r;s++)t[s]=e[s]+Ny(t[s-n],a[s],a[s-n])&255}}function Ny(e,t,a){const r=e+t-a,n=Math.abs(r-e),s=Math.abs(r-t),l=Math.abs(r-a);return n<=s&&n<=l?e:s<=l?t:a}function $y(e,t,a,r,n,s){switch(e){case 0:_m(t,a,n);break;case 1:Am(t,a,n,s);break;case 2:Pm(t,a,r,n);break;case 3:Nm(t,a,r,n,s);break;case 4:$m(t,a,r,n,s);break;default:throw new Error(`Unsupported filter: ${e}`)}}const Ty=new Uint16Array([255]),Ey=new Uint8Array(Ty.buffer),jy=Ey[0]===255;function Cy(e){const{data:t,width:a,height:r,channels:n,depth:s}=e,l=[{x:0,y:0,xStep:8,yStep:8},{x:4,y:0,xStep:8,yStep:8},{x:0,y:4,xStep:4,yStep:8},{x:2,y:0,xStep:4,yStep:4},{x:0,y:2,xStep:2,yStep:4},{x:1,y:0,xStep:2,yStep:2},{x:0,y:1,xStep:1,yStep:2}],i=Math.ceil(s/8)*n,d=new Uint8Array(r*a*i);let c=0;for(let f=0;f<7;f++){const h=l[f],y=Math.ceil((a-h.x)/h.xStep),p=Math.ceil((r-h.y)/h.yStep);if(y<=0||p<=0)continue;const w=y*i,b=new Uint8Array(w);for(let _=0;_<p;_++){const S=t[c++],A=t.subarray(c,c+w);c+=w;const L=new Uint8Array(w);$y(S,A,L,b,w,i),b.set(L);for(let k=0;k<y;k++){const I=h.x+k*h.xStep,j=h.y+_*h.yStep;if(!(I>=a||j>=r))for(let W=0;W<i;W++)d[(j*a+I)*i+W]=L[k*i+W]}}}if(s===16){const f=new Uint16Array(d.buffer);if(jy)for(let h=0;h<f.length;h++)f[h]=qy(f[h]);return f}else return d}function qy(e){return(e&255)<<8|e>>8&255}const My=new Uint16Array([255]),Iy=new Uint8Array(My.buffer),Dy=Iy[0]===255,Ry=new Uint8Array(0);function wp(e){const{data:t,width:a,height:r,channels:n,depth:s}=e,l=Math.ceil(s/8)*n,i=Math.ceil(s/8*n*a),d=new Uint8Array(r*i);let c=Ry,f=0,h,y;for(let p=0;p<r;p++){switch(h=t.subarray(f+1,f+1+i),y=d.subarray(p*i,(p+1)*i),t[f]){case 0:_m(h,y,i);break;case 1:Am(h,y,i,l);break;case 2:Pm(h,y,c,i);break;case 3:Nm(h,y,c,i,l);break;case 4:$m(h,y,c,i,l);break;default:throw new Error(`Unsupported filter: ${t[f]}`)}c=y,f+=i+1}if(s===16){const p=new Uint16Array(d.buffer);if(Dy)for(let w=0;w<p.length;w++)p[w]=Fy(p[w]);return p}else return d}function Fy(e){return(e&255)<<8|e>>8&255}const Ro=Uint8Array.of(137,80,78,71,13,10,26,10);function kp(e){if(!Oy(e.readBytes(Ro.length)))throw new Error("wrong PNG signature")}function Oy(e){if(e.length<Ro.length)return!1;for(let t=0;t<Ro.length;t++)if(e[t]!==Ro[t])return!1;return!0}const By="tEXt",Uy=0,Tm=new TextDecoder("latin1");function Hy(e){if(Gy(e),e.length===0||e.length>79)throw new Error("keyword length must be between 1 and 79")}const Ky=/^[\u0000-\u00FF]*$/;function Gy(e){if(!Ky.test(e))throw new Error("invalid latin1 text")}function zy(e,t,a){const r=Em(t);e[r]=Wy(t,a-r.length-1)}function Em(e){for(e.mark();e.readByte()!==Uy;);const t=e.offset;e.reset();const a=Tm.decode(e.readBytes(t-e.offset-1));return e.skip(1),Hy(a),a}function Wy(e,t){return Tm.decode(e.readBytes(t))}const Ya={UNKNOWN:-1,GREYSCALE:0,TRUECOLOUR:2,INDEXED_COLOUR:3,GREYSCALE_ALPHA:4,TRUECOLOUR_ALPHA:6},od={UNKNOWN:-1,DEFLATE:0},Sp={UNKNOWN:-1,ADAPTIVE:0},ld={UNKNOWN:-1,NO_INTERLACE:0,ADAM7:1},Eo={NONE:0,BACKGROUND:1,PREVIOUS:2},dd={SOURCE:0,OVER:1};class Vy extends oc{constructor(a,r={}){super(a);Tt(this,"_checkCrc");Tt(this,"_inflator");Tt(this,"_png");Tt(this,"_apng");Tt(this,"_end");Tt(this,"_hasPalette");Tt(this,"_palette");Tt(this,"_hasTransparency");Tt(this,"_transparency");Tt(this,"_compressionMethod");Tt(this,"_filterMethod");Tt(this,"_interlaceMethod");Tt(this,"_colorType");Tt(this,"_isAnimated");Tt(this,"_numberOfFrames");Tt(this,"_numberOfPlays");Tt(this,"_frames");Tt(this,"_writingDataChunks");const{checkCrc:n=!1}=r;this._checkCrc=n,this._inflator=new xp,this._png={width:-1,height:-1,channels:-1,data:new Uint8Array(0),depth:1,text:{}},this._apng={width:-1,height:-1,channels:-1,depth:1,numberOfFrames:1,numberOfPlays:0,text:{},frames:[]},this._end=!1,this._hasPalette=!1,this._palette=[],this._hasTransparency=!1,this._transparency=new Uint16Array(0),this._compressionMethod=od.UNKNOWN,this._filterMethod=Sp.UNKNOWN,this._interlaceMethod=ld.UNKNOWN,this._colorType=Ya.UNKNOWN,this._isAnimated=!1,this._numberOfFrames=1,this._numberOfPlays=0,this._frames=[],this._writingDataChunks=!1,this.setBigEndian()}decode(){for(kp(this);!this._end;){const a=this.readUint32(),r=this.readChars(4);this.decodeChunk(a,r)}return this.decodeImage(),this._png}decodeApng(){for(kp(this);!this._end;){const a=this.readUint32(),r=this.readChars(4);this.decodeApngChunk(a,r)}return this.decodeApngImage(),this._apng}decodeChunk(a,r){const n=this.offset;switch(r){case"IHDR":this.decodeIHDR();break;case"PLTE":this.decodePLTE(a);break;case"IDAT":this.decodeIDAT(a);break;case"IEND":this._end=!0;break;case"tRNS":this.decodetRNS(a);break;case"iCCP":this.decodeiCCP(a);break;case By:zy(this._png.text,this,a);break;case"pHYs":this.decodepHYs();break;default:this.skip(a);break}if(this.offset-n!==a)throw new Error(`Length mismatch while decoding chunk ${r}`);this._checkCrc?vp(this,a+4,r):this.skip(4)}decodeApngChunk(a,r){const n=this.offset;switch(r!=="fdAT"&&r!=="IDAT"&&this._writingDataChunks&&this.pushDataToFrame(),r){case"acTL":this.decodeACTL();break;case"fcTL":this.decodeFCTL();break;case"fdAT":this.decodeFDAT(a);break;default:this.decodeChunk(a,r),this.offset=n+a;break}if(this.offset-n!==a)throw new Error(`Length mismatch while decoding chunk ${r}`);this._checkCrc?vp(this,a+4,r):this.skip(4)}decodeIHDR(){const a=this._png;a.width=this.readUint32(),a.height=this.readUint32(),a.depth=Jy(this.readUint8());const r=this.readUint8();this._colorType=r;let n;switch(r){case Ya.GREYSCALE:n=1;break;case Ya.TRUECOLOUR:n=3;break;case Ya.INDEXED_COLOUR:n=1;break;case Ya.GREYSCALE_ALPHA:n=2;break;case Ya.TRUECOLOUR_ALPHA:n=4;break;case Ya.UNKNOWN:default:throw new Error(`Unknown color type: ${r}`)}if(this._png.channels=n,this._compressionMethod=this.readUint8(),this._compressionMethod!==od.DEFLATE)throw new Error(`Unsupported compression method: ${this._compressionMethod}`);this._filterMethod=this.readUint8(),this._interlaceMethod=this.readUint8()}decodeACTL(){this._numberOfFrames=this.readUint32(),this._numberOfPlays=this.readUint32(),this._isAnimated=!0}decodeFCTL(){const a={sequenceNumber:this.readUint32(),width:this.readUint32(),height:this.readUint32(),xOffset:this.readUint32(),yOffset:this.readUint32(),delayNumber:this.readUint16(),delayDenominator:this.readUint16(),disposeOp:this.readUint8(),blendOp:this.readUint8(),data:new Uint8Array(0)};this._frames.push(a)}decodePLTE(a){if(a%3!==0)throw new RangeError(`PLTE field length must be a multiple of 3. Got ${a}`);const r=a/3;this._hasPalette=!0;const n=[];this._palette=n;for(let s=0;s<r;s++)n.push([this.readUint8(),this.readUint8(),this.readUint8()])}decodeIDAT(a){this._writingDataChunks=!0;const r=a,n=this.offset+this.byteOffset;if(this._inflator.push(new Uint8Array(this.buffer,n,r)),this._inflator.err)throw new Error(`Error while decompressing the data: ${this._inflator.err}`);this.skip(a)}decodeFDAT(a){this._writingDataChunks=!0;let r=a,n=this.offset+this.byteOffset;if(n+=4,r-=4,this._inflator.push(new Uint8Array(this.buffer,n,r)),this._inflator.err)throw new Error(`Error while decompressing the data: ${this._inflator.err}`);this.skip(a)}decodetRNS(a){switch(this._colorType){case Ya.GREYSCALE:case Ya.TRUECOLOUR:{if(a%2!==0)throw new RangeError(`tRNS chunk length must be a multiple of 2. Got ${a}`);if(a/2>this._png.width*this._png.height)throw new Error(`tRNS chunk contains more alpha values than there are pixels (${a/2} vs ${this._png.width*this._png.height})`);this._hasTransparency=!0,this._transparency=new Uint16Array(a/2);for(let r=0;r<a/2;r++)this._transparency[r]=this.readUint16();break}case Ya.INDEXED_COLOUR:{if(a>this._palette.length)throw new Error(`tRNS chunk contains more alpha values than there are palette colors (${a} vs ${this._palette.length})`);let r=0;for(;r<a;r++){const n=this.readByte();this._palette[r].push(n)}for(;r<this._palette.length;r++)this._palette[r].push(255);break}case Ya.UNKNOWN:case Ya.GREYSCALE_ALPHA:case Ya.TRUECOLOUR_ALPHA:default:throw new Error(`tRNS chunk is not supported for color type ${this._colorType}`)}}decodeiCCP(a){const r=Em(this),n=this.readUint8();if(n!==od.DEFLATE)throw new Error(`Unsupported iCCP compression method: ${n}`);const s=this.readBytes(a-r.length-2);this._png.iccEmbeddedProfile={name:r,profile:_y(s)}}decodepHYs(){const a=this.readUint32(),r=this.readUint32(),n=this.readByte();this._png.resolution={x:a,y:r,unit:n}}decodeApngImage(){this._apng.width=this._png.width,this._apng.height=this._png.height,this._apng.channels=this._png.channels,this._apng.depth=this._png.depth,this._apng.numberOfFrames=this._numberOfFrames,this._apng.numberOfPlays=this._numberOfPlays,this._apng.text=this._png.text,this._apng.resolution=this._png.resolution;for(let a=0;a<this._numberOfFrames;a++){const r={sequenceNumber:this._frames[a].sequenceNumber,delayNumber:this._frames[a].delayNumber,delayDenominator:this._frames[a].delayDenominator,data:this._apng.depth===8?new Uint8Array(this._apng.width*this._apng.height*this._apng.channels):new Uint16Array(this._apng.width*this._apng.height*this._apng.channels)},n=this._frames.at(a);if(n){if(n.data=wp({data:n.data,width:n.width,height:n.height,channels:this._apng.channels,depth:this._apng.depth}),this._hasPalette&&(this._apng.palette=this._palette),this._hasTransparency&&(this._apng.transparency=this._transparency),a===0||n.xOffset===0&&n.yOffset===0&&n.width===this._png.width&&n.height===this._png.height)r.data=n.data;else{const s=this._apng.frames.at(a-1);this.disposeFrame(n,s,r),this.addFrameDataToCanvas(r,n)}this._apng.frames.push(r)}}return this._apng}disposeFrame(a,r,n){switch(a.disposeOp){case Eo.NONE:break;case Eo.BACKGROUND:for(let s=0;s<this._png.height;s++)for(let l=0;l<this._png.width;l++){const i=(s*a.width+l)*this._png.channels;for(let d=0;d<this._png.channels;d++)n.data[i+d]=0}break;case Eo.PREVIOUS:n.data.set(r.data);break;default:throw new Error("Unknown disposeOp")}}addFrameDataToCanvas(a,r){const n=1<<this._png.depth,s=(l,i)=>{const d=((l+r.yOffset)*this._png.width+r.xOffset+i)*this._png.channels,c=(l*r.width+i)*this._png.channels;return{index:d,frameIndex:c}};switch(r.blendOp){case dd.SOURCE:for(let l=0;l<r.height;l++)for(let i=0;i<r.width;i++){const{index:d,frameIndex:c}=s(l,i);for(let f=0;f<this._png.channels;f++)a.data[d+f]=r.data[c+f]}break;case dd.OVER:for(let l=0;l<r.height;l++)for(let i=0;i<r.width;i++){const{index:d,frameIndex:c}=s(l,i);for(let f=0;f<this._png.channels;f++){const h=r.data[c+this._png.channels-1]/n,y=f%(this._png.channels-1)===0?1:r.data[c+f],p=Math.floor(h*y+(1-h)*a.data[d+f]);a.data[d+f]+=p}}break;default:throw new Error("Unknown blendOp")}}decodeImage(){var r;if(this._inflator.err)throw new Error(`Error while decompressing the data: ${this._inflator.err}`);const a=this._isAnimated?((r=this._frames)==null?void 0:r.at(0)).data:this._inflator.result;if(this._filterMethod!==Sp.ADAPTIVE)throw new Error(`Filter method ${this._filterMethod} not supported`);if(this._interlaceMethod===ld.NO_INTERLACE)this._png.data=wp({data:a,width:this._png.width,height:this._png.height,channels:this._png.channels,depth:this._png.depth});else if(this._interlaceMethod===ld.ADAM7)this._png.data=Cy({data:a,width:this._png.width,height:this._png.height,channels:this._png.channels,depth:this._png.depth});else throw new Error(`Interlace method ${this._interlaceMethod} not supported`);this._hasPalette&&(this._png.palette=this._palette),this._hasTransparency&&(this._png.transparency=this._transparency)}pushDataToFrame(){const a=this._inflator.result,r=this._frames.at(-1);r?r.data=a:this._frames.push({sequenceNumber:0,width:this._png.width,height:this._png.height,xOffset:0,yOffset:0,delayNumber:0,delayDenominator:0,disposeOp:Eo.NONE,blendOp:dd.SOURCE,data:a}),this._inflator=new xp,this._writingDataChunks=!1}}function Jy(e){if(e!==1&&e!==2&&e!==4&&e!==8&&e!==16)throw new Error(`invalid bit depth: ${e}`);return e}var Lp;(function(e){e[e.UNKNOWN=0]="UNKNOWN",e[e.METRE=1]="METRE"})(Lp||(Lp={}));function Yy(e,t){return new Vy(e,t).decode()}var Qe=function(){return typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this}();function cd(){Qe.console&&typeof Qe.console.log=="function"&&Qe.console.log.apply(Qe.console,arguments)}var Mt={log:cd,warn:function(e){Qe.console&&(typeof Qe.console.warn=="function"?Qe.console.warn.apply(Qe.console,arguments):cd.call(null,arguments))},error:function(e){Qe.console&&(typeof Qe.console.error=="function"?Qe.console.error.apply(Qe.console,arguments):cd(e))}};function ud(e,t,a){var r=new XMLHttpRequest;r.open("GET",e),r.responseType="blob",r.onload=function(){Qn(r.response,t,a)},r.onerror=function(){Mt.error("could not download file")},r.send()}function _p(e){var t=new XMLHttpRequest;t.open("HEAD",e,!1);try{t.send()}catch{}return t.status>=200&&t.status<=299}function jo(e){try{e.dispatchEvent(new MouseEvent("click"))}catch{var t=document.createEvent("MouseEvents");t.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),e.dispatchEvent(t)}}var Qn=Qe.saveAs||((typeof window>"u"?"undefined":jt(window))!=="object"||window!==Qe?function(){}:typeof HTMLAnchorElement<"u"&&"download"in HTMLAnchorElement.prototype?function(e,t,a){var r=Qe.URL||Qe.webkitURL,n=document.createElement("a");t=t||e.name||"download",n.download=t,n.rel="noopener",typeof e=="string"?(n.href=e,n.origin!==location.origin?_p(n.href)?ud(e,t,a):jo(n,n.target="_blank"):jo(n)):(n.href=r.createObjectURL(e),setTimeout(function(){r.revokeObjectURL(n.href)},4e4),setTimeout(function(){jo(n)},0))}:"msSaveOrOpenBlob"in navigator?function(e,t,a){if(t=t||e.name||"download",typeof e=="string")if(_p(e))ud(e,t,a);else{var r=document.createElement("a");r.href=e,r.target="_blank",setTimeout(function(){jo(r)})}else navigator.msSaveOrOpenBlob(function(n,s){return s===void 0?s={autoBom:!1}:jt(s)!=="object"&&(Mt.warn("Deprecated: Expected third argument to be a object"),s={autoBom:!s}),s.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(n.type)?new Blob(["\uFEFF",n],{type:n.type}):n}(e,a),t)}:function(e,t,a,r){if((r=r||open("","_blank"))&&(r.document.title=r.document.body.innerText="downloading..."),typeof e=="string")return ud(e,t,a);var n=e.type==="application/octet-stream",s=/constructor/i.test(Qe.HTMLElement)||Qe.safari,l=/CriOS\/[\d]+/.test(navigator.userAgent);if((l||n&&s)&&(typeof FileReader>"u"?"undefined":jt(FileReader))==="object"){var i=new FileReader;i.onloadend=function(){var f=i.result;f=l?f:f.replace(/^data:[^;]*;/,"data:attachment/file;"),r?r.location.href=f:location=f,r=null},i.readAsDataURL(e)}else{var d=Qe.URL||Qe.webkitURL,c=d.createObjectURL(e);r?r.location=c:location.href=c,r=null,setTimeout(function(){d.revokeObjectURL(c)},4e4)}});/**
 * A class to parse color values
 * @author Stoyan Stefanov <sstoo@gmail.com>
 * {@link   http://www.phpied.com/rgb-color-parser-in-javascript/}
 * @license Use it if you like it
 */function jm(e){var t;e=e||"",this.ok=!1,e.charAt(0)=="#"&&(e=e.substr(1,6)),e={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"00ffff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000000",blanchedalmond:"ffebcd",blue:"0000ff",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"00ffff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dodgerblue:"1e90ff",feldspar:"d19275",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"ff00ff",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgrey:"d3d3d3",lightgreen:"90ee90",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslateblue:"8470ff",lightslategray:"778899",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"00ff00",limegreen:"32cd32",linen:"faf0e6",magenta:"ff00ff",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370d8",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"d87093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",red:"ff0000",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",violetred:"d02090",wheat:"f5deb3",white:"ffffff",whitesmoke:"f5f5f5",yellow:"ffff00",yellowgreen:"9acd32"}[e=(e=e.replace(/ /g,"")).toLowerCase()]||e;for(var a=[{re:/^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/,example:["rgb(123, 234, 45)","rgb(255,234,245)"],process:function(i){return[parseInt(i[1]),parseInt(i[2]),parseInt(i[3])]}},{re:/^(\w{2})(\w{2})(\w{2})$/,example:["#00ff00","336699"],process:function(i){return[parseInt(i[1],16),parseInt(i[2],16),parseInt(i[3],16)]}},{re:/^(\w{1})(\w{1})(\w{1})$/,example:["#fb0","f0f"],process:function(i){return[parseInt(i[1]+i[1],16),parseInt(i[2]+i[2],16),parseInt(i[3]+i[3],16)]}}],r=0;r<a.length;r++){var n=a[r].re,s=a[r].process,l=n.exec(e);l&&(t=s(l),this.r=t[0],this.g=t[1],this.b=t[2],this.ok=!0)}this.r=this.r<0||isNaN(this.r)?0:this.r>255?255:this.r,this.g=this.g<0||isNaN(this.g)?0:this.g>255?255:this.g,this.b=this.b<0||isNaN(this.b)?0:this.b>255?255:this.b,this.toRGB=function(){return"rgb("+this.r+", "+this.g+", "+this.b+")"},this.toHex=function(){var i=this.r.toString(16),d=this.g.toString(16),c=this.b.toString(16);return i.length==1&&(i="0"+i),d.length==1&&(d="0"+d),c.length==1&&(c="0"+c),"#"+i+d+c}}var Fo=Qe.atob.bind(Qe),Ap=Qe.btoa.bind(Qe);/**
 * @license
 * Joseph Myers does not specify a particular license for his work.
 *
 * Author: Joseph Myers
 * Accessed from: http://www.myersdaily.org/joseph/javascript/md5.js
 *
 * Modified by: Owen Leong
 */function pd(e,t){var a=e[0],r=e[1],n=e[2],s=e[3];a=Na(a,r,n,s,t[0],7,-680876936),s=Na(s,a,r,n,t[1],12,-389564586),n=Na(n,s,a,r,t[2],17,606105819),r=Na(r,n,s,a,t[3],22,-1044525330),a=Na(a,r,n,s,t[4],7,-176418897),s=Na(s,a,r,n,t[5],12,1200080426),n=Na(n,s,a,r,t[6],17,-1473231341),r=Na(r,n,s,a,t[7],22,-45705983),a=Na(a,r,n,s,t[8],7,1770035416),s=Na(s,a,r,n,t[9],12,-1958414417),n=Na(n,s,a,r,t[10],17,-42063),r=Na(r,n,s,a,t[11],22,-1990404162),a=Na(a,r,n,s,t[12],7,1804603682),s=Na(s,a,r,n,t[13],12,-40341101),n=Na(n,s,a,r,t[14],17,-1502002290),a=$a(a,r=Na(r,n,s,a,t[15],22,1236535329),n,s,t[1],5,-165796510),s=$a(s,a,r,n,t[6],9,-1069501632),n=$a(n,s,a,r,t[11],14,643717713),r=$a(r,n,s,a,t[0],20,-373897302),a=$a(a,r,n,s,t[5],5,-701558691),s=$a(s,a,r,n,t[10],9,38016083),n=$a(n,s,a,r,t[15],14,-660478335),r=$a(r,n,s,a,t[4],20,-405537848),a=$a(a,r,n,s,t[9],5,568446438),s=$a(s,a,r,n,t[14],9,-1019803690),n=$a(n,s,a,r,t[3],14,-187363961),r=$a(r,n,s,a,t[8],20,1163531501),a=$a(a,r,n,s,t[13],5,-1444681467),s=$a(s,a,r,n,t[2],9,-51403784),n=$a(n,s,a,r,t[7],14,1735328473),a=Ta(a,r=$a(r,n,s,a,t[12],20,-1926607734),n,s,t[5],4,-378558),s=Ta(s,a,r,n,t[8],11,-2022574463),n=Ta(n,s,a,r,t[11],16,1839030562),r=Ta(r,n,s,a,t[14],23,-35309556),a=Ta(a,r,n,s,t[1],4,-1530992060),s=Ta(s,a,r,n,t[4],11,1272893353),n=Ta(n,s,a,r,t[7],16,-155497632),r=Ta(r,n,s,a,t[10],23,-1094730640),a=Ta(a,r,n,s,t[13],4,681279174),s=Ta(s,a,r,n,t[0],11,-358537222),n=Ta(n,s,a,r,t[3],16,-722521979),r=Ta(r,n,s,a,t[6],23,76029189),a=Ta(a,r,n,s,t[9],4,-640364487),s=Ta(s,a,r,n,t[12],11,-421815835),n=Ta(n,s,a,r,t[15],16,530742520),a=Ea(a,r=Ta(r,n,s,a,t[2],23,-995338651),n,s,t[0],6,-198630844),s=Ea(s,a,r,n,t[7],10,1126891415),n=Ea(n,s,a,r,t[14],15,-1416354905),r=Ea(r,n,s,a,t[5],21,-57434055),a=Ea(a,r,n,s,t[12],6,1700485571),s=Ea(s,a,r,n,t[3],10,-1894986606),n=Ea(n,s,a,r,t[10],15,-1051523),r=Ea(r,n,s,a,t[1],21,-2054922799),a=Ea(a,r,n,s,t[8],6,1873313359),s=Ea(s,a,r,n,t[15],10,-30611744),n=Ea(n,s,a,r,t[6],15,-1560198380),r=Ea(r,n,s,a,t[13],21,1309151649),a=Ea(a,r,n,s,t[4],6,-145523070),s=Ea(s,a,r,n,t[11],10,-1120210379),n=Ea(n,s,a,r,t[2],15,718787259),r=Ea(r,n,s,a,t[9],21,-343485551),e[0]=jn(a,e[0]),e[1]=jn(r,e[1]),e[2]=jn(n,e[2]),e[3]=jn(s,e[3])}function il(e,t,a,r,n,s){return t=jn(jn(t,e),jn(r,s)),jn(t<<n|t>>>32-n,a)}function Na(e,t,a,r,n,s,l){return il(t&a|~t&r,e,t,n,s,l)}function $a(e,t,a,r,n,s,l){return il(t&r|a&~r,e,t,n,s,l)}function Ta(e,t,a,r,n,s,l){return il(t^a^r,e,t,n,s,l)}function Ea(e,t,a,r,n,s,l){return il(a^(t|~r),e,t,n,s,l)}function Cm(e){var t,a=e.length,r=[1732584193,-271733879,-1732584194,271733878];for(t=64;t<=e.length;t+=64)pd(r,Xy(e.substring(t-64,t)));e=e.substring(t-64);var n=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];for(t=0;t<e.length;t++)n[t>>2]|=e.charCodeAt(t)<<(t%4<<3);if(n[t>>2]|=128<<(t%4<<3),t>55)for(pd(r,n),t=0;t<16;t++)n[t]=0;return n[14]=8*a,pd(r,n),r}function Xy(e){var t,a=[];for(t=0;t<64;t+=4)a[t>>2]=e.charCodeAt(t)+(e.charCodeAt(t+1)<<8)+(e.charCodeAt(t+2)<<16)+(e.charCodeAt(t+3)<<24);return a}var Pp="0123456789abcdef".split("");function Zy(e){for(var t="",a=0;a<4;a++)t+=Pp[e>>8*a+4&15]+Pp[e>>8*a&15];return t}function Qy(e){return String.fromCharCode(255&e,(65280&e)>>8,(16711680&e)>>16,(4278190080&e)>>24)}function Dd(e){return Cm(e).map(Qy).join("")}var ev=function(e){for(var t=0;t<e.length;t++)e[t]=Zy(e[t]);return e.join("")}(Cm("hello"))!="5d41402abc4b2a76b9719d911017c592";function jn(e,t){if(ev){var a=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(a>>16)<<16|65535&a}return e+t&4294967295}/**
 * @license
 * FPDF is released under a permissive license: there is no usage restriction.
 * You may embed it freely in your application (commercial or not), with or
 * without modifications.
 *
 * Reference: http://www.fpdf.org/en/script/script37.php
 */function Rd(e,t){var a,r,n,s;if(e!==a){for(var l=(n=e,s=1+(256/e.length|0),new Array(s+1).join(n)),i=[],d=0;d<256;d++)i[d]=d;var c=0;for(d=0;d<256;d++){var f=i[d];c=(c+f+l.charCodeAt(d))%256,i[d]=i[c],i[c]=f}a=e,r=i}else i=r;var h=t.length,y=0,p=0,w="";for(d=0;d<h;d++)p=(p+(f=i[y=(y+1)%256]))%256,i[y]=i[p],i[p]=f,l=i[(i[y]+i[p])%256],w+=String.fromCharCode(t.charCodeAt(d)^l);return w}/**
 * @license
 * Licensed under the MIT License.
 * http://opensource.org/licenses/mit-license
 * Author: Owen Leong (@owenl131)
 * Date: 15 Oct 2020
 * References:
 * https://www.cs.cmu.edu/~dst/Adobe/Gallery/anon21jul01-pdf-encryption.txt
 * https://github.com/foliojs/pdfkit/blob/master/lib/security.js
 * http://www.fpdf.org/en/script/script37.php
 */var Np={print:4,modify:8,copy:16,"annot-forms":32};function Cs(e,t,a,r){this.v=1,this.r=2;var n=192;e.forEach(function(i){if(Np.perm!==void 0)throw new Error("Invalid permission: "+i);n+=Np[i]}),this.padding="(¿N^NuAd\0NVÿú\b..\0¶Ðh>/\f©þdSiz";var s=(t+this.padding).substr(0,32),l=(a+this.padding).substr(0,32);this.O=this.processOwnerPassword(s,l),this.P=-(1+(255^n)),this.encryptionKey=Dd(s+this.O+this.lsbFirstWord(this.P)+this.hexToBytes(r)).substr(0,5),this.U=Rd(this.encryptionKey,this.padding)}function qs(e){if(/[^\u0000-\u00ff]/.test(e))throw new Error("Invalid PDF Name Object: "+e+", Only accept ASCII characters.");for(var t="",a=e.length,r=0;r<a;r++){var n=e.charCodeAt(r);t+=n<33||n===35||n===37||n===40||n===41||n===47||n===60||n===62||n===91||n===93||n===123||n===125||n>126?"#"+("0"+n.toString(16)).slice(-2):e[r]}return t}function $p(e){if(jt(e)!=="object")throw new Error("Invalid Context passed to initialize PubSub (jsPDF-module)");var t={};this.subscribe=function(a,r,n){if(n=n||!1,typeof a!="string"||typeof r!="function"||typeof n!="boolean")throw new Error("Invalid arguments passed to PubSub.subscribe (jsPDF-module)");t.hasOwnProperty(a)||(t[a]={});var s=Math.random().toString(35);return t[a][s]=[r,!!n],s},this.unsubscribe=function(a){for(var r in t)if(t[r][a])return delete t[r][a],Object.keys(t[r]).length===0&&delete t[r],!0;return!1},this.publish=function(a){if(t.hasOwnProperty(a)){var r=Array.prototype.slice.call(arguments,1),n=[];for(var s in t[a]){var l=t[a][s];try{l[0].apply(e,r)}catch(i){Qe.console&&Mt.error("jsPDF PubSub Error",i.message,i)}l[1]&&n.push(s)}n.length&&n.forEach(this.unsubscribe)}},this.getTopics=function(){return t}}function Zo(e){if(!(this instanceof Zo))return new Zo(e);var t="opacity,stroke-opacity".split(",");for(var a in e)e.hasOwnProperty(a)&&t.indexOf(a)>=0&&(this[a]=e[a]);this.id="",this.objectNumber=-1}function qm(e,t){this.gState=e,this.matrix=t,this.id="",this.objectNumber=-1}function ts(e,t,a,r,n){if(!(this instanceof ts))return new ts(e,t,a,r,n);this.type=e==="axial"?2:3,this.coords=t,this.colors=a,qm.call(this,r,n)}function Ms(e,t,a,r,n){if(!(this instanceof Ms))return new Ms(e,t,a,r,n);this.boundingBox=e,this.xStep=t,this.yStep=a,this.stream="",this.cloneIndex=0,qm.call(this,r,n)}function He(e){var t,a=typeof arguments[0]=="string"?arguments[0]:"p",r=arguments[1],n=arguments[2],s=arguments[3],l=[],i=1,d=16,c="S",f=null;jt(e=e||{})==="object"&&(a=e.orientation,r=e.unit||r,n=e.format||n,s=e.compress||e.compressPdf||s,(f=e.encryption||null)!==null&&(f.userPassword=f.userPassword||"",f.ownerPassword=f.ownerPassword||"",f.userPermissions=f.userPermissions||[]),i=typeof e.userUnit=="number"?Math.abs(e.userUnit):1,e.precision!==void 0&&(t=e.precision),e.floatPrecision!==void 0&&(d=e.floatPrecision),c=e.defaultPathOperation||"S"),l=e.filters||(s===!0?["FlateEncode"]:l),r=r||"mm",a=(""+(a||"P")).toLowerCase();var h=e.putOnlyUsedFonts||!1,y={},p={internal:{},__private__:{}};p.__private__.PubSub=$p;var w="1.3",b=p.__private__.getPdfVersion=function(){return w};p.__private__.setPdfVersion=function(m){w=m};var _={a0:[2383.94,3370.39],a1:[1683.78,2383.94],a2:[1190.55,1683.78],a3:[841.89,1190.55],a4:[595.28,841.89],a5:[419.53,595.28],a6:[297.64,419.53],a7:[209.76,297.64],a8:[147.4,209.76],a9:[104.88,147.4],a10:[73.7,104.88],b0:[2834.65,4008.19],b1:[2004.09,2834.65],b2:[1417.32,2004.09],b3:[1000.63,1417.32],b4:[708.66,1000.63],b5:[498.9,708.66],b6:[354.33,498.9],b7:[249.45,354.33],b8:[175.75,249.45],b9:[124.72,175.75],b10:[87.87,124.72],c0:[2599.37,3676.54],c1:[1836.85,2599.37],c2:[1298.27,1836.85],c3:[918.43,1298.27],c4:[649.13,918.43],c5:[459.21,649.13],c6:[323.15,459.21],c7:[229.61,323.15],c8:[161.57,229.61],c9:[113.39,161.57],c10:[79.37,113.39],dl:[311.81,623.62],letter:[612,792],"government-letter":[576,756],legal:[612,1008],"junior-legal":[576,360],ledger:[1224,792],tabloid:[792,1224],"credit-card":[153,243]};p.__private__.getPageFormats=function(){return _};var S=p.__private__.getPageFormat=function(m){return _[m]};n=n||"a4";var A="compat",L="advanced",k=A;function I(){this.saveGraphicsState(),H(new Xe(it,0,0,-it,0,Un()*it).toString()+" cm"),this.setFontSize(this.getFontSize()/it),c="n",k=L}function j(){this.restoreGraphicsState(),c="S",k=A}var W=p.__private__.combineFontStyleAndFontWeight=function(m,N){if(m=="bold"&&N=="normal"||m=="bold"&&N==400||m=="normal"&&N=="italic"||m=="bold"&&N=="italic")throw new Error("Invalid Combination of fontweight and fontstyle");return N&&(m=N==400||N==="normal"?m==="italic"?"italic":"normal":N!=700&&N!=="bold"||m!=="normal"?(N==700?"bold":N)+""+m:"bold"),m};p.advancedAPI=function(m){var N=k===A;return N&&I.call(this),typeof m!="function"||(m(this),N&&j.call(this)),this},p.compatAPI=function(m){var N=k===L;return N&&j.call(this),typeof m!="function"||(m(this),N&&I.call(this)),this},p.isAdvancedAPI=function(){return k===L};var F,q=function(m){if(k!==L)throw new Error(m+" is only available in 'advanced' API mode. You need to call advancedAPI() first.")},J=p.roundToPrecision=p.__private__.roundToPrecision=function(m,N){var z=t||N;if(isNaN(m)||isNaN(z))throw new Error("Invalid argument passed to jsPDF.roundToPrecision");return m.toFixed(z).replace(/0+$/,"")};F=p.hpf=p.__private__.hpf=typeof d=="number"?function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.hpf");return J(m,d)}:d==="smart"?function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.hpf");return J(m,m>-1&&m<1?16:5)}:function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.hpf");return J(m,16)};var P=p.f2=p.__private__.f2=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.f2");return J(m,2)},C=p.__private__.f3=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.f3");return J(m,3)},M=p.scale=p.__private__.scale=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.scale");return k===A?m*it:k===L?m:void 0},D=function(m){return M(function(N){return k===A?Un()-N:k===L?N:void 0}(m))};p.__private__.setPrecision=p.setPrecision=function(m){typeof parseInt(m,10)=="number"&&(t=parseInt(m,10))};var Q,le="00000000000000000000000000000000",se=p.__private__.getFileId=function(){return le},X=p.__private__.setFileId=function(m){return le=m!==void 0&&/^[a-fA-F0-9]{32}$/.test(m)?m.toUpperCase():le.split("").map(function(){return"ABCDEF0123456789".charAt(Math.floor(16*Math.random()))}).join(""),f!==null&&(da=new Cs(f.userPermissions,f.userPassword,f.ownerPassword,le)),le};p.setFileId=function(m){return X(m),this},p.getFileId=function(){return se()};var ce=p.__private__.convertDateToPDFDate=function(m){var N=m.getTimezoneOffset(),z=N<0?"+":"-",ee=Math.floor(Math.abs(N/60)),ne=Math.abs(N%60),ye=[z,V(ee),"'",V(ne),"'"].join("");return["D:",m.getFullYear(),V(m.getMonth()+1),V(m.getDate()),V(m.getHours()),V(m.getMinutes()),V(m.getSeconds()),ye].join("")},me=p.__private__.convertPDFDateToDate=function(m){var N=parseInt(m.substr(2,4),10),z=parseInt(m.substr(6,2),10)-1,ee=parseInt(m.substr(8,2),10),ne=parseInt(m.substr(10,2),10),ye=parseInt(m.substr(12,2),10),we=parseInt(m.substr(14,2),10);return new Date(N,z,ee,ne,ye,we,0)},re=p.__private__.setCreationDate=function(m){var N;if(m===void 0&&(m=new Date),m instanceof Date)N=ce(m);else{if(!/^D:(20[0-2][0-9]|203[0-7]|19[7-9][0-9])(0[0-9]|1[0-2])([0-2][0-9]|3[0-1])(0[0-9]|1[0-9]|2[0-3])(0[0-9]|[1-5][0-9])(0[0-9]|[1-5][0-9])(\+0[0-9]|\+1[0-4]|-0[0-9]|-1[0-1])'(0[0-9]|[1-5][0-9])'?$/.test(m))throw new Error("Invalid argument passed to jsPDF.setCreationDate");N=m}return Q=N},v=p.__private__.getCreationDate=function(m){var N=Q;return m==="jsDate"&&(N=me(Q)),N};p.setCreationDate=function(m){return re(m),this},p.getCreationDate=function(m){return v(m)};var O,V=p.__private__.padd2=function(m){return("0"+parseInt(m)).slice(-2)},Y=p.__private__.padd2Hex=function(m){return("00"+(m=m.toString())).substr(m.length)},U=0,Z=[],de=[],ie=0,he=[],Se=[],Pe=!1,Ne=de;p.__private__.setCustomOutputDestination=function(m){Pe=!0,Ne=m};var Be=function(m){Pe||(Ne=m)};p.__private__.resetCustomOutputDestination=function(){Pe=!1,Ne=de};var H=p.__private__.out=function(m){return m=m.toString(),ie+=m.length+1,Ne.push(m),Ne},$e=p.__private__.write=function(m){return H(arguments.length===1?m.toString():Array.prototype.join.call(arguments," "))},ct=p.__private__.getArrayBuffer=function(m){for(var N=m.length,z=new ArrayBuffer(N),ee=new Uint8Array(z);N--;)ee[N]=m.charCodeAt(N);return z},Ve=[["Helvetica","helvetica","normal","WinAnsiEncoding"],["Helvetica-Bold","helvetica","bold","WinAnsiEncoding"],["Helvetica-Oblique","helvetica","italic","WinAnsiEncoding"],["Helvetica-BoldOblique","helvetica","bolditalic","WinAnsiEncoding"],["Courier","courier","normal","WinAnsiEncoding"],["Courier-Bold","courier","bold","WinAnsiEncoding"],["Courier-Oblique","courier","italic","WinAnsiEncoding"],["Courier-BoldOblique","courier","bolditalic","WinAnsiEncoding"],["Times-Roman","times","normal","WinAnsiEncoding"],["Times-Bold","times","bold","WinAnsiEncoding"],["Times-Italic","times","italic","WinAnsiEncoding"],["Times-BoldItalic","times","bolditalic","WinAnsiEncoding"],["ZapfDingbats","zapfdingbats","normal",null],["Symbol","symbol","normal",null]];p.__private__.getStandardFonts=function(){return Ve};var Le=e.fontSize||16;p.__private__.setFontSize=p.setFontSize=function(m){return Le=k===L?m/it:m,this};var Je,je=p.__private__.getFontSize=p.getFontSize=function(){return k===A?Le:Le*it},We=e.R2L||!1;p.__private__.setR2L=p.setR2L=function(m){return We=m,this},p.__private__.getR2L=p.getR2L=function(){return We};var Ge,_t=p.__private__.setZoomMode=function(m){if(/^(?:\d+\.\d*|\d*\.\d+|\d+)%$/.test(m))Je=m;else if(isNaN(m)){if([void 0,null,"fullwidth","fullheight","fullpage","original"].indexOf(m)===-1)throw new Error('zoom must be Integer (e.g. 2), a percentage Value (e.g. 300%) or fullwidth, fullheight, fullpage, original. "'+m+'" is not recognized.');Je=m}else Je=parseInt(m,10)};p.__private__.getZoomMode=function(){return Je};var bt,rt=p.__private__.setPageMode=function(m){if([void 0,null,"UseNone","UseOutlines","UseThumbs","FullScreen"].indexOf(m)==-1)throw new Error('Page mode must be one of UseNone, UseOutlines, UseThumbs, or FullScreen. "'+m+'" is not recognized.');Ge=m};p.__private__.getPageMode=function(){return Ge};var yt=p.__private__.setLayoutMode=function(m){if([void 0,null,"continuous","single","twoleft","tworight","two"].indexOf(m)==-1)throw new Error('Layout mode must be one of continuous, single, twoleft, tworight. "'+m+'" is not recognized.');bt=m};p.__private__.getLayoutMode=function(){return bt},p.__private__.setDisplayMode=p.setDisplayMode=function(m,N,z){return _t(m),yt(N),rt(z),this};var xt={title:"",subject:"",author:"",keywords:"",creator:""};p.__private__.getDocumentProperty=function(m){if(Object.keys(xt).indexOf(m)===-1)throw new Error("Invalid argument passed to jsPDF.getDocumentProperty");return xt[m]},p.__private__.getDocumentProperties=function(){return xt},p.__private__.setDocumentProperties=p.setProperties=p.setDocumentProperties=function(m){for(var N in xt)xt.hasOwnProperty(N)&&m[N]&&(xt[N]=m[N]);return this},p.__private__.setDocumentProperty=function(m,N){if(Object.keys(xt).indexOf(m)===-1)throw new Error("Invalid arguments passed to jsPDF.setDocumentProperty");return xt[m]=N};var De,it,Ke,Xt,kt,ut={},pt={},Ut=[],ze={},It={},Ze={},nt={},Ht=null,ft=0,Ye=[],At=new $p(p),qn=e.hotfixes||[],Aa={},Br={},_r=[],Xe=function m(N,z,ee,ne,ye,we){if(!(this instanceof m))return new m(N,z,ee,ne,ye,we);isNaN(N)&&(N=1),isNaN(z)&&(z=0),isNaN(ee)&&(ee=0),isNaN(ne)&&(ne=1),isNaN(ye)&&(ye=0),isNaN(we)&&(we=0),this._matrix=[N,z,ee,ne,ye,we]};Object.defineProperty(Xe.prototype,"sx",{get:function(){return this._matrix[0]},set:function(m){this._matrix[0]=m}}),Object.defineProperty(Xe.prototype,"shy",{get:function(){return this._matrix[1]},set:function(m){this._matrix[1]=m}}),Object.defineProperty(Xe.prototype,"shx",{get:function(){return this._matrix[2]},set:function(m){this._matrix[2]=m}}),Object.defineProperty(Xe.prototype,"sy",{get:function(){return this._matrix[3]},set:function(m){this._matrix[3]=m}}),Object.defineProperty(Xe.prototype,"tx",{get:function(){return this._matrix[4]},set:function(m){this._matrix[4]=m}}),Object.defineProperty(Xe.prototype,"ty",{get:function(){return this._matrix[5]},set:function(m){this._matrix[5]=m}}),Object.defineProperty(Xe.prototype,"a",{get:function(){return this._matrix[0]},set:function(m){this._matrix[0]=m}}),Object.defineProperty(Xe.prototype,"b",{get:function(){return this._matrix[1]},set:function(m){this._matrix[1]=m}}),Object.defineProperty(Xe.prototype,"c",{get:function(){return this._matrix[2]},set:function(m){this._matrix[2]=m}}),Object.defineProperty(Xe.prototype,"d",{get:function(){return this._matrix[3]},set:function(m){this._matrix[3]=m}}),Object.defineProperty(Xe.prototype,"e",{get:function(){return this._matrix[4]},set:function(m){this._matrix[4]=m}}),Object.defineProperty(Xe.prototype,"f",{get:function(){return this._matrix[5]},set:function(m){this._matrix[5]=m}}),Object.defineProperty(Xe.prototype,"rotation",{get:function(){return Math.atan2(this.shx,this.sx)}}),Object.defineProperty(Xe.prototype,"scaleX",{get:function(){return this.decompose().scale.sx}}),Object.defineProperty(Xe.prototype,"scaleY",{get:function(){return this.decompose().scale.sy}}),Object.defineProperty(Xe.prototype,"isIdentity",{get:function(){return this.sx===1&&this.shy===0&&this.shx===0&&this.sy===1&&this.tx===0&&this.ty===0}}),Xe.prototype.join=function(m){return[this.sx,this.shy,this.shx,this.sy,this.tx,this.ty].map(F).join(m)},Xe.prototype.multiply=function(m){var N=m.sx*this.sx+m.shy*this.shx,z=m.sx*this.shy+m.shy*this.sy,ee=m.shx*this.sx+m.sy*this.shx,ne=m.shx*this.shy+m.sy*this.sy,ye=m.tx*this.sx+m.ty*this.shx+this.tx,we=m.tx*this.shy+m.ty*this.sy+this.ty;return new Xe(N,z,ee,ne,ye,we)},Xe.prototype.decompose=function(){var m=this.sx,N=this.shy,z=this.shx,ee=this.sy,ne=this.tx,ye=this.ty,we=Math.sqrt(m*m+N*N),qe=(m/=we)*z+(N/=we)*ee;z-=m*qe,ee-=N*qe;var Re=Math.sqrt(z*z+ee*ee);return qe/=Re,m*(ee/=Re)<N*(z/=Re)&&(m=-m,N=-N,qe=-qe,we=-we),{scale:new Xe(we,0,0,Re,0,0),translate:new Xe(1,0,0,1,ne,ye),rotate:new Xe(m,N,-N,m,0,0),skew:new Xe(1,0,qe,1,0,0)}},Xe.prototype.toString=function(m){return this.join(" ")},Xe.prototype.inversed=function(){var m=this.sx,N=this.shy,z=this.shx,ee=this.sy,ne=this.tx,ye=this.ty,we=1/(m*ee-N*z),qe=ee*we,Re=-N*we,et=-z*we,ot=m*we;return new Xe(qe,Re,et,ot,-qe*ne-et*ye,-Re*ne-ot*ye)},Xe.prototype.applyToPoint=function(m){var N=m.x*this.sx+m.y*this.shx+this.tx,z=m.x*this.shy+m.y*this.sy+this.ty;return new Vr(N,z)},Xe.prototype.applyToRectangle=function(m){var N=this.applyToPoint(m),z=this.applyToPoint(new Vr(m.x+m.w,m.y+m.h));return new Zs(N.x,N.y,z.x-N.x,z.y-N.y)},Xe.prototype.clone=function(){var m=this.sx,N=this.shy,z=this.shx,ee=this.sy,ne=this.tx,ye=this.ty;return new Xe(m,N,z,ee,ne,ye)},p.Matrix=Xe;var Ur=p.matrixMult=function(m,N){return N.multiply(m)},Hr=new Xe(1,0,0,1,0,0);p.unitMatrix=p.identityMatrix=Hr;var Qa=function(m,N){if(!It[m]){var z=(N instanceof ts?"Sh":"P")+(Object.keys(ze).length+1).toString(10);N.id=z,It[m]=z,ze[z]=N,At.publish("addPattern",N)}};p.ShadingPattern=ts,p.TilingPattern=Ms,p.addShadingPattern=function(m,N){return q("addShadingPattern()"),Qa(m,N),this},p.beginTilingPattern=function(m){q("beginTilingPattern()"),Qs(m.boundingBox[0],m.boundingBox[1],m.boundingBox[2]-m.boundingBox[0],m.boundingBox[3]-m.boundingBox[1],m.matrix)},p.endTilingPattern=function(m,N){q("endTilingPattern()"),N.stream=Se[O].join(`
`),Qa(m,N),At.publish("endTilingPattern",N),_r.pop().restore()};var er,zt=p.__private__.newObject=function(){var m=ha();return ba(m,!0),m},ha=p.__private__.newObjectDeferred=function(){return U++,Z[U]=function(){return ie},U},ba=function(m,N){return N=typeof N=="boolean"&&N,Z[m]=ie,N&&H(m+" 0 obj"),m},Mn=p.__private__.newAdditionalObject=function(){var m={objId:ha(),content:""};return he.push(m),m},pn=ha(),ur=ha(),Ar=p.__private__.decodeColorString=function(m){var N=m.split(" ");if(N.length!==2||N[1]!=="g"&&N[1]!=="G")N.length!==5||N[4]!=="k"&&N[4]!=="K"||(N=[(1-N[0])*(1-N[3]),(1-N[1])*(1-N[3]),(1-N[2])*(1-N[3]),"r"]);else{var z=parseFloat(N[0]);N=[z,z,z,"r"]}for(var ee="#",ne=0;ne<3;ne++)ee+=("0"+Math.floor(255*parseFloat(N[ne])).toString(16)).slice(-2);return ee},pr=p.__private__.encodeColorString=function(m){var N;typeof m=="string"&&(m={ch1:m});var z=m.ch1,ee=m.ch2,ne=m.ch3,ye=m.ch4,we=m.pdfColorType==="draw"?["G","RG","K"]:["g","rg","k"];if(typeof z=="string"&&z.charAt(0)!=="#"){var qe=new jm(z);if(qe.ok)z=qe.toHex();else if(!/^\d*\.?\d*$/.test(z))throw new Error('Invalid color "'+z+'" passed to jsPDF.encodeColorString.')}if(typeof z=="string"&&/^#[0-9A-Fa-f]{3}$/.test(z)&&(z="#"+z[1]+z[1]+z[2]+z[2]+z[3]+z[3]),typeof z=="string"&&/^#[0-9A-Fa-f]{6}$/.test(z)){var Re=parseInt(z.substr(1),16);z=Re>>16&255,ee=Re>>8&255,ne=255&Re}if(ee===void 0||ye===void 0&&z===ee&&ee===ne)N=typeof z=="string"?z+" "+we[0]:m.precision===2?P(z/255)+" "+we[0]:C(z/255)+" "+we[0];else if(ye===void 0||jt(ye)==="object"){if(ye&&!isNaN(ye.a)&&ye.a===0)return["1.","1.","1.",we[1]].join(" ");N=typeof z=="string"?[z,ee,ne,we[1]].join(" "):m.precision===2?[P(z/255),P(ee/255),P(ne/255),we[1]].join(" "):[C(z/255),C(ee/255),C(ne/255),we[1]].join(" ")}else N=typeof z=="string"?[z,ee,ne,ye,we[2]].join(" "):m.precision===2?[P(z),P(ee),P(ne),P(ye),we[2]].join(" "):[C(z),C(ee),C(ne),C(ye),we[2]].join(" ");return N},fr=p.__private__.getFilters=function(){return l},tr=p.__private__.putStream=function(m){var N=(m=m||{}).data||"",z=m.filters||fr(),ee=m.alreadyAppliedFilters||[],ne=m.addLength1||!1,ye=N.length,we=m.objectId,qe=function(ca){return ca};if(f!==null&&we===void 0)throw new Error("ObjectId must be passed to putStream for file encryption");f!==null&&(qe=da.encryptor(we,0));var Re={};z===!0&&(z=["FlateEncode"]);var et=m.additionalKeyValues||[],ot=(Re=He.API.processDataByFilters!==void 0?He.API.processDataByFilters(N,z):{data:N,reverseChain:[]}).reverseChain+(Array.isArray(ee)?ee.join(" "):ee.toString());if(Re.data.length!==0&&(et.push({key:"Length",value:Re.data.length}),ne===!0&&et.push({key:"Length1",value:ye})),ot.length!=0)if(ot.split("/").length-1==1)et.push({key:"Filter",value:ot});else{et.push({key:"Filter",value:"["+ot+"]"});for(var St=0;St<et.length;St+=1)if(et[St].key==="DecodeParms"){for(var Gt=[],oa=0;oa<Re.reverseChain.split("/").length-1;oa+=1)Gt.push("null");Gt.push(et[St].value),et[St].value="["+Gt.join(" ")+"]"}}H("<<");for(var Dt=0;Dt<et.length;Dt++)H("/"+et[Dt].key+" "+et[Dt].value);H(">>"),Re.data.length!==0&&(H("stream"),H(qe(Re.data)),H("endstream"))},In=p.__private__.putPage=function(m){var N=m.number,z=m.data,ee=m.objId,ne=m.contentsObjId;ba(ee,!0),H("<</Type /Page"),H("/Parent "+m.rootDictionaryObjId+" 0 R"),H("/Resources "+m.resourceDictionaryObjId+" 0 R"),H("/MediaBox ["+parseFloat(F(m.mediaBox.bottomLeftX))+" "+parseFloat(F(m.mediaBox.bottomLeftY))+" "+F(m.mediaBox.topRightX)+" "+F(m.mediaBox.topRightY)+"]"),m.cropBox!==null&&H("/CropBox ["+F(m.cropBox.bottomLeftX)+" "+F(m.cropBox.bottomLeftY)+" "+F(m.cropBox.topRightX)+" "+F(m.cropBox.topRightY)+"]"),m.bleedBox!==null&&H("/BleedBox ["+F(m.bleedBox.bottomLeftX)+" "+F(m.bleedBox.bottomLeftY)+" "+F(m.bleedBox.topRightX)+" "+F(m.bleedBox.topRightY)+"]"),m.trimBox!==null&&H("/TrimBox ["+F(m.trimBox.bottomLeftX)+" "+F(m.trimBox.bottomLeftY)+" "+F(m.trimBox.topRightX)+" "+F(m.trimBox.topRightY)+"]"),m.artBox!==null&&H("/ArtBox ["+F(m.artBox.bottomLeftX)+" "+F(m.artBox.bottomLeftY)+" "+F(m.artBox.topRightX)+" "+F(m.artBox.topRightY)+"]"),typeof m.userUnit=="number"&&m.userUnit!==1&&H("/UserUnit "+m.userUnit),At.publish("putPage",{objId:ee,pageContext:Ye[N],pageNumber:N,page:z}),H("/Contents "+ne+" 0 R"),H(">>"),H("endobj");var ye=z.join(`
`);return k===L&&(ye+=`
Q`),ba(ne,!0),tr({data:ye,filters:fr(),objectId:ne}),H("endobj"),ee},Pr=p.__private__.putPages=function(){var m,N,z=[];for(m=1;m<=ft;m++)Ye[m].objId=ha(),Ye[m].contentsObjId=ha();for(m=1;m<=ft;m++)z.push(In({number:m,data:Se[m],objId:Ye[m].objId,contentsObjId:Ye[m].contentsObjId,mediaBox:Ye[m].mediaBox,cropBox:Ye[m].cropBox,bleedBox:Ye[m].bleedBox,trimBox:Ye[m].trimBox,artBox:Ye[m].artBox,userUnit:Ye[m].userUnit,rootDictionaryObjId:pn,resourceDictionaryObjId:ur}));ba(pn,!0),H("<</Type /Pages");var ee="/Kids [";for(N=0;N<ft;N++)ee+=z[N]+" 0 R ";H(ee+"]"),H("/Count "+ft),H(">>"),H("endobj"),At.publish("postPutPages")},Dn=function(m){At.publish("putFont",{font:m,out:H,newObject:zt,putStream:tr}),m.isAlreadyPutted!==!0&&(m.objectNumber=zt(),H("<<"),H("/Type /Font"),H("/BaseFont /"+qs(m.postScriptName)),H("/Subtype /Type1"),typeof m.encoding=="string"&&H("/Encoding /"+m.encoding),H("/FirstChar 32"),H("/LastChar 255"),H(">>"),H("endobj"))},fs=function(m){m.objectNumber=zt();var N=[];N.push({key:"Type",value:"/XObject"}),N.push({key:"Subtype",value:"/Form"}),N.push({key:"BBox",value:"["+[F(m.x),F(m.y),F(m.x+m.width),F(m.y+m.height)].join(" ")+"]"}),N.push({key:"Matrix",value:"["+m.matrix.toString()+"]"});var z=m.pages[1].join(`
`);tr({data:z,additionalKeyValues:N,objectId:m.objectNumber}),H("endobj")},ms=function(m,N){N||(N=21);var z=zt(),ee=function(we,qe){var Re,et=[],ot=1/(qe-1);for(Re=0;Re<1;Re+=ot)et.push(Re);if(et.push(1),we[0].offset!=0){var St={offset:0,color:we[0].color};we.unshift(St)}if(we[we.length-1].offset!=1){var Gt={offset:1,color:we[we.length-1].color};we.push(Gt)}for(var oa="",Dt=0,ca=0;ca<et.length;ca++){for(Re=et[ca];Re>we[Dt+1].offset;)Dt++;var la=we[Dt].offset,xa=(Re-la)/(we[Dt+1].offset-la),Xr=we[Dt].color,hr=we[Dt+1].color;oa+=Y(Math.round((1-xa)*Xr[0]+xa*hr[0]).toString(16))+Y(Math.round((1-xa)*Xr[1]+xa*hr[1]).toString(16))+Y(Math.round((1-xa)*Xr[2]+xa*hr[2]).toString(16))}return oa.trim()}(m.colors,N),ne=[];ne.push({key:"FunctionType",value:"0"}),ne.push({key:"Domain",value:"[0.0 1.0]"}),ne.push({key:"Size",value:"["+N+"]"}),ne.push({key:"BitsPerSample",value:"8"}),ne.push({key:"Range",value:"[0.0 1.0 0.0 1.0 0.0 1.0]"}),ne.push({key:"Decode",value:"[0.0 1.0 0.0 1.0 0.0 1.0]"}),tr({data:ee,additionalKeyValues:ne,alreadyAppliedFilters:["/ASCIIHexDecode"],objectId:z}),H("endobj"),m.objectNumber=zt(),H("<< /ShadingType "+m.type),H("/ColorSpace /DeviceRGB");var ye="/Coords ["+F(parseFloat(m.coords[0]))+" "+F(parseFloat(m.coords[1]))+" ";m.type===2?ye+=F(parseFloat(m.coords[2]))+" "+F(parseFloat(m.coords[3])):ye+=F(parseFloat(m.coords[2]))+" "+F(parseFloat(m.coords[3]))+" "+F(parseFloat(m.coords[4]))+" "+F(parseFloat(m.coords[5])),H(ye+="]"),m.matrix&&H("/Matrix ["+m.matrix.toString()+"]"),H("/Function "+z+" 0 R"),H("/Extend [true true]"),H(">>"),H("endobj")},hs=function(m,N){var z=ha(),ee=zt();N.push({resourcesOid:z,objectOid:ee}),m.objectNumber=ee;var ne=[];ne.push({key:"Type",value:"/Pattern"}),ne.push({key:"PatternType",value:"1"}),ne.push({key:"PaintType",value:"1"}),ne.push({key:"TilingType",value:"1"}),ne.push({key:"BBox",value:"["+m.boundingBox.map(F).join(" ")+"]"}),ne.push({key:"XStep",value:F(m.xStep)}),ne.push({key:"YStep",value:F(m.yStep)}),ne.push({key:"Resources",value:z+" 0 R"}),m.matrix&&ne.push({key:"Matrix",value:"["+m.matrix.toString()+"]"}),tr({data:m.stream,additionalKeyValues:ne,objectId:m.objectNumber}),H("endobj")},ol=function(m){for(var N in m.objectNumber=zt(),H("<<"),m)switch(N){case"opacity":H("/ca "+P(m[N]));break;case"stroke-opacity":H("/CA "+P(m[N]))}H(">>"),H("endobj")},Ks=function(m){ba(m.resourcesOid,!0),H("<<"),H("/ProcSet [/PDF /Text /ImageB /ImageC /ImageI]"),function(){for(var N in H("/Font <<"),ut)ut.hasOwnProperty(N)&&(h===!1||h===!0&&y.hasOwnProperty(N))&&H("/"+N+" "+ut[N].objectNumber+" 0 R");H(">>")}(),function(){if(Object.keys(ze).length>0){for(var N in H("/Shading <<"),ze)ze.hasOwnProperty(N)&&ze[N]instanceof ts&&ze[N].objectNumber>=0&&H("/"+N+" "+ze[N].objectNumber+" 0 R");At.publish("putShadingPatternDict"),H(">>")}}(),function(N){if(Object.keys(ze).length>0){for(var z in H("/Pattern <<"),ze)ze.hasOwnProperty(z)&&ze[z]instanceof p.TilingPattern&&ze[z].objectNumber>=0&&ze[z].objectNumber<N&&H("/"+z+" "+ze[z].objectNumber+" 0 R");At.publish("putTilingPatternDict"),H(">>")}}(m.objectOid),function(){if(Object.keys(Ze).length>0){var N;for(N in H("/ExtGState <<"),Ze)Ze.hasOwnProperty(N)&&Ze[N].objectNumber>=0&&H("/"+N+" "+Ze[N].objectNumber+" 0 R");At.publish("putGStateDict"),H(">>")}}(),function(){for(var N in H("/XObject <<"),Aa)Aa.hasOwnProperty(N)&&Aa[N].objectNumber>=0&&H("/"+N+" "+Aa[N].objectNumber+" 0 R");At.publish("putXobjectDict"),H(">>")}(),H(">>"),H("endobj")},Ri=function(m){pt[m.fontName]=pt[m.fontName]||{},pt[m.fontName][m.fontStyle]=m.id},Fi=function(m,N,z,ee,ne){var ye={id:"F"+(Object.keys(ut).length+1).toString(10),postScriptName:m,fontName:N,fontStyle:z,encoding:ee,isStandardFont:ne||!1,metadata:{}};return At.publish("addFont",{font:ye,instance:this}),ut[ye.id]=ye,Ri(ye),ye.id},ar=p.__private__.pdfEscape=p.pdfEscape=function(m,N){return function(z,ee){var ne,ye,we,qe,Re,et,ot,St,Gt;if(we=(ee=ee||{}).sourceEncoding||"Unicode",Re=ee.outputEncoding,(ee.autoencode||Re)&&ut[De].metadata&&ut[De].metadata[we]&&ut[De].metadata[we].encoding&&(qe=ut[De].metadata[we].encoding,!Re&&ut[De].encoding&&(Re=ut[De].encoding),!Re&&qe.codePages&&(Re=qe.codePages[0]),typeof Re=="string"&&(Re=qe[Re]),Re)){for(ot=!1,et=[],ne=0,ye=z.length;ne<ye;ne++)(St=Re[z.charCodeAt(ne)])?et.push(String.fromCharCode(St)):et.push(z[ne]),et[ne].charCodeAt(0)>>8&&(ot=!0);z=et.join("")}for(ne=z.length;ot===void 0&&ne!==0;)z.charCodeAt(ne-1)>>8&&(ot=!0),ne--;if(!ot)return z;for(et=ee.noBOM?[]:[254,255],ne=0,ye=z.length;ne<ye;ne++){if((Gt=(St=z.charCodeAt(ne))>>8)>>8)throw new Error("Character at position "+ne+" of string '"+z+"' exceeds 16bits. Cannot be encoded into UCS-2 BE");et.push(Gt),et.push(St-(Gt<<8))}return String.fromCharCode.apply(void 0,et)}(m,N).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")},Gs=p.__private__.beginPage=function(m){Se[++ft]=[],Ye[ft]={objId:0,contentsObjId:0,userUnit:Number(i),artBox:null,bleedBox:null,cropBox:null,trimBox:null,mediaBox:{bottomLeftX:0,bottomLeftY:0,topRightX:Number(m[0]),topRightY:Number(m[1])}},Bi(ft),Be(Se[O])},Oi=function(m,N){var z,ee,ne;switch(a=N||a,typeof m=="string"&&(z=S(m.toLowerCase()),Array.isArray(z)&&(ee=z[0],ne=z[1])),Array.isArray(m)&&(ee=m[0]*it,ne=m[1]*it),isNaN(ee)&&(ee=n[0],ne=n[1]),(ee>14400||ne>14400)&&(Mt.warn("A page in a PDF can not be wider or taller than 14400 userUnit. jsPDF limits the width/height to 14400"),ee=Math.min(14400,ee),ne=Math.min(14400,ne)),n=[ee,ne],a.substr(0,1)){case"l":ne>ee&&(n=[ne,ee]);break;case"p":ee>ne&&(n=[ne,ee])}Gs(n),tt(Vs),H(ys),Ys!==0&&H(Ys+" J"),Xs!==0&&H(Xs+" j"),At.publish("addPage",{pageNumber:ft})},zs=function(m){m>0&&m<=ft&&(Se.splice(m,1),Ye.splice(m,1),ft--,O>ft&&(O=ft),this.setPage(O))},Bi=function(m){m>0&&m<=ft&&(O=m)},Ui=p.__private__.getNumberOfPages=p.getNumberOfPages=function(){return Se.length-1},Hi=function(m,N,z){var ee,ne=void 0;return z=z||{},m=m!==void 0?m:ut[De].fontName,N=N!==void 0?N:ut[De].fontStyle,ee=m.toLowerCase(),pt[ee]!==void 0&&pt[ee][N]!==void 0?ne=pt[ee][N]:pt[m]!==void 0&&pt[m][N]!==void 0?ne=pt[m][N]:z.disableWarning===!1&&Mt.warn("Unable to look up font label for font '"+m+"', '"+N+"'. Refer to getFontList() for available fonts."),ne||z.noFallback||(ne=pt.times[N])==null&&(ne=pt.times.normal),ne},Nr=p.__private__.putInfo=function(){var m=zt(),N=function(ee){return ee};for(var z in f!==null&&(N=da.encryptor(m,0)),H("<<"),H("/Producer ("+ar(N("jsPDF "+He.version))+")"),xt)xt.hasOwnProperty(z)&&xt[z]&&H("/"+z.substr(0,1).toUpperCase()+z.substr(1)+" ("+ar(N(xt[z]))+")");H("/CreationDate ("+ar(N(Q))+")"),H(">>"),H("endobj")},gs=p.__private__.putCatalog=function(m){var N=(m=m||{}).rootDictionaryObjId||pn;switch(zt(),H("<<"),H("/Type /Catalog"),H("/Pages "+N+" 0 R"),Je||(Je="fullwidth"),Je){case"fullwidth":H("/OpenAction [3 0 R /FitH null]");break;case"fullheight":H("/OpenAction [3 0 R /FitV null]");break;case"fullpage":H("/OpenAction [3 0 R /Fit]");break;case"original":H("/OpenAction [3 0 R /XYZ null null 1]");break;default:var z=""+Je;z.substr(z.length-1)==="%"&&(Je=parseInt(Je)/100),typeof Je=="number"&&H("/OpenAction [3 0 R /XYZ null null "+P(Je)+"]")}switch(bt||(bt="continuous"),bt){case"continuous":H("/PageLayout /OneColumn");break;case"single":H("/PageLayout /SinglePage");break;case"two":case"twoleft":H("/PageLayout /TwoColumnLeft");break;case"tworight":H("/PageLayout /TwoColumnRight")}Ge&&H("/PageMode /"+Ge),At.publish("putCatalog"),H(">>"),H("endobj")},ll=p.__private__.putTrailer=function(){H("trailer"),H("<<"),H("/Size "+(U+1)),H("/Root "+U+" 0 R"),H("/Info "+(U-1)+" 0 R"),f!==null&&H("/Encrypt "+da.oid+" 0 R"),H("/ID [ <"+le+"> <"+le+"> ]"),H(">>")},ia=p.__private__.putHeader=function(){H("%PDF-"+w),H("%ºß¬à")},Ki=p.__private__.putXRef=function(){var m="0000000000";H("xref"),H("0 "+(U+1)),H("0000000000 65535 f ");for(var N=1;N<=U;N++)typeof Z[N]=="function"?H((m+Z[N]()).slice(-10)+" 00000 n "):Z[N]!==void 0?H((m+Z[N]).slice(-10)+" 00000 n "):H("0000000000 00000 n ")},$r=p.__private__.buildDocument=function(){var m;U=0,ie=0,de=[],Z=[],he=[],pn=ha(),ur=ha(),Be(de),At.publish("buildDocument"),ia(),Pr(),function(){At.publish("putAdditionalObjects");for(var z=0;z<he.length;z++){var ee=he[z];ba(ee.objId,!0),H(ee.content),H("endobj")}At.publish("postPutAdditionalObjects")}(),m=[],function(){for(var z in ut)ut.hasOwnProperty(z)&&(h===!1||h===!0&&y.hasOwnProperty(z))&&Dn(ut[z])}(),function(){var z;for(z in Ze)Ze.hasOwnProperty(z)&&ol(Ze[z])}(),function(){for(var z in Aa)Aa.hasOwnProperty(z)&&fs(Aa[z])}(),function(z){var ee;for(ee in ze)ze.hasOwnProperty(ee)&&(ze[ee]instanceof ts?ms(ze[ee]):ze[ee]instanceof Ms&&hs(ze[ee],z))}(m),At.publish("putResources"),m.forEach(Ks),Ks({resourcesOid:ur,objectOid:Number.MAX_SAFE_INTEGER}),At.publish("postPutResources"),f!==null&&(da.oid=zt(),H("<<"),H("/Filter /Standard"),H("/V "+da.v),H("/R "+da.r),H("/U <"+da.toHexString(da.U)+">"),H("/O <"+da.toHexString(da.O)+">"),H("/P "+da.P),H(">>"),H("endobj")),Nr(),gs();var N=ie;return Ki(),ll(),H("startxref"),H(""+N),H("%%EOF"),Be(Se[O]),de.join(`
`)},bs=p.__private__.getBlob=function(m){return new Blob([ct(m)],{type:"application/pdf"})},Gi=p.output=p.__private__.output=(er=function(m,N){switch(typeof(N=N||{})=="string"?N={filename:N}:N.filename=N.filename||"generated.pdf",m){case void 0:return $r();case"save":p.save(N.filename);break;case"arraybuffer":return ct($r());case"blob":return bs($r());case"bloburi":case"bloburl":if(Qe.URL!==void 0&&typeof Qe.URL.createObjectURL=="function")return Qe.URL&&Qe.URL.createObjectURL(bs($r()))||void 0;Mt.warn("bloburl is not supported by your system, because URL.createObjectURL is not supported by your browser.");break;case"datauristring":case"dataurlstring":var z="",ee=$r();try{z=Ap(ee)}catch{z=Ap(unescape(encodeURIComponent(ee)))}return"data:application/pdf;filename="+N.filename+";base64,"+z;case"pdfobjectnewwindow":if(Object.prototype.toString.call(Qe)==="[object Window]"){var ne="https://cdnjs.cloudflare.com/ajax/libs/pdfobject/2.1.1/pdfobject.min.js",ye=' integrity="sha512-4ze/a9/4jqu+tX9dfOqJYSvyYd5M6qum/3HpCLr+/Jqf0whc37VUbkpNGHR7/8pSnCFw47T1fmIpwBV7UySh3g==" crossorigin="anonymous"';N.pdfObjectUrl&&(ne=N.pdfObjectUrl,ye="");var we='<html><style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style><body><script src="'+ne+'"'+ye+'><\/script><script >PDFObject.embed("'+this.output("dataurlstring")+'", '+JSON.stringify(N)+");<\/script></body></html>",qe=Qe.open();return qe!==null&&qe.document.write(we),qe}throw new Error("The option pdfobjectnewwindow just works in a browser-environment.");case"pdfjsnewwindow":if(Object.prototype.toString.call(Qe)==="[object Window]"){var Re='<html><style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style><body><iframe id="pdfViewer" src="'+(N.pdfJsUrl||"examples/PDF.js/web/viewer.html")+"?file=&downloadName="+N.filename+'" width="500px" height="400px" /></body></html>',et=Qe.open();if(et!==null){et.document.write(Re);var ot=this;et.document.documentElement.querySelector("#pdfViewer").onload=function(){et.document.title=N.filename,et.document.documentElement.querySelector("#pdfViewer").contentWindow.PDFViewerApplication.open(ot.output("bloburl"))}}return et}throw new Error("The option pdfjsnewwindow just works in a browser-environment.");case"dataurlnewwindow":if(Object.prototype.toString.call(Qe)!=="[object Window]")throw new Error("The option dataurlnewwindow just works in a browser-environment.");var St='<html><style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style><body><iframe src="'+this.output("datauristring",N)+'"></iframe></body></html>',Gt=Qe.open();if(Gt!==null&&(Gt.document.write(St),Gt.document.title=N.filename),Gt||typeof safari>"u")return Gt;break;case"datauri":case"dataurl":return Qe.document.location.href=this.output("datauristring",N);default:return null}},er.foo=function(){try{return er.apply(this,arguments)}catch(z){var m=z.stack||"";~m.indexOf(" at ")&&(m=m.split(" at ")[1]);var N="Error in function "+m.split(`
`)[0].split("<")[0]+": "+z.message;if(!Qe.console)throw new Error(N);Qe.console.error(N,z),Qe.alert&&alert(N)}},er.foo.bar=er,er.foo),rr=function(m){return Array.isArray(qn)===!0&&qn.indexOf(m)>-1};switch(r){case"pt":it=1;break;case"mm":it=72/25.4;break;case"cm":it=72/2.54;break;case"in":it=72;break;case"px":it=rr("px_scaling")==1?.75:96/72;break;case"pc":case"em":it=12;break;case"ex":it=6;break;default:if(typeof r!="number")throw new Error("Invalid unit: "+r);it=r}var da=null;re(),X();var Kr=p.__private__.getPageInfo=p.getPageInfo=function(m){if(isNaN(m)||m%1!=0)throw new Error("Invalid argument passed to jsPDF.getPageInfo");return{objId:Ye[m].objId,pageNumber:m,pageContext:Ye[m]}},zi=p.__private__.getPageInfoByObjId=function(m){if(isNaN(m)||m%1!=0)throw new Error("Invalid argument passed to jsPDF.getPageInfoByObjId");for(var N in Ye)if(Ye[N].objId===m)break;return Kr(N)},dl=p.__private__.getCurrentPageInfo=p.getCurrentPageInfo=function(){return{objId:Ye[O].objId,pageNumber:O,pageContext:Ye[O]}};p.addPage=function(){return Oi.apply(this,arguments),this},p.setPage=function(){return Bi.apply(this,arguments),Be.call(this,Se[O]),this},p.insertPage=function(m){return this.addPage(),this.movePage(O,m),this},p.movePage=function(m,N){var z,ee;if(m>N){z=Se[m],ee=Ye[m];for(var ne=m;ne>N;ne--)Se[ne]=Se[ne-1],Ye[ne]=Ye[ne-1];Se[N]=z,Ye[N]=ee,this.setPage(N)}else if(m<N){z=Se[m],ee=Ye[m];for(var ye=m;ye<N;ye++)Se[ye]=Se[ye+1],Ye[ye]=Ye[ye+1];Se[N]=z,Ye[N]=ee,this.setPage(N)}return this},p.deletePage=function(){return zs.apply(this,arguments),this},p.__private__.text=p.text=function(m,N,z,ee,ne){var ye,we,qe,Re,et,ot,St,Gt,oa,Dt=(ee=ee||{}).scope||this;if(typeof m=="number"&&typeof N=="number"&&(typeof z=="string"||Array.isArray(z))){var ca=z;z=N,N=m,m=ca}if(arguments[3]instanceof Xe==0?(qe=arguments[4],Re=arguments[5],jt(St=arguments[3])==="object"&&St!==null||(typeof qe=="string"&&(Re=qe,qe=null),typeof St=="string"&&(Re=St,St=null),typeof St=="number"&&(qe=St,St=null),ee={flags:St,angle:qe,align:Re})):(q("The transform parameter of text() with a Matrix value"),oa=ne),isNaN(N)||isNaN(z)||m==null)throw new Error("Invalid arguments passed to jsPDF.text");if(m.length===0)return Dt;var la,xa="",Xr=typeof ee.lineHeightFactor=="number"?ee.lineHeightFactor:Fn,hr=Dt.internal.scaleFactor;function Zr(Pt){return Pt=Pt.split("	").join(Array(ee.TabLen||9).join(" ")),ar(Pt,St)}function ti(Pt){for(var Ct,Qt=Pt.concat(),ua=[],tn=Qt.length;tn--;)typeof(Ct=Qt.shift())=="string"?ua.push(Ct):Array.isArray(Pt)&&(Ct.length===1||Ct[1]===void 0&&Ct[2]===void 0)?ua.push(Ct[0]):ua.push([Ct[0],Ct[1],Ct[2]]);return ua}function ws(Pt,Ct){var Qt;if(typeof Pt=="string")Qt=Ct(Pt)[0];else if(Array.isArray(Pt)){for(var ua,tn,ui=Pt.concat(),Ls=[],ro=ui.length;ro--;)typeof(ua=ui.shift())=="string"?Ls.push(Ct(ua)[0]):Array.isArray(ua)&&typeof ua[0]=="string"&&(tn=Ct(ua[0],ua[1],ua[2]),Ls.push([tn[0],tn[1],tn[2]]));Qt=Ls}return Qt}var fn=!1,Hn=!0;if(typeof m=="string")fn=!0;else if(Array.isArray(m)){var Kn=m.concat();we=[];for(var mn,ya=Kn.length;ya--;)(typeof(mn=Kn.shift())!="string"||Array.isArray(mn)&&typeof mn[0]!="string")&&(Hn=!1);fn=Hn}if(fn===!1)throw new Error('Type of text must be string or Array. "'+m+'" is not recognized.');typeof m=="string"&&(m=m.match(/[\r?\n]/)?m.split(/\r\n|\r|\n/g):[m]);var Gn=Le/Dt.internal.scaleFactor,zn=Gn*(Xr-1);switch(ee.baseline){case"bottom":z-=zn;break;case"top":z+=Gn-zn;break;case"hanging":z+=Gn-2*zn;break;case"middle":z+=Gn/2-zn}if((ot=ee.maxWidth||0)>0&&(typeof m=="string"?m=Dt.splitTextToSize(m,ot):Object.prototype.toString.call(m)==="[object Array]"&&(m=m.reduce(function(Pt,Ct){return Pt.concat(Dt.splitTextToSize(Ct,ot))},[]))),ye={text:m,x:N,y:z,options:ee,mutex:{pdfEscape:ar,activeFontKey:De,fonts:ut,activeFontSize:Le}},At.publish("preProcessText",ye),m=ye.text,qe=(ee=ye.options).angle,oa instanceof Xe==0&&qe&&typeof qe=="number"){qe*=Math.PI/180,ee.rotationDirection===0&&(qe=-qe),k===L&&(qe=-qe);var ai=Math.cos(qe),ri=Math.sin(qe);oa=new Xe(ai,ri,-ri,ai,0,0)}else qe&&qe instanceof Xe&&(oa=qe);k!==L||oa||(oa=Hr),(et=ee.charSpace||Wr)!==void 0&&(xa+=F(M(et))+` Tc
`,this.setCharSpace(this.getCharSpace()||0)),(Gt=ee.horizontalScale)!==void 0&&(xa+=F(100*Gt)+` Tz
`),ee.lang;var ja=-1,Qr=ee.renderingMode!==void 0?ee.renderingMode:ee.stroke,ks=Dt.internal.getCurrentPageInfo().pageContext;switch(Qr){case 0:case!1:case"fill":ja=0;break;case 1:case!0:case"stroke":ja=1;break;case 2:case"fillThenStroke":ja=2;break;case 3:case"invisible":ja=3;break;case 4:case"fillAndAddForClipping":ja=4;break;case 5:case"strokeAndAddPathForClipping":ja=5;break;case 6:case"fillThenStrokeAndAddToPathForClipping":ja=6;break;case 7:case"addToPathForClipping":ja=7}var to=ks.usedRenderingMode!==void 0?ks.usedRenderingMode:-1;ja!==-1?xa+=ja+` Tr
`:to!==-1&&(xa+=`0 Tr
`),ja!==-1&&(ks.usedRenderingMode=ja),Re=ee.align||"left";var nr,Wn=Le*Xr,ni=Dt.internal.pageSize.getWidth(),si=ut[De];et=ee.charSpace||Wr,ot=ee.maxWidth||0,St=Object.assign({autoencode:!0,noBOM:!0},ee.flags);var hn=[],Vn=function(Pt){return Dt.getStringUnitWidth(Pt,{font:si,charSpace:et,fontSize:Le,doKerning:!1})*Le/hr};if(Object.prototype.toString.call(m)==="[object Array]"){var Ua;we=ti(m),Re!=="left"&&(nr=we.map(Vn));var Ha,gn=0;if(Re==="right"){N-=nr[0],m=[],ya=we.length;for(var en=0;en<ya;en++)en===0?(Ha=Gr(N),Ua=zr(z)):(Ha=M(gn-nr[en]),Ua=-Wn),m.push([we[en],Ha,Ua]),gn=nr[en]}else if(Re==="center"){N-=nr[0]/2,m=[],ya=we.length;for(var bn=0;bn<ya;bn++)bn===0?(Ha=Gr(N),Ua=zr(z)):(Ha=M((gn-nr[bn])/2),Ua=-Wn),m.push([we[bn],Ha,Ua]),gn=nr[bn]}else if(Re==="left"){m=[],ya=we.length;for(var ii=0;ii<ya;ii++)m.push(we[ii])}else if(Re==="justify"&&si.encoding==="Identity-H"){m=[],ya=we.length,ot=ot!==0?ot:ni;for(var Ss=0,Zt=0;Zt<ya;Zt++)if(Ua=Zt===0?zr(z):-Wn,Ha=Zt===0?Gr(N):Ss,Zt<ya-1){var ao=M((ot-nr[Zt])/(we[Zt].split(" ").length-1)),Er=we[Zt].split(" ");m.push([Er[0]+" ",Ha,Ua]),Ss=0;for(var jr=1;jr<Er.length;jr++){var oi=(Vn(Er[jr-1]+" "+Er[jr])-Vn(Er[jr]))*hr+ao;jr==Er.length-1?m.push([Er[jr],oi,0]):m.push([Er[jr]+" ",oi,0]),Ss-=oi}}else m.push([we[Zt],Ha,Ua]);m.push(["",Ss,0])}else{if(Re!=="justify")throw new Error('Unrecognized alignment option, use "left", "center", "right" or "justify".');for(m=[],ya=we.length,ot=ot!==0?ot:ni,Zt=0;Zt<ya;Zt++){Ua=Zt===0?zr(z):-Wn,Ha=Zt===0?Gr(N):0;var li=we[Zt].split(" ").length-1,di=li>0?(ot-nr[Zt])/li:0;Zt<ya-1?hn.push(F(M(di))):hn.push(0),m.push([we[Zt],Ha,Ua])}}}(typeof ee.R2L=="boolean"?ee.R2L:We)===!0&&(m=ws(m,function(Pt,Ct,Qt){return[Pt.split("").reverse().join(""),Ct,Qt]})),ye={text:m,x:N,y:z,options:ee,mutex:{pdfEscape:ar,activeFontKey:De,fonts:ut,activeFontSize:Le}},At.publish("postProcessText",ye),m=ye.text,la=ye.mutex.isHex||!1;var ci=ut[De].encoding;ci!=="WinAnsiEncoding"&&ci!=="StandardEncoding"||(m=ws(m,function(Pt,Ct,Qt){return[Zr(Pt),Ct,Qt]})),we=ti(m),m=[];for(var xn,yn,vn,Jn=Array.isArray(we[0])?1:0,wn="",Yn=function(Pt,Ct,Qt){var ua="";return Qt instanceof Xe?(Qt=typeof ee.angle=="number"?Ur(Qt,new Xe(1,0,0,1,Pt,Ct)):Ur(new Xe(1,0,0,1,Pt,Ct),Qt),k===L&&(Qt=Ur(new Xe(1,0,0,-1,0,0),Qt)),ua=Qt.join(" ")+` Tm
`):ua=F(Pt)+" "+F(Ct)+` Td
`,ua},sr=0;sr<we.length;sr++){switch(wn="",Jn){case 1:vn=(la?"<":"(")+we[sr][0]+(la?">":")"),xn=parseFloat(we[sr][1]),yn=parseFloat(we[sr][2]);break;case 0:vn=(la?"<":"(")+we[sr]+(la?">":")"),xn=Gr(N),yn=zr(z)}hn!==void 0&&hn[sr]!==void 0&&(wn=hn[sr]+` Tw
`),sr===0?m.push(wn+Yn(xn,yn,oa)+vn):Jn===0?m.push(wn+vn):Jn===1&&m.push(wn+Yn(xn,yn,oa)+vn)}m=Jn===0?m.join(` Tj
T* `):m.join(` Tj
`),m+=` Tj
`;var Cr=`BT
/`;return Cr+=De+" "+Le+` Tf
`,Cr+=F(Le*Xr)+` TL
`,Cr+=On+`
`,Cr+=xa,Cr+=m,H(Cr+="ET"),y[De]=!0,Dt};var cl=p.__private__.clip=p.clip=function(m){return H(m==="evenodd"?"W*":"W"),this};p.clipEvenOdd=function(){return cl("evenodd")},p.__private__.discardPath=p.discardPath=function(){return H("n"),this};var Tr=p.__private__.isValidStyle=function(m){var N=!1;return[void 0,null,"S","D","F","DF","FD","f","f*","B","B*","n"].indexOf(m)!==-1&&(N=!0),N};p.__private__.setDefaultPathOperation=p.setDefaultPathOperation=function(m){return Tr(m)&&(c=m),this};var Wi=p.__private__.getStyle=p.getStyle=function(m){var N=c;switch(m){case"D":case"S":N="S";break;case"F":N="f";break;case"FD":case"DF":N="B";break;case"f":case"f*":case"B":case"B*":N=m}return N},Vi=p.close=function(){return H("h"),this};p.stroke=function(){return H("S"),this},p.fill=function(m){return xs("f",m),this},p.fillEvenOdd=function(m){return xs("f*",m),this},p.fillStroke=function(m){return xs("B",m),this},p.fillStrokeEvenOdd=function(m){return xs("B*",m),this};var xs=function(m,N){jt(N)==="object"?pl(N,m):H(m)},Rn=function(m){m===null||k===L&&m===void 0||(m=Wi(m),H(m))};function ul(m,N,z,ee,ne){var ye=new Ms(N||this.boundingBox,z||this.xStep,ee||this.yStep,this.gState,ne||this.matrix);ye.stream=this.stream;var we=m+"$$"+this.cloneIndex+++"$$";return Qa(we,ye),ye}var pl=function(m,N){var z=It[m.key],ee=ze[z];if(ee instanceof ts)H("q"),H(fl(N)),ee.gState&&p.setGState(ee.gState),H(m.matrix.toString()+" cm"),H("/"+z+" sh"),H("Q");else if(ee instanceof Ms){var ne=new Xe(1,0,0,-1,0,Un());m.matrix&&(ne=ne.multiply(m.matrix||Hr),z=ul.call(ee,m.key,m.boundingBox,m.xStep,m.yStep,ne).id),H("q"),H("/Pattern cs"),H("/"+z+" scn"),ee.gState&&p.setGState(ee.gState),H(N),H("Q")}},fl=function(m){switch(m){case"f":case"F":case"n":return"W n";case"f*":return"W* n";case"B":case"S":return"W S";case"B*":return"W* S"}},Ws=p.moveTo=function(m,N){return H(F(M(m))+" "+F(D(N))+" m"),this},Ji=p.lineTo=function(m,N){return H(F(M(m))+" "+F(D(N))+" l"),this},mr=p.curveTo=function(m,N,z,ee,ne,ye){return H([F(M(m)),F(D(N)),F(M(z)),F(D(ee)),F(M(ne)),F(D(ye)),"c"].join(" ")),this};p.__private__.line=p.line=function(m,N,z,ee,ne){if(isNaN(m)||isNaN(N)||isNaN(z)||isNaN(ee)||!Tr(ne))throw new Error("Invalid arguments passed to jsPDF.line");return k===A?this.lines([[z-m,ee-N]],m,N,[1,1],ne||"S"):this.lines([[z-m,ee-N]],m,N,[1,1]).stroke()},p.__private__.lines=p.lines=function(m,N,z,ee,ne,ye){var we,qe,Re,et,ot,St,Gt,oa,Dt,ca,la,xa;if(typeof m=="number"&&(xa=z,z=N,N=m,m=xa),ee=ee||[1,1],ye=ye||!1,isNaN(N)||isNaN(z)||!Array.isArray(m)||!Array.isArray(ee)||!Tr(ne)||typeof ye!="boolean")throw new Error("Invalid arguments passed to jsPDF.lines");for(Ws(N,z),we=ee[0],qe=ee[1],et=m.length,ca=N,la=z,Re=0;Re<et;Re++)(ot=m[Re]).length===2?(ca=ot[0]*we+ca,la=ot[1]*qe+la,Ji(ca,la)):(St=ot[0]*we+ca,Gt=ot[1]*qe+la,oa=ot[2]*we+ca,Dt=ot[3]*qe+la,ca=ot[4]*we+ca,la=ot[5]*qe+la,mr(St,Gt,oa,Dt,ca,la));return ye&&Vi(),Rn(ne),this},p.path=function(m){for(var N=0;N<m.length;N++){var z=m[N],ee=z.c;switch(z.op){case"m":Ws(ee[0],ee[1]);break;case"l":Ji(ee[0],ee[1]);break;case"c":mr.apply(this,ee);break;case"h":Vi()}}return this},p.__private__.rect=p.rect=function(m,N,z,ee,ne){if(isNaN(m)||isNaN(N)||isNaN(z)||isNaN(ee)||!Tr(ne))throw new Error("Invalid arguments passed to jsPDF.rect");return k===A&&(ee=-ee),H([F(M(m)),F(D(N)),F(M(z)),F(M(ee)),"re"].join(" ")),Rn(ne),this},p.__private__.triangle=p.triangle=function(m,N,z,ee,ne,ye,we){if(isNaN(m)||isNaN(N)||isNaN(z)||isNaN(ee)||isNaN(ne)||isNaN(ye)||!Tr(we))throw new Error("Invalid arguments passed to jsPDF.triangle");return this.lines([[z-m,ee-N],[ne-z,ye-ee],[m-ne,N-ye]],m,N,[1,1],we,!0),this},p.__private__.roundedRect=p.roundedRect=function(m,N,z,ee,ne,ye,we){if(isNaN(m)||isNaN(N)||isNaN(z)||isNaN(ee)||isNaN(ne)||isNaN(ye)||!Tr(we))throw new Error("Invalid arguments passed to jsPDF.roundedRect");var qe=4/3*(Math.SQRT2-1);return ne=Math.min(ne,.5*z),ye=Math.min(ye,.5*ee),this.lines([[z-2*ne,0],[ne*qe,0,ne,ye-ye*qe,ne,ye],[0,ee-2*ye],[0,ye*qe,-ne*qe,ye,-ne,ye],[2*ne-z,0],[-ne*qe,0,-ne,-ye*qe,-ne,-ye],[0,2*ye-ee],[0,-ye*qe,ne*qe,-ye,ne,-ye]],m+ne,N,[1,1],we,!0),this},p.__private__.ellipse=p.ellipse=function(m,N,z,ee,ne){if(isNaN(m)||isNaN(N)||isNaN(z)||isNaN(ee)||!Tr(ne))throw new Error("Invalid arguments passed to jsPDF.ellipse");var ye=4/3*(Math.SQRT2-1)*z,we=4/3*(Math.SQRT2-1)*ee;return Ws(m+z,N),mr(m+z,N-we,m+ye,N-ee,m,N-ee),mr(m-ye,N-ee,m-z,N-we,m-z,N),mr(m-z,N+we,m-ye,N+ee,m,N+ee),mr(m+ye,N+ee,m+z,N+we,m+z,N),Rn(ne),this},p.__private__.circle=p.circle=function(m,N,z,ee){if(isNaN(m)||isNaN(N)||isNaN(z)||!Tr(ee))throw new Error("Invalid arguments passed to jsPDF.circle");return this.ellipse(m,N,z,z,ee)},p.setFont=function(m,N,z){return z&&(N=W(N,z)),De=Hi(m,N,{disableWarning:!1}),this};var ml=p.__private__.getFont=p.getFont=function(){return ut[Hi.apply(p,arguments)]};p.__private__.getFontList=p.getFontList=function(){var m,N,z={};for(m in pt)if(pt.hasOwnProperty(m))for(N in z[m]=[],pt[m])pt[m].hasOwnProperty(N)&&z[m].push(N);return z},p.addFont=function(m,N,z,ee,ne){var ye=["StandardEncoding","MacRomanEncoding","Identity-H","WinAnsiEncoding"];return arguments[3]&&ye.indexOf(arguments[3])!==-1?ne=arguments[3]:arguments[3]&&ye.indexOf(arguments[3])==-1&&(z=W(z,ee)),Fi.call(this,m,N,z,ne=ne||"Identity-H")};var Fn,Vs=e.lineWidth||.200025,hl=p.__private__.getLineWidth=p.getLineWidth=function(){return Vs},tt=p.__private__.setLineWidth=p.setLineWidth=function(m){return Vs=m,H(F(M(m))+" w"),this};p.__private__.setLineDash=He.API.setLineDash=He.API.setLineDashPattern=function(m,N){if(m=m||[],N=N||0,isNaN(N)||!Array.isArray(m))throw new Error("Invalid arguments passed to jsPDF.setLineDash");return m=m.map(function(z){return F(M(z))}).join(" "),N=F(M(N)),H("["+m+"] "+N+" d"),this};var gl=p.__private__.getLineHeight=p.getLineHeight=function(){return Le*Fn};p.__private__.getLineHeight=p.getLineHeight=function(){return Le*Fn};var bl=p.__private__.setLineHeightFactor=p.setLineHeightFactor=function(m){return typeof(m=m||1.15)=="number"&&(Fn=m),this},xl=p.__private__.getLineHeightFactor=p.getLineHeightFactor=function(){return Fn};bl(e.lineHeight);var Gr=p.__private__.getHorizontalCoordinate=function(m){return M(m)},zr=p.__private__.getVerticalCoordinate=function(m){return k===L?m:Ye[O].mediaBox.topRightY-Ye[O].mediaBox.bottomLeftY-M(m)},yl=p.__private__.getHorizontalCoordinateString=p.getHorizontalCoordinateString=function(m){return F(Gr(m))},vl=p.__private__.getVerticalCoordinateString=p.getVerticalCoordinateString=function(m){return F(zr(m))},ys=e.strokeColor||"0 G";p.__private__.getStrokeColor=p.getDrawColor=function(){return Ar(ys)},p.__private__.setStrokeColor=p.setDrawColor=function(m,N,z,ee){return ys=pr({ch1:m,ch2:N,ch3:z,ch4:ee,pdfColorType:"draw",precision:2}),H(ys),this};var Js=e.fillColor||"0 g";p.__private__.getFillColor=p.getFillColor=function(){return Ar(Js)},p.__private__.setFillColor=p.setFillColor=function(m,N,z,ee){return Js=pr({ch1:m,ch2:N,ch3:z,ch4:ee,pdfColorType:"fill",precision:2}),H(Js),this};var On=e.textColor||"0 g",wl=p.__private__.getTextColor=p.getTextColor=function(){return Ar(On)};p.__private__.setTextColor=p.setTextColor=function(m,N,z,ee){return On=pr({ch1:m,ch2:N,ch3:z,ch4:ee,pdfColorType:"text",precision:3}),this};var Wr=e.charSpace,kl=p.__private__.getCharSpace=p.getCharSpace=function(){return parseFloat(Wr||0)};p.__private__.setCharSpace=p.setCharSpace=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.setCharSpace");return Wr=m,this};var Ys=0;p.CapJoinStyles={0:0,butt:0,but:0,miter:0,1:1,round:1,rounded:1,circle:1,2:2,projecting:2,project:2,square:2,bevel:2},p.__private__.setLineCap=p.setLineCap=function(m){var N=p.CapJoinStyles[m];if(N===void 0)throw new Error("Line cap style of '"+m+"' is not recognized. See or extend .CapJoinStyles property for valid styles");return Ys=N,H(N+" J"),this};var Xs=0;p.__private__.setLineJoin=p.setLineJoin=function(m){var N=p.CapJoinStyles[m];if(N===void 0)throw new Error("Line join style of '"+m+"' is not recognized. See or extend .CapJoinStyles property for valid styles");return Xs=N,H(N+" j"),this},p.__private__.setLineMiterLimit=p.__private__.setMiterLimit=p.setLineMiterLimit=p.setMiterLimit=function(m){if(m=m||0,isNaN(m))throw new Error("Invalid argument passed to jsPDF.setLineMiterLimit");return H(F(M(m))+" M"),this},p.GState=Zo,p.setGState=function(m){(m=typeof m=="string"?Ze[nt[m]]:Yi(null,m)).equals(Ht)||(H("/"+m.id+" gs"),Ht=m)};var Yi=function(m,N){if(!m||!nt[m]){var z=!1;for(var ee in Ze)if(Ze.hasOwnProperty(ee)&&Ze[ee].equals(N)){z=!0;break}if(z)N=Ze[ee];else{var ne="GS"+(Object.keys(Ze).length+1).toString(10);Ze[ne]=N,N.id=ne}return m&&(nt[m]=N.id),At.publish("addGState",N),N}};p.addGState=function(m,N){return Yi(m,N),this},p.saveGraphicsState=function(){return H("q"),Ut.push({key:De,size:Le,color:On}),this},p.restoreGraphicsState=function(){H("Q");var m=Ut.pop();return De=m.key,Le=m.size,On=m.color,Ht=null,this},p.setCurrentTransformationMatrix=function(m){return H(m.toString()+" cm"),this},p.comment=function(m){return H("#"+m),this};var Vr=function(m,N){var z=m||0;Object.defineProperty(this,"x",{enumerable:!0,get:function(){return z},set:function(ye){isNaN(ye)||(z=parseFloat(ye))}});var ee=N||0;Object.defineProperty(this,"y",{enumerable:!0,get:function(){return ee},set:function(ye){isNaN(ye)||(ee=parseFloat(ye))}});var ne="pt";return Object.defineProperty(this,"type",{enumerable:!0,get:function(){return ne},set:function(ye){ne=ye.toString()}}),this},Zs=function(m,N,z,ee){Vr.call(this,m,N),this.type="rect";var ne=z||0;Object.defineProperty(this,"w",{enumerable:!0,get:function(){return ne},set:function(we){isNaN(we)||(ne=parseFloat(we))}});var ye=ee||0;return Object.defineProperty(this,"h",{enumerable:!0,get:function(){return ye},set:function(we){isNaN(we)||(ye=parseFloat(we))}}),this},vs=function(){this.page=ft,this.currentPage=O,this.pages=Se.slice(0),this.pagesContext=Ye.slice(0),this.x=Ke,this.y=Xt,this.matrix=kt,this.width=ei(O),this.height=Zi(O),this.outputDestination=Ne,this.id="",this.objectNumber=-1};vs.prototype.restore=function(){ft=this.page,O=this.currentPage,Ye=this.pagesContext,Se=this.pages,Ke=this.x,Xt=this.y,kt=this.matrix,Xi(O,this.width),Jr(O,this.height),Ne=this.outputDestination};var Qs=function(m,N,z,ee,ne){_r.push(new vs),ft=O=0,Se=[],Ke=m,Xt=N,kt=ne,Gs([z,ee])};for(var Bn in p.beginFormObject=function(m,N,z,ee,ne){return Qs(m,N,z,ee,ne),this},p.endFormObject=function(m){return function(N){if(Br[N])_r.pop().restore();else{var z=new vs,ee="Xo"+(Object.keys(Aa).length+1).toString(10);z.id=ee,Br[N]=ee,Aa[ee]=z,At.publish("addFormObject",z),_r.pop().restore()}}(m),this},p.doFormObject=function(m,N){var z=Aa[Br[m]];return H("q"),H(N.toString()+" cm"),H("/"+z.id+" Do"),H("Q"),this},p.getFormObject=function(m){var N=Aa[Br[m]];return{x:N.x,y:N.y,width:N.width,height:N.height,matrix:N.matrix}},p.save=function(m,N){return m=m||"generated.pdf",(N=N||{}).returnPromise=N.returnPromise||!1,N.returnPromise===!1?(Qn(bs($r()),m),typeof Qn.unload=="function"&&Qe.setTimeout&&setTimeout(Qn.unload,911),this):new Promise(function(z,ee){try{var ne=Qn(bs($r()),m);typeof Qn.unload=="function"&&Qe.setTimeout&&setTimeout(Qn.unload,911),z(ne)}catch(ye){ee(ye.message)}})},He.API)He.API.hasOwnProperty(Bn)&&(Bn==="events"&&He.API.events.length?function(m,N){var z,ee,ne;for(ne=N.length-1;ne!==-1;ne--)z=N[ne][0],ee=N[ne][1],m.subscribe.apply(m,[z].concat(typeof ee=="function"?[ee]:ee))}(At,He.API.events):p[Bn]=He.API[Bn]);function ei(m){return Ye[m].mediaBox.topRightX-Ye[m].mediaBox.bottomLeftX}function Xi(m,N){Ye[m].mediaBox.topRightX=N+Ye[m].mediaBox.bottomLeftX}function Zi(m){return Ye[m].mediaBox.topRightY-Ye[m].mediaBox.bottomLeftY}function Jr(m,N){Ye[m].mediaBox.topRightY=N+Ye[m].mediaBox.bottomLeftY}var Yr=p.getPageWidth=function(m){return ei(m=m||O)/it},Qi=p.setPageWidth=function(m,N){Xi(m,N*it)},Un=p.getPageHeight=function(m){return Zi(m=m||O)/it},eo=p.setPageHeight=function(m,N){Jr(m,N*it)};return p.internal={pdfEscape:ar,getStyle:Wi,getFont:ml,getFontSize:je,getCharSpace:kl,getTextColor:wl,getLineHeight:gl,getLineHeightFactor:xl,getLineWidth:hl,write:$e,getHorizontalCoordinate:Gr,getVerticalCoordinate:zr,getCoordinateString:yl,getVerticalCoordinateString:vl,collections:{},newObject:zt,newAdditionalObject:Mn,newObjectDeferred:ha,newObjectDeferredBegin:ba,getFilters:fr,putStream:tr,events:At,scaleFactor:it,pageSize:{getWidth:function(){return Yr(O)},setWidth:function(m){Qi(O,m)},getHeight:function(){return Un(O)},setHeight:function(m){eo(O,m)}},encryptionOptions:f,encryption:da,getEncryptor:function(m){return f!==null?da.encryptor(m,0):function(N){return N}},output:Gi,getNumberOfPages:Ui,get pages(){return Se},out:H,f2:P,f3:C,getPageInfo:Kr,getPageInfoByObjId:zi,getCurrentPageInfo:dl,getPDFVersion:b,Point:Vr,Rectangle:Zs,Matrix:Xe,hasHotfix:rr},Object.defineProperty(p.internal.pageSize,"width",{get:function(){return Yr(O)},set:function(m){Qi(O,m)},enumerable:!0,configurable:!0}),Object.defineProperty(p.internal.pageSize,"height",{get:function(){return Un(O)},set:function(m){eo(O,m)},enumerable:!0,configurable:!0}),(function(m){for(var N=0,z=Ve.length;N<z;N++){var ee=Fi.call(this,m[N][0],m[N][1],m[N][2],Ve[N][3],!0);h===!1&&(y[ee]=!0);var ne=m[N][0].split("-");Ri({id:ee,fontName:ne[0],fontStyle:ne[1]||""})}At.publish("addFonts",{fonts:ut,dictionary:pt})}).call(p,Ve),De="F1",Oi(n,a),At.publish("initialized"),p}Cs.prototype.lsbFirstWord=function(e){return String.fromCharCode(255&e,e>>8&255,e>>16&255,e>>24&255)},Cs.prototype.toHexString=function(e){return e.split("").map(function(t){return("0"+(255&t.charCodeAt(0)).toString(16)).slice(-2)}).join("")},Cs.prototype.hexToBytes=function(e){for(var t=[],a=0;a<e.length;a+=2)t.push(String.fromCharCode(parseInt(e.substr(a,2),16)));return t.join("")},Cs.prototype.processOwnerPassword=function(e,t){return Rd(Dd(t).substr(0,5),e)},Cs.prototype.encryptor=function(e,t){var a=Dd(this.encryptionKey+String.fromCharCode(255&e,e>>8&255,e>>16&255,255&t,t>>8&255)).substr(0,10);return function(r){return Rd(a,r)}},Zo.prototype.equals=function(e){var t,a="id,objectNumber,equals";if(!e||jt(e)!==jt(this))return!1;var r=0;for(t in this)if(!(a.indexOf(t)>=0)){if(this.hasOwnProperty(t)&&!e.hasOwnProperty(t)||this[t]!==e[t])return!1;r++}for(t in e)e.hasOwnProperty(t)&&a.indexOf(t)<0&&r--;return r===0},He.API={events:[]},He.version="3.0.4";var Yt=He.API,lc=1,ps=function(e){return e.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")},Ts=function(e){return e.replace(/\\\\/g,"\\").replace(/\\\(/g,"(").replace(/\\\)/g,")")},at=function(e){return e.toFixed(2)},En=function(e){return e.toFixed(5)};Yt.__acroform__={};var Ba=function(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e},Tp=function(e){return e*lc},Mr=function(e){var t=new Im,a=Ce.internal.getHeight(e)||0,r=Ce.internal.getWidth(e)||0;return t.BBox=[0,0,Number(at(r)),Number(at(a))],t},tv=Yt.__acroform__.setBit=function(e,t){if(e=e||0,t=t||0,isNaN(e)||isNaN(t))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.setBit");return e|1<<t},av=Yt.__acroform__.clearBit=function(e,t){if(e=e||0,t=t||0,isNaN(e)||isNaN(t))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.clearBit");return e&~(1<<t)},rv=Yt.__acroform__.getBit=function(e,t){if(isNaN(e)||isNaN(t))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.getBit");return e&1<<t?1:0},ra=Yt.__acroform__.getBitForPdf=function(e,t){if(isNaN(e)||isNaN(t))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.getBitForPdf");return rv(e,t-1)},na=Yt.__acroform__.setBitForPdf=function(e,t){if(isNaN(e)||isNaN(t))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.setBitForPdf");return tv(e,t-1)},sa=Yt.__acroform__.clearBitForPdf=function(e,t){if(isNaN(e)||isNaN(t))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.clearBitForPdf");return av(e,t-1)},nv=Yt.__acroform__.calculateCoordinates=function(e,t){var a=t.internal.getHorizontalCoordinate,r=t.internal.getVerticalCoordinate,n=e[0],s=e[1],l=e[2],i=e[3],d={};return d.lowerLeft_X=a(n)||0,d.lowerLeft_Y=r(s+i)||0,d.upperRight_X=a(n+l)||0,d.upperRight_Y=r(s)||0,[Number(at(d.lowerLeft_X)),Number(at(d.lowerLeft_Y)),Number(at(d.upperRight_X)),Number(at(d.upperRight_Y))]},sv=function(e){if(e.appearanceStreamContent)return e.appearanceStreamContent;if(e.V||e.DV){var t=[],a=e._V||e.DV,r=Fd(e,a),n=e.scope.internal.getFont(e.fontName,e.fontStyle).id;t.push("/Tx BMC"),t.push("q"),t.push("BT"),t.push(e.scope.__private__.encodeColorString(e.color)),t.push("/"+n+" "+at(r.fontSize)+" Tf"),t.push("1 0 0 1 0 0 Tm"),t.push(r.text),t.push("ET"),t.push("Q"),t.push("EMC");var s=Mr(e);return s.scope=e.scope,s.stream=t.join(`
`),s}},Fd=function(e,t){var a=e.fontSize===0?e.maxFontSize:e.fontSize,r={text:"",fontSize:""},n=(t=(t=t.substr(0,1)=="("?t.substr(1):t).substr(t.length-1)==")"?t.substr(0,t.length-1):t).split(" ");n=e.multiline?n.map(function(P){return P.split(`
`)}):n.map(function(P){return[P]});var s=a,l=Ce.internal.getHeight(e)||0;l=l<0?-l:l;var i=Ce.internal.getWidth(e)||0;i=i<0?-i:i;var d=function(P,C,M){if(P+1<n.length){var D=C+" "+n[P+1][0];return Co(D,e,M).width<=i-4}return!1};s++;e:for(;s>0;){t="",s--;var c,f,h=Co("3",e,s).height,y=e.multiline?l-s:(l-h)/2,p=y+=2,w=0,b=0,_=0;if(s<=0){t=`(...) Tj
`,t+="% Width of Text: "+Co(t,e,s=12).width+", FieldWidth:"+i+`
`;break}for(var S="",A=0,L=0;L<n.length;L++)if(n.hasOwnProperty(L)){var k=!1;if(n[L].length!==1&&_!==n[L].length-1){if((h+2)*(A+2)+2>l)continue e;S+=n[L][_],k=!0,b=L,L--}else{S=(S+=n[L][_]+" ").substr(S.length-1)==" "?S.substr(0,S.length-1):S;var I=parseInt(L),j=d(I,S,s),W=L>=n.length-1;if(j&&!W){S+=" ",_=0;continue}if(j||W){if(W)b=I;else if(e.multiline&&(h+2)*(A+2)+2>l)continue e}else{if(!e.multiline||(h+2)*(A+2)+2>l)continue e;b=I}}for(var F="",q=w;q<=b;q++){var J=n[q];if(e.multiline){if(q===b){F+=J[_]+" ",_=(_+1)%J.length;continue}if(q===w){F+=J[J.length-1]+" ";continue}}F+=J[0]+" "}switch(F=F.substr(F.length-1)==" "?F.substr(0,F.length-1):F,f=Co(F,e,s).width,e.textAlign){case"right":c=i-f-2;break;case"center":c=(i-f)/2;break;default:c=2}t+=at(c)+" "+at(p)+` Td
`,t+="("+ps(F)+`) Tj
`,t+=-at(c)+` 0 Td
`,p=-(s+2),f=0,w=k?b:b+1,A++,S=""}break}return r.text=t,r.fontSize=s,r},Co=function(e,t,a){var r=t.scope.internal.getFont(t.fontName,t.fontStyle),n=t.scope.getStringUnitWidth(e,{font:r,fontSize:parseFloat(a),charSpace:0})*parseFloat(a);return{height:t.scope.getStringUnitWidth("3",{font:r,fontSize:parseFloat(a),charSpace:0})*parseFloat(a)*1.5,width:n}},iv={fields:[],xForms:[],acroFormDictionaryRoot:null,printedOut:!1,internal:null,isInitialized:!1},ov=function(e,t){var a={type:"reference",object:e};t.internal.getPageInfo(e.page).pageContext.annotations.find(function(r){return r.type===a.type&&r.object===a.object})===void 0&&t.internal.getPageInfo(e.page).pageContext.annotations.push(a)},lv=function(e,t){if(t.scope=e,e.internal!==void 0&&(e.internal.acroformPlugin===void 0||e.internal.acroformPlugin.isInitialized===!1)){if(Sr.FieldNum=0,e.internal.acroformPlugin=JSON.parse(JSON.stringify(iv)),e.internal.acroformPlugin.acroFormDictionaryRoot)throw new Error("Exception while creating AcroformDictionary");lc=e.internal.scaleFactor,e.internal.acroformPlugin.acroFormDictionaryRoot=new Dm,e.internal.acroformPlugin.acroFormDictionaryRoot.scope=e,e.internal.acroformPlugin.acroFormDictionaryRoot._eventID=e.internal.events.subscribe("postPutResources",function(){(function(a){a.internal.events.unsubscribe(a.internal.acroformPlugin.acroFormDictionaryRoot._eventID),delete a.internal.acroformPlugin.acroFormDictionaryRoot._eventID,a.internal.acroformPlugin.printedOut=!0})(e)}),e.internal.events.subscribe("buildDocument",function(){(function(a){a.internal.acroformPlugin.acroFormDictionaryRoot.objId=void 0;var r=a.internal.acroformPlugin.acroFormDictionaryRoot.Fields;for(var n in r)if(r.hasOwnProperty(n)){var s=r[n];s.objId=void 0,s.hasAnnotation&&ov(s,a)}})(e)}),e.internal.events.subscribe("putCatalog",function(){(function(a){if(a.internal.acroformPlugin.acroFormDictionaryRoot===void 0)throw new Error("putCatalogCallback: Root missing.");a.internal.write("/AcroForm "+a.internal.acroformPlugin.acroFormDictionaryRoot.objId+" 0 R")})(e)}),e.internal.events.subscribe("postPutPages",function(a){(function(r,n){var s=!r;for(var l in r||(n.internal.newObjectDeferredBegin(n.internal.acroformPlugin.acroFormDictionaryRoot.objId,!0),n.internal.acroformPlugin.acroFormDictionaryRoot.putStream()),r=r||n.internal.acroformPlugin.acroFormDictionaryRoot.Kids)if(r.hasOwnProperty(l)){var i=r[l],d=[],c=i.Rect;if(i.Rect&&(i.Rect=nv(i.Rect,n)),n.internal.newObjectDeferredBegin(i.objId,!0),i.DA=Ce.createDefaultAppearanceStream(i),jt(i)==="object"&&typeof i.getKeyValueListForStream=="function"&&(d=i.getKeyValueListForStream()),i.Rect=c,i.hasAppearanceStream&&!i.appearanceStreamContent){var f=sv(i);d.push({key:"AP",value:"<</N "+f+">>"}),n.internal.acroformPlugin.xForms.push(f)}if(i.appearanceStreamContent){var h="";for(var y in i.appearanceStreamContent)if(i.appearanceStreamContent.hasOwnProperty(y)){var p=i.appearanceStreamContent[y];if(h+="/"+y+" ",h+="<<",Object.keys(p).length>=1||Array.isArray(p)){for(var l in p)if(p.hasOwnProperty(l)){var w=p[l];typeof w=="function"&&(w=w.call(n,i)),h+="/"+l+" "+w+" ",n.internal.acroformPlugin.xForms.indexOf(w)>=0||n.internal.acroformPlugin.xForms.push(w)}}else typeof(w=p)=="function"&&(w=w.call(n,i)),h+="/"+l+" "+w,n.internal.acroformPlugin.xForms.indexOf(w)>=0||n.internal.acroformPlugin.xForms.push(w);h+=">>"}d.push({key:"AP",value:`<<
`+h+">>"})}n.internal.putStream({additionalKeyValues:d,objectId:i.objId}),n.internal.out("endobj")}s&&function(b,_){for(var S in b)if(b.hasOwnProperty(S)){var A=S,L=b[S];_.internal.newObjectDeferredBegin(L.objId,!0),jt(L)==="object"&&typeof L.putStream=="function"&&L.putStream(),delete b[A]}}(n.internal.acroformPlugin.xForms,n)})(a,e)}),e.internal.acroformPlugin.isInitialized=!0}},Mm=Yt.__acroform__.arrayToPdfArray=function(e,t,a){var r=function(l){return l};if(Array.isArray(e)){for(var n="[",s=0;s<e.length;s++)switch(s!==0&&(n+=" "),jt(e[s])){case"boolean":case"number":case"object":n+=e[s].toString();break;case"string":e[s].substr(0,1)!=="/"?(t!==void 0&&a&&(r=a.internal.getEncryptor(t)),n+="("+ps(r(e[s].toString()))+")"):n+=e[s].toString()}return n+"]"}throw new Error("Invalid argument passed to jsPDF.__acroform__.arrayToPdfArray")},fd=function(e,t,a){var r=function(n){return n};return t!==void 0&&a&&(r=a.internal.getEncryptor(t)),(e=e||"").toString(),"("+ps(r(e))+")"},Dr=function(){this._objId=void 0,this._scope=void 0,Object.defineProperty(this,"objId",{get:function(){if(this._objId===void 0){if(this.scope===void 0)return;this._objId=this.scope.internal.newObjectDeferred()}return this._objId},set:function(e){this._objId=e}}),Object.defineProperty(this,"scope",{value:this._scope,writable:!0})};Dr.prototype.toString=function(){return this.objId+" 0 R"},Dr.prototype.putStream=function(){var e=this.getKeyValueListForStream();this.scope.internal.putStream({data:this.stream,additionalKeyValues:e,objectId:this.objId}),this.scope.internal.out("endobj")},Dr.prototype.getKeyValueListForStream=function(){var e=[],t=Object.getOwnPropertyNames(this).filter(function(s){return s!="content"&&s!="appearanceStreamContent"&&s!="scope"&&s!="objId"&&s.substring(0,1)!="_"});for(var a in t)if(Object.getOwnPropertyDescriptor(this,t[a]).configurable===!1){var r=t[a],n=this[r];n&&(Array.isArray(n)?e.push({key:r,value:Mm(n,this.objId,this.scope)}):n instanceof Dr?(n.scope=this.scope,e.push({key:r,value:n.objId+" 0 R"})):typeof n!="function"&&e.push({key:r,value:n}))}return e};var Im=function(){Dr.call(this),Object.defineProperty(this,"Type",{value:"/XObject",configurable:!1,writable:!0}),Object.defineProperty(this,"Subtype",{value:"/Form",configurable:!1,writable:!0}),Object.defineProperty(this,"FormType",{value:1,configurable:!1,writable:!0});var e,t=[];Object.defineProperty(this,"BBox",{configurable:!1,get:function(){return t},set:function(a){t=a}}),Object.defineProperty(this,"Resources",{value:"2 0 R",configurable:!1,writable:!0}),Object.defineProperty(this,"stream",{enumerable:!1,configurable:!0,set:function(a){e=a.trim()},get:function(){return e||null}})};Ba(Im,Dr);var Dm=function(){Dr.call(this);var e,t=[];Object.defineProperty(this,"Kids",{enumerable:!1,configurable:!0,get:function(){return t.length>0?t:void 0}}),Object.defineProperty(this,"Fields",{enumerable:!1,configurable:!1,get:function(){return t}}),Object.defineProperty(this,"DA",{enumerable:!1,configurable:!1,get:function(){if(e){var a=function(r){return r};return this.scope&&(a=this.scope.internal.getEncryptor(this.objId)),"("+ps(a(e))+")"}},set:function(a){e=a}})};Ba(Dm,Dr);var Sr=function e(){Dr.call(this);var t=4;Object.defineProperty(this,"F",{enumerable:!1,configurable:!1,get:function(){return t},set:function(S){if(isNaN(S))throw new Error('Invalid value "'+S+'" for attribute F supplied.');t=S}}),Object.defineProperty(this,"showWhenPrinted",{enumerable:!0,configurable:!0,get:function(){return!!ra(t,3)},set:function(S){S?this.F=na(t,3):this.F=sa(t,3)}});var a=0;Object.defineProperty(this,"Ff",{enumerable:!1,configurable:!1,get:function(){return a},set:function(S){if(isNaN(S))throw new Error('Invalid value "'+S+'" for attribute Ff supplied.');a=S}});var r=[];Object.defineProperty(this,"Rect",{enumerable:!1,configurable:!1,get:function(){if(r.length!==0)return r},set:function(S){r=S!==void 0?S:[]}}),Object.defineProperty(this,"x",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[0])?0:r[0]},set:function(S){r[0]=S}}),Object.defineProperty(this,"y",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[1])?0:r[1]},set:function(S){r[1]=S}}),Object.defineProperty(this,"width",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[2])?0:r[2]},set:function(S){r[2]=S}}),Object.defineProperty(this,"height",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[3])?0:r[3]},set:function(S){r[3]=S}});var n="";Object.defineProperty(this,"FT",{enumerable:!0,configurable:!1,get:function(){return n},set:function(S){switch(S){case"/Btn":case"/Tx":case"/Ch":case"/Sig":n=S;break;default:throw new Error('Invalid value "'+S+'" for attribute FT supplied.')}}});var s=null;Object.defineProperty(this,"T",{enumerable:!0,configurable:!1,get:function(){if(!s||s.length<1){if(this instanceof Qo)return;s="FieldObject"+e.FieldNum++}var S=function(A){return A};return this.scope&&(S=this.scope.internal.getEncryptor(this.objId)),"("+ps(S(s))+")"},set:function(S){s=S.toString()}}),Object.defineProperty(this,"fieldName",{configurable:!0,enumerable:!0,get:function(){return s},set:function(S){s=S}});var l="helvetica";Object.defineProperty(this,"fontName",{enumerable:!0,configurable:!0,get:function(){return l},set:function(S){l=S}});var i="normal";Object.defineProperty(this,"fontStyle",{enumerable:!0,configurable:!0,get:function(){return i},set:function(S){i=S}});var d=0;Object.defineProperty(this,"fontSize",{enumerable:!0,configurable:!0,get:function(){return d},set:function(S){d=S}});var c=void 0;Object.defineProperty(this,"maxFontSize",{enumerable:!0,configurable:!0,get:function(){return c===void 0?50/lc:c},set:function(S){c=S}});var f="black";Object.defineProperty(this,"color",{enumerable:!0,configurable:!0,get:function(){return f},set:function(S){f=S}});var h="/F1 0 Tf 0 g";Object.defineProperty(this,"DA",{enumerable:!0,configurable:!1,get:function(){if(!(!h||this instanceof Qo||this instanceof rs))return fd(h,this.objId,this.scope)},set:function(S){S=S.toString(),h=S}});var y=null;Object.defineProperty(this,"DV",{enumerable:!1,configurable:!1,get:function(){if(y)return this instanceof ga==0?fd(y,this.objId,this.scope):y},set:function(S){S=S.toString(),y=this instanceof ga==0?S.substr(0,1)==="("?Ts(S.substr(1,S.length-2)):Ts(S):S}}),Object.defineProperty(this,"defaultValue",{enumerable:!0,configurable:!0,get:function(){return this instanceof ga==1?Ts(y.substr(1,y.length-1)):y},set:function(S){S=S.toString(),y=this instanceof ga==1?"/"+S:S}});var p=null;Object.defineProperty(this,"_V",{enumerable:!1,configurable:!1,get:function(){if(p)return p},set:function(S){this.V=S}}),Object.defineProperty(this,"V",{enumerable:!1,configurable:!1,get:function(){if(p)return this instanceof ga==0?fd(p,this.objId,this.scope):p},set:function(S){S=S.toString(),p=this instanceof ga==0?S.substr(0,1)==="("?Ts(S.substr(1,S.length-2)):Ts(S):S}}),Object.defineProperty(this,"value",{enumerable:!0,configurable:!0,get:function(){return this instanceof ga==1?Ts(p.substr(1,p.length-1)):p},set:function(S){S=S.toString(),p=this instanceof ga==1?"/"+S:S}}),Object.defineProperty(this,"hasAnnotation",{enumerable:!0,configurable:!0,get:function(){return this.Rect}}),Object.defineProperty(this,"Type",{enumerable:!0,configurable:!1,get:function(){return this.hasAnnotation?"/Annot":null}}),Object.defineProperty(this,"Subtype",{enumerable:!0,configurable:!1,get:function(){return this.hasAnnotation?"/Widget":null}});var w,b=!1;Object.defineProperty(this,"hasAppearanceStream",{enumerable:!0,configurable:!0,get:function(){return b},set:function(S){S=!!S,b=S}}),Object.defineProperty(this,"page",{enumerable:!0,configurable:!0,get:function(){if(w)return w},set:function(S){w=S}}),Object.defineProperty(this,"readOnly",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,1)},set:function(S){S?this.Ff=na(this.Ff,1):this.Ff=sa(this.Ff,1)}}),Object.defineProperty(this,"required",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,2)},set:function(S){S?this.Ff=na(this.Ff,2):this.Ff=sa(this.Ff,2)}}),Object.defineProperty(this,"noExport",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,3)},set:function(S){S?this.Ff=na(this.Ff,3):this.Ff=sa(this.Ff,3)}});var _=null;Object.defineProperty(this,"Q",{enumerable:!0,configurable:!1,get:function(){if(_!==null)return _},set:function(S){if([0,1,2].indexOf(S)===-1)throw new Error('Invalid value "'+S+'" for attribute Q supplied.');_=S}}),Object.defineProperty(this,"textAlign",{get:function(){var S;switch(_){case 0:default:S="left";break;case 1:S="center";break;case 2:S="right"}return S},configurable:!0,enumerable:!0,set:function(S){switch(S){case"right":case 2:_=2;break;case"center":case 1:_=1;break;default:_=0}}})};Ba(Sr,Dr);var Is=function(){Sr.call(this),this.FT="/Ch",this.V="()",this.fontName="zapfdingbats";var e=0;Object.defineProperty(this,"TI",{enumerable:!0,configurable:!1,get:function(){return e},set:function(a){e=a}}),Object.defineProperty(this,"topIndex",{enumerable:!0,configurable:!0,get:function(){return e},set:function(a){e=a}});var t=[];Object.defineProperty(this,"Opt",{enumerable:!0,configurable:!1,get:function(){return Mm(t,this.objId,this.scope)},set:function(a){var r,n;n=[],typeof(r=a)=="string"&&(n=function(s,l,i){i||(i=1);for(var d,c=[];d=l.exec(s);)c.push(d[i]);return c}(r,/\((.*?)\)/g)),t=n}}),this.getOptions=function(){return t},this.setOptions=function(a){t=a,this.sort&&t.sort()},this.addOption=function(a){a=(a=a||"").toString(),t.push(a),this.sort&&t.sort()},this.removeOption=function(a,r){for(r=r||!1,a=(a=a||"").toString();t.indexOf(a)!==-1&&(t.splice(t.indexOf(a),1),r!==!1););},Object.defineProperty(this,"combo",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,18)},set:function(a){a?this.Ff=na(this.Ff,18):this.Ff=sa(this.Ff,18)}}),Object.defineProperty(this,"edit",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,19)},set:function(a){this.combo===!0&&(a?this.Ff=na(this.Ff,19):this.Ff=sa(this.Ff,19))}}),Object.defineProperty(this,"sort",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,20)},set:function(a){a?(this.Ff=na(this.Ff,20),t.sort()):this.Ff=sa(this.Ff,20)}}),Object.defineProperty(this,"multiSelect",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,22)},set:function(a){a?this.Ff=na(this.Ff,22):this.Ff=sa(this.Ff,22)}}),Object.defineProperty(this,"doNotSpellCheck",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,23)},set:function(a){a?this.Ff=na(this.Ff,23):this.Ff=sa(this.Ff,23)}}),Object.defineProperty(this,"commitOnSelChange",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,27)},set:function(a){a?this.Ff=na(this.Ff,27):this.Ff=sa(this.Ff,27)}}),this.hasAppearanceStream=!1};Ba(Is,Sr);var Ds=function(){Is.call(this),this.fontName="helvetica",this.combo=!1};Ba(Ds,Is);var Rs=function(){Ds.call(this),this.combo=!0};Ba(Rs,Ds);var Oo=function(){Rs.call(this),this.edit=!0};Ba(Oo,Rs);var ga=function(){Sr.call(this),this.FT="/Btn",Object.defineProperty(this,"noToggleToOff",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,15)},set:function(a){a?this.Ff=na(this.Ff,15):this.Ff=sa(this.Ff,15)}}),Object.defineProperty(this,"radio",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,16)},set:function(a){a?this.Ff=na(this.Ff,16):this.Ff=sa(this.Ff,16)}}),Object.defineProperty(this,"pushButton",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,17)},set:function(a){a?this.Ff=na(this.Ff,17):this.Ff=sa(this.Ff,17)}}),Object.defineProperty(this,"radioIsUnison",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,26)},set:function(a){a?this.Ff=na(this.Ff,26):this.Ff=sa(this.Ff,26)}});var e,t={};Object.defineProperty(this,"MK",{enumerable:!1,configurable:!1,get:function(){var a=function(s){return s};if(this.scope&&(a=this.scope.internal.getEncryptor(this.objId)),Object.keys(t).length!==0){var r,n=[];for(r in n.push("<<"),t)n.push("/"+r+" ("+ps(a(t[r]))+")");return n.push(">>"),n.join(`
`)}},set:function(a){jt(a)==="object"&&(t=a)}}),Object.defineProperty(this,"caption",{enumerable:!0,configurable:!0,get:function(){return t.CA||""},set:function(a){typeof a=="string"&&(t.CA=a)}}),Object.defineProperty(this,"AS",{enumerable:!1,configurable:!1,get:function(){return e},set:function(a){e=a}}),Object.defineProperty(this,"appearanceState",{enumerable:!0,configurable:!0,get:function(){return e.substr(1,e.length-1)},set:function(a){e="/"+a}})};Ba(ga,Sr);var Bo=function(){ga.call(this),this.pushButton=!0};Ba(Bo,ga);var Fs=function(){ga.call(this),this.radio=!0,this.pushButton=!1;var e=[];Object.defineProperty(this,"Kids",{enumerable:!0,configurable:!1,get:function(){return e},set:function(t){e=t!==void 0?t:[]}})};Ba(Fs,ga);var Qo=function(){var e,t;Sr.call(this),Object.defineProperty(this,"Parent",{enumerable:!1,configurable:!1,get:function(){return e},set:function(n){e=n}}),Object.defineProperty(this,"optionName",{enumerable:!1,configurable:!0,get:function(){return t},set:function(n){t=n}});var a,r={};Object.defineProperty(this,"MK",{enumerable:!1,configurable:!1,get:function(){var n=function(i){return i};this.scope&&(n=this.scope.internal.getEncryptor(this.objId));var s,l=[];for(s in l.push("<<"),r)l.push("/"+s+" ("+ps(n(r[s]))+")");return l.push(">>"),l.join(`
`)},set:function(n){jt(n)==="object"&&(r=n)}}),Object.defineProperty(this,"caption",{enumerable:!0,configurable:!0,get:function(){return r.CA||""},set:function(n){typeof n=="string"&&(r.CA=n)}}),Object.defineProperty(this,"AS",{enumerable:!1,configurable:!1,get:function(){return a},set:function(n){a=n}}),Object.defineProperty(this,"appearanceState",{enumerable:!0,configurable:!0,get:function(){return a.substr(1,a.length-1)},set:function(n){a="/"+n}}),this.caption="l",this.appearanceState="Off",this._AppearanceType=Ce.RadioButton.Circle,this.appearanceStreamContent=this._AppearanceType.createAppearanceStream(this.optionName)};Ba(Qo,Sr),Fs.prototype.setAppearance=function(e){if(!("createAppearanceStream"in e)||!("getCA"in e))throw new Error("Couldn't assign Appearance to RadioButton. Appearance was Invalid!");for(var t in this.Kids)if(this.Kids.hasOwnProperty(t)){var a=this.Kids[t];a.appearanceStreamContent=e.createAppearanceStream(a.optionName),a.caption=e.getCA()}},Fs.prototype.createOption=function(e){var t=new Qo;return t.Parent=this,t.optionName=e,this.Kids.push(t),dv.call(this.scope,t),t};var Uo=function(){ga.call(this),this.fontName="zapfdingbats",this.caption="3",this.appearanceState="On",this.value="On",this.textAlign="center",this.appearanceStreamContent=Ce.CheckBox.createAppearanceStream()};Ba(Uo,ga);var rs=function(){Sr.call(this),this.FT="/Tx",Object.defineProperty(this,"multiline",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,13)},set:function(t){t?this.Ff=na(this.Ff,13):this.Ff=sa(this.Ff,13)}}),Object.defineProperty(this,"fileSelect",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,21)},set:function(t){t?this.Ff=na(this.Ff,21):this.Ff=sa(this.Ff,21)}}),Object.defineProperty(this,"doNotSpellCheck",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,23)},set:function(t){t?this.Ff=na(this.Ff,23):this.Ff=sa(this.Ff,23)}}),Object.defineProperty(this,"doNotScroll",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,24)},set:function(t){t?this.Ff=na(this.Ff,24):this.Ff=sa(this.Ff,24)}}),Object.defineProperty(this,"comb",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,25)},set:function(t){t?this.Ff=na(this.Ff,25):this.Ff=sa(this.Ff,25)}}),Object.defineProperty(this,"richText",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,26)},set:function(t){t?this.Ff=na(this.Ff,26):this.Ff=sa(this.Ff,26)}});var e=null;Object.defineProperty(this,"MaxLen",{enumerable:!0,configurable:!1,get:function(){return e},set:function(t){e=t}}),Object.defineProperty(this,"maxLength",{enumerable:!0,configurable:!0,get:function(){return e},set:function(t){Number.isInteger(t)&&(e=t)}}),Object.defineProperty(this,"hasAppearanceStream",{enumerable:!0,configurable:!0,get:function(){return this.V||this.DV}})};Ba(rs,Sr);var Ho=function(){rs.call(this),Object.defineProperty(this,"password",{enumerable:!0,configurable:!0,get:function(){return!!ra(this.Ff,14)},set:function(e){e?this.Ff=na(this.Ff,14):this.Ff=sa(this.Ff,14)}}),this.password=!0};Ba(Ho,rs);var Ce={CheckBox:{createAppearanceStream:function(){return{N:{On:Ce.CheckBox.YesNormal},D:{On:Ce.CheckBox.YesPushDown,Off:Ce.CheckBox.OffPushDown}}},YesPushDown:function(e){var t=Mr(e);t.scope=e.scope;var a=[],r=e.scope.internal.getFont(e.fontName,e.fontStyle).id,n=e.scope.__private__.encodeColorString(e.color),s=Fd(e,e.caption);return a.push("0.749023 g"),a.push("0 0 "+at(Ce.internal.getWidth(e))+" "+at(Ce.internal.getHeight(e))+" re"),a.push("f"),a.push("BMC"),a.push("q"),a.push("0 0 1 rg"),a.push("/"+r+" "+at(s.fontSize)+" Tf "+n),a.push("BT"),a.push(s.text),a.push("ET"),a.push("Q"),a.push("EMC"),t.stream=a.join(`
`),t},YesNormal:function(e){var t=Mr(e);t.scope=e.scope;var a=e.scope.internal.getFont(e.fontName,e.fontStyle).id,r=e.scope.__private__.encodeColorString(e.color),n=[],s=Ce.internal.getHeight(e),l=Ce.internal.getWidth(e),i=Fd(e,e.caption);return n.push("1 g"),n.push("0 0 "+at(l)+" "+at(s)+" re"),n.push("f"),n.push("q"),n.push("0 0 1 rg"),n.push("0 0 "+at(l-1)+" "+at(s-1)+" re"),n.push("W"),n.push("n"),n.push("0 g"),n.push("BT"),n.push("/"+a+" "+at(i.fontSize)+" Tf "+r),n.push(i.text),n.push("ET"),n.push("Q"),t.stream=n.join(`
`),t},OffPushDown:function(e){var t=Mr(e);t.scope=e.scope;var a=[];return a.push("0.749023 g"),a.push("0 0 "+at(Ce.internal.getWidth(e))+" "+at(Ce.internal.getHeight(e))+" re"),a.push("f"),t.stream=a.join(`
`),t}},RadioButton:{Circle:{createAppearanceStream:function(e){var t={D:{Off:Ce.RadioButton.Circle.OffPushDown},N:{}};return t.N[e]=Ce.RadioButton.Circle.YesNormal,t.D[e]=Ce.RadioButton.Circle.YesPushDown,t},getCA:function(){return"l"},YesNormal:function(e){var t=Mr(e);t.scope=e.scope;var a=[],r=Ce.internal.getWidth(e)<=Ce.internal.getHeight(e)?Ce.internal.getWidth(e)/4:Ce.internal.getHeight(e)/4;r=Number((.9*r).toFixed(5));var n=Ce.internal.Bezier_C,s=Number((r*n).toFixed(5));return a.push("q"),a.push("1 0 0 1 "+En(Ce.internal.getWidth(e)/2)+" "+En(Ce.internal.getHeight(e)/2)+" cm"),a.push(r+" 0 m"),a.push(r+" "+s+" "+s+" "+r+" 0 "+r+" c"),a.push("-"+s+" "+r+" -"+r+" "+s+" -"+r+" 0 c"),a.push("-"+r+" -"+s+" -"+s+" -"+r+" 0 -"+r+" c"),a.push(s+" -"+r+" "+r+" -"+s+" "+r+" 0 c"),a.push("f"),a.push("Q"),t.stream=a.join(`
`),t},YesPushDown:function(e){var t=Mr(e);t.scope=e.scope;var a=[],r=Ce.internal.getWidth(e)<=Ce.internal.getHeight(e)?Ce.internal.getWidth(e)/4:Ce.internal.getHeight(e)/4;r=Number((.9*r).toFixed(5));var n=Number((2*r).toFixed(5)),s=Number((n*Ce.internal.Bezier_C).toFixed(5)),l=Number((r*Ce.internal.Bezier_C).toFixed(5));return a.push("0.749023 g"),a.push("q"),a.push("1 0 0 1 "+En(Ce.internal.getWidth(e)/2)+" "+En(Ce.internal.getHeight(e)/2)+" cm"),a.push(n+" 0 m"),a.push(n+" "+s+" "+s+" "+n+" 0 "+n+" c"),a.push("-"+s+" "+n+" -"+n+" "+s+" -"+n+" 0 c"),a.push("-"+n+" -"+s+" -"+s+" -"+n+" 0 -"+n+" c"),a.push(s+" -"+n+" "+n+" -"+s+" "+n+" 0 c"),a.push("f"),a.push("Q"),a.push("0 g"),a.push("q"),a.push("1 0 0 1 "+En(Ce.internal.getWidth(e)/2)+" "+En(Ce.internal.getHeight(e)/2)+" cm"),a.push(r+" 0 m"),a.push(r+" "+l+" "+l+" "+r+" 0 "+r+" c"),a.push("-"+l+" "+r+" -"+r+" "+l+" -"+r+" 0 c"),a.push("-"+r+" -"+l+" -"+l+" -"+r+" 0 -"+r+" c"),a.push(l+" -"+r+" "+r+" -"+l+" "+r+" 0 c"),a.push("f"),a.push("Q"),t.stream=a.join(`
`),t},OffPushDown:function(e){var t=Mr(e);t.scope=e.scope;var a=[],r=Ce.internal.getWidth(e)<=Ce.internal.getHeight(e)?Ce.internal.getWidth(e)/4:Ce.internal.getHeight(e)/4;r=Number((.9*r).toFixed(5));var n=Number((2*r).toFixed(5)),s=Number((n*Ce.internal.Bezier_C).toFixed(5));return a.push("0.749023 g"),a.push("q"),a.push("1 0 0 1 "+En(Ce.internal.getWidth(e)/2)+" "+En(Ce.internal.getHeight(e)/2)+" cm"),a.push(n+" 0 m"),a.push(n+" "+s+" "+s+" "+n+" 0 "+n+" c"),a.push("-"+s+" "+n+" -"+n+" "+s+" -"+n+" 0 c"),a.push("-"+n+" -"+s+" -"+s+" -"+n+" 0 -"+n+" c"),a.push(s+" -"+n+" "+n+" -"+s+" "+n+" 0 c"),a.push("f"),a.push("Q"),t.stream=a.join(`
`),t}},Cross:{createAppearanceStream:function(e){var t={D:{Off:Ce.RadioButton.Cross.OffPushDown},N:{}};return t.N[e]=Ce.RadioButton.Cross.YesNormal,t.D[e]=Ce.RadioButton.Cross.YesPushDown,t},getCA:function(){return"8"},YesNormal:function(e){var t=Mr(e);t.scope=e.scope;var a=[],r=Ce.internal.calculateCross(e);return a.push("q"),a.push("1 1 "+at(Ce.internal.getWidth(e)-2)+" "+at(Ce.internal.getHeight(e)-2)+" re"),a.push("W"),a.push("n"),a.push(at(r.x1.x)+" "+at(r.x1.y)+" m"),a.push(at(r.x2.x)+" "+at(r.x2.y)+" l"),a.push(at(r.x4.x)+" "+at(r.x4.y)+" m"),a.push(at(r.x3.x)+" "+at(r.x3.y)+" l"),a.push("s"),a.push("Q"),t.stream=a.join(`
`),t},YesPushDown:function(e){var t=Mr(e);t.scope=e.scope;var a=Ce.internal.calculateCross(e),r=[];return r.push("0.749023 g"),r.push("0 0 "+at(Ce.internal.getWidth(e))+" "+at(Ce.internal.getHeight(e))+" re"),r.push("f"),r.push("q"),r.push("1 1 "+at(Ce.internal.getWidth(e)-2)+" "+at(Ce.internal.getHeight(e)-2)+" re"),r.push("W"),r.push("n"),r.push(at(a.x1.x)+" "+at(a.x1.y)+" m"),r.push(at(a.x2.x)+" "+at(a.x2.y)+" l"),r.push(at(a.x4.x)+" "+at(a.x4.y)+" m"),r.push(at(a.x3.x)+" "+at(a.x3.y)+" l"),r.push("s"),r.push("Q"),t.stream=r.join(`
`),t},OffPushDown:function(e){var t=Mr(e);t.scope=e.scope;var a=[];return a.push("0.749023 g"),a.push("0 0 "+at(Ce.internal.getWidth(e))+" "+at(Ce.internal.getHeight(e))+" re"),a.push("f"),t.stream=a.join(`
`),t}}},createDefaultAppearanceStream:function(e){var t=e.scope.internal.getFont(e.fontName,e.fontStyle).id,a=e.scope.__private__.encodeColorString(e.color);return"/"+t+" "+e.fontSize+" Tf "+a}};Ce.internal={Bezier_C:.551915024494,calculateCross:function(e){var t=Ce.internal.getWidth(e),a=Ce.internal.getHeight(e),r=Math.min(t,a);return{x1:{x:(t-r)/2,y:(a-r)/2+r},x2:{x:(t-r)/2+r,y:(a-r)/2},x3:{x:(t-r)/2,y:(a-r)/2},x4:{x:(t-r)/2+r,y:(a-r)/2+r}}}},Ce.internal.getWidth=function(e){var t=0;return jt(e)==="object"&&(t=Tp(e.Rect[2])),t},Ce.internal.getHeight=function(e){var t=0;return jt(e)==="object"&&(t=Tp(e.Rect[3])),t};var dv=Yt.addField=function(e){if(lv(this,e),!(e instanceof Sr))throw new Error("Invalid argument passed to jsPDF.addField.");var t;return(t=e).scope.internal.acroformPlugin.printedOut&&(t.scope.internal.acroformPlugin.printedOut=!1,t.scope.internal.acroformPlugin.acroFormDictionaryRoot=null),t.scope.internal.acroformPlugin.acroFormDictionaryRoot.Fields.push(t),e.page=e.scope.internal.getCurrentPageInfo().pageNumber,this};Yt.AcroFormChoiceField=Is,Yt.AcroFormListBox=Ds,Yt.AcroFormComboBox=Rs,Yt.AcroFormEditBox=Oo,Yt.AcroFormButton=ga,Yt.AcroFormPushButton=Bo,Yt.AcroFormRadioButton=Fs,Yt.AcroFormCheckBox=Uo,Yt.AcroFormTextField=rs,Yt.AcroFormPasswordField=Ho,Yt.AcroFormAppearance=Ce,Yt.AcroForm={ChoiceField:Is,ListBox:Ds,ComboBox:Rs,EditBox:Oo,Button:ga,PushButton:Bo,RadioButton:Fs,CheckBox:Uo,TextField:rs,PasswordField:Ho,Appearance:Ce},He.AcroForm={ChoiceField:Is,ListBox:Ds,ComboBox:Rs,EditBox:Oo,Button:ga,PushButton:Bo,RadioButton:Fs,CheckBox:Uo,TextField:rs,PasswordField:Ho,Appearance:Ce};He.AcroForm;function Rm(e){return e.reduce(function(t,a,r){return t[a]=r,t},{})}(function(e){var t="addImage_";e.__addimage__={};var a="UNKNOWN",r={PNG:[[137,80,78,71]],TIFF:[[77,77,0,42],[73,73,42,0]],JPEG:[[255,216,255,224,void 0,void 0,74,70,73,70,0],[255,216,255,225,void 0,void 0,69,120,105,102,0,0],[255,216,255,219],[255,216,255,238]],JPEG2000:[[0,0,0,12,106,80,32,32]],GIF87a:[[71,73,70,56,55,97]],GIF89a:[[71,73,70,56,57,97]],WEBP:[[82,73,70,70,void 0,void 0,void 0,void 0,87,69,66,80]],BMP:[[66,77],[66,65],[67,73],[67,80],[73,67],[80,84]]},n=e.__addimage__.getImageFileTypeByImageData=function(P,C){var M,D,Q,le,se,X=a;if((C=C||a)==="RGBA"||P.data!==void 0&&P.data instanceof Uint8ClampedArray&&"height"in P&&"width"in P)return"RGBA";if(j(P))for(se in r)for(Q=r[se],M=0;M<Q.length;M+=1){for(le=!0,D=0;D<Q[M].length;D+=1)if(Q[M][D]!==void 0&&Q[M][D]!==P[D]){le=!1;break}if(le===!0){X=se;break}}else for(se in r)for(Q=r[se],M=0;M<Q.length;M+=1){for(le=!0,D=0;D<Q[M].length;D+=1)if(Q[M][D]!==void 0&&Q[M][D]!==P.charCodeAt(D)){le=!1;break}if(le===!0){X=se;break}}return X===a&&C!==a&&(X=C),X},s=function P(C){for(var M=this.internal.write,D=this.internal.putStream,Q=(0,this.internal.getFilters)();Q.indexOf("FlateEncode")!==-1;)Q.splice(Q.indexOf("FlateEncode"),1);C.objectId=this.internal.newObject();var le=[];if(le.push({key:"Type",value:"/XObject"}),le.push({key:"Subtype",value:"/Image"}),le.push({key:"Width",value:C.width}),le.push({key:"Height",value:C.height}),C.colorSpace===S.INDEXED?le.push({key:"ColorSpace",value:"[/Indexed /DeviceRGB "+(C.palette.length/3-1)+" "+("sMask"in C&&C.sMask!==void 0?C.objectId+2:C.objectId+1)+" 0 R]"}):(le.push({key:"ColorSpace",value:"/"+C.colorSpace}),C.colorSpace===S.DEVICE_CMYK&&le.push({key:"Decode",value:"[1 0 1 0 1 0 1 0]"})),le.push({key:"BitsPerComponent",value:C.bitsPerComponent}),"decodeParameters"in C&&C.decodeParameters!==void 0&&le.push({key:"DecodeParms",value:"<<"+C.decodeParameters+">>"}),"transparency"in C&&Array.isArray(C.transparency)&&C.transparency.length>0){for(var se="",X=0,ce=C.transparency.length;X<ce;X++)se+=C.transparency[X]+" "+C.transparency[X]+" ";le.push({key:"Mask",value:"["+se+"]"})}C.sMask!==void 0&&le.push({key:"SMask",value:C.objectId+1+" 0 R"});var me=C.filter!==void 0?["/"+C.filter]:void 0;if(D({data:C.data,additionalKeyValues:le,alreadyAppliedFilters:me,objectId:C.objectId}),M("endobj"),"sMask"in C&&C.sMask!==void 0){var re,v=(re=C.sMaskBitsPerComponent)!==null&&re!==void 0?re:C.bitsPerComponent,O={width:C.width,height:C.height,colorSpace:"DeviceGray",bitsPerComponent:v,data:C.sMask};"filter"in C&&(O.decodeParameters="/Predictor ".concat(C.predictor," /Colors 1 /BitsPerComponent ").concat(v," /Columns ").concat(C.width),O.filter=C.filter),P.call(this,O)}if(C.colorSpace===S.INDEXED){var V=this.internal.newObject();D({data:F(new Uint8Array(C.palette)),objectId:V}),M("endobj")}},l=function(){var P=this.internal.collections[t+"images"];for(var C in P)s.call(this,P[C])},i=function(){var P,C=this.internal.collections[t+"images"],M=this.internal.write;for(var D in C)M("/I"+(P=C[D]).index,P.objectId,"0","R")},d=function(){this.internal.collections[t+"images"]||(this.internal.collections[t+"images"]={},this.internal.events.subscribe("putResources",l),this.internal.events.subscribe("putXobjectDict",i))},c=function(){var P=this.internal.collections[t+"images"];return d.call(this),P},f=function(){return Object.keys(this.internal.collections[t+"images"]).length},h=function(P){return typeof e["process"+P.toUpperCase()]=="function"},y=function(P){return jt(P)==="object"&&P.nodeType===1},p=function(P,C){if(P.nodeName==="IMG"&&P.hasAttribute("src")){var M=""+P.getAttribute("src");if(M.indexOf("data:image/")===0)return Fo(unescape(M).split("base64,").pop());var D=e.loadFile(M,!0);if(D!==void 0)return D}if(P.nodeName==="CANVAS"){if(P.width===0||P.height===0)throw new Error("Given canvas must have data. Canvas width: "+P.width+", height: "+P.height);var Q;switch(C){case"PNG":Q="image/png";break;case"WEBP":Q="image/webp";break;default:Q="image/jpeg"}return Fo(P.toDataURL(Q,1).split("base64,").pop())}},w=function(P){var C=this.internal.collections[t+"images"];if(C){for(var M in C)if(P===C[M].alias)return C[M]}},b=function(P,C,M){return P||C||(P=-96,C=-96),P<0&&(P=-1*M.width*72/P/this.internal.scaleFactor),C<0&&(C=-1*M.height*72/C/this.internal.scaleFactor),P===0&&(P=C*M.width/M.height),C===0&&(C=P*M.height/M.width),[P,C]},_=function(P,C,M,D,Q,le){var se=b.call(this,M,D,Q),X=this.internal.getCoordinateString,ce=this.internal.getVerticalCoordinateString,me=c.call(this);if(M=se[0],D=se[1],me[Q.index]=Q,le){le*=Math.PI/180;var re=Math.cos(le),v=Math.sin(le),O=function(Y){return Y.toFixed(4)},V=[O(re),O(v),O(-1*v),O(re),0,0,"cm"]}this.internal.write("q"),le?(this.internal.write([1,"0","0",1,X(P),ce(C+D),"cm"].join(" ")),this.internal.write(V.join(" ")),this.internal.write([X(M),"0","0",X(D),"0","0","cm"].join(" "))):this.internal.write([X(M),"0","0",X(D),X(P),ce(C+D),"cm"].join(" ")),this.isAdvancedAPI()&&this.internal.write([1,0,0,-1,0,0,"cm"].join(" ")),this.internal.write("/I"+Q.index+" Do"),this.internal.write("Q")},S=e.color_spaces={DEVICE_RGB:"DeviceRGB",DEVICE_GRAY:"DeviceGray",DEVICE_CMYK:"DeviceCMYK",CAL_GREY:"CalGray",CAL_RGB:"CalRGB",LAB:"Lab",ICC_BASED:"ICCBased",INDEXED:"Indexed",PATTERN:"Pattern",SEPARATION:"Separation",DEVICE_N:"DeviceN"};e.decode={DCT_DECODE:"DCTDecode",FLATE_DECODE:"FlateDecode",LZW_DECODE:"LZWDecode",JPX_DECODE:"JPXDecode",JBIG2_DECODE:"JBIG2Decode",ASCII85_DECODE:"ASCII85Decode",ASCII_HEX_DECODE:"ASCIIHexDecode",RUN_LENGTH_DECODE:"RunLengthDecode",CCITT_FAX_DECODE:"CCITTFaxDecode"};var A=e.image_compression={NONE:"NONE",FAST:"FAST",MEDIUM:"MEDIUM",SLOW:"SLOW"},L=e.__addimage__.sHashCode=function(P){var C,M,D=0;if(typeof P=="string")for(M=P.length,C=0;C<M;C++)D=(D<<5)-D+P.charCodeAt(C),D|=0;else if(j(P))for(M=P.byteLength/2,C=0;C<M;C++)D=(D<<5)-D+P[C],D|=0;return D},k=e.__addimage__.validateStringAsBase64=function(P){(P=P||"").toString().trim();var C=!0;return P.length===0&&(C=!1),P.length%4!=0&&(C=!1),/^[A-Za-z0-9+/]+$/.test(P.substr(0,P.length-2))===!1&&(C=!1),/^[A-Za-z0-9/][A-Za-z0-9+/]|[A-Za-z0-9+/]=|==$/.test(P.substr(-2))===!1&&(C=!1),C},I=e.__addimage__.extractImageFromDataUrl=function(P){if(P==null||!(P=P.trim()).startsWith("data:"))return null;var C=P.indexOf(",");return C<0?null:P.substring(0,C).trim().endsWith("base64")?P.substring(C+1):null};e.__addimage__.isArrayBuffer=function(P){return P instanceof ArrayBuffer};var j=e.__addimage__.isArrayBufferView=function(P){return P instanceof Int8Array||P instanceof Uint8Array||P instanceof Uint8ClampedArray||P instanceof Int16Array||P instanceof Uint16Array||P instanceof Int32Array||P instanceof Uint32Array||P instanceof Float32Array||P instanceof Float64Array},W=e.__addimage__.binaryStringToUint8Array=function(P){for(var C=P.length,M=new Uint8Array(C),D=0;D<C;D++)M[D]=P.charCodeAt(D);return M},F=e.__addimage__.arrayBufferToBinaryString=function(P){for(var C="",M=j(P)?P:new Uint8Array(P),D=0;D<M.length;D+=8192)C+=String.fromCharCode.apply(null,M.subarray(D,D+8192));return C};e.addImage=function(){var P,C,M,D,Q,le,se,X,ce;if(typeof arguments[1]=="number"?(C=a,M=arguments[1],D=arguments[2],Q=arguments[3],le=arguments[4],se=arguments[5],X=arguments[6],ce=arguments[7]):(C=arguments[1],M=arguments[2],D=arguments[3],Q=arguments[4],le=arguments[5],se=arguments[6],X=arguments[7],ce=arguments[8]),jt(P=arguments[0])==="object"&&!y(P)&&"imageData"in P){var me=P;P=me.imageData,C=me.format||C||a,M=me.x||M||0,D=me.y||D||0,Q=me.w||me.width||Q,le=me.h||me.height||le,se=me.alias||se,X=me.compression||X,ce=me.rotation||me.angle||ce}var re=this.internal.getFilters();if(X===void 0&&re.indexOf("FlateEncode")!==-1&&(X="SLOW"),isNaN(M)||isNaN(D))throw new Error("Invalid coordinates passed to jsPDF.addImage");d.call(this);var v=q.call(this,P,C,se,X);return _.call(this,M,D,Q,le,v,ce),this};var q=function(P,C,M,D){var Q,le,se;if(typeof P=="string"&&n(P)===a){P=unescape(P);var X=J(P,!1);(X!==""||(X=e.loadFile(P,!0))!==void 0)&&(P=X)}if(y(P)&&(P=p(P,C)),C=n(P,C),!h(C))throw new Error("addImage does not support files of type '"+C+"', please ensure that a plugin for '"+C+"' support is added.");if(((se=M)==null||se.length===0)&&(M=function(ce){return typeof ce=="string"||j(ce)?L(ce):j(ce.data)?L(ce.data):null}(P)),(Q=w.call(this,M))||(P instanceof Uint8Array||C==="RGBA"||(le=P,P=W(P)),Q=this["process"+C.toUpperCase()](P,f.call(this),M,function(ce){return ce&&typeof ce=="string"&&(ce=ce.toUpperCase()),ce in e.image_compression?ce:A.NONE}(D),le)),!Q)throw new Error("An unknown error occurred whilst processing the image.");return Q},J=e.__addimage__.convertBase64ToBinaryString=function(P,C){C=typeof C!="boolean"||C;var M,D="";if(typeof P=="string"){var Q;M=(Q=I(P))!==null&&Q!==void 0?Q:P;try{D=Fo(M)}catch(le){if(C)throw k(M)?new Error("atob-Error in jsPDF.convertBase64ToBinaryString "+le.message):new Error("Supplied Data is not a valid base64-String jsPDF.convertBase64ToBinaryString ")}}return D};e.getImageProperties=function(P){var C,M,D="";if(y(P)&&(P=p(P)),typeof P=="string"&&n(P)===a&&((D=J(P,!1))===""&&(D=e.loadFile(P)||""),P=D),M=n(P),!h(M))throw new Error("addImage does not support files of type '"+M+"', please ensure that a plugin for '"+M+"' support is added.");if(P instanceof Uint8Array||(P=W(P)),!(C=this["process"+M.toUpperCase()](P)))throw new Error("An unknown error occurred whilst processing the image");return C.fileType=M,C}})(He.API),function(e){var t=function(a){if(a!==void 0&&a!="")return!0};He.API.events.push(["addPage",function(a){this.internal.getPageInfo(a.pageNumber).pageContext.annotations=[]}]),e.events.push(["putPage",function(a){for(var r,n,s,l=this.internal.getCoordinateString,i=this.internal.getVerticalCoordinateString,d=this.internal.getPageInfoByObjId(a.objId),c=a.pageContext.annotations,f=!1,h=0;h<c.length&&!f;h++)switch((r=c[h]).type){case"link":(t(r.options.url)||t(r.options.pageNumber))&&(f=!0);break;case"reference":case"text":case"freetext":f=!0}if(f!=0){this.internal.write("/Annots [");for(var y=0;y<c.length;y++){r=c[y];var p=this.internal.pdfEscape,w=this.internal.getEncryptor(a.objId);switch(r.type){case"reference":this.internal.write(" "+r.object.objId+" 0 R ");break;case"text":var b=this.internal.newAdditionalObject(),_=this.internal.newAdditionalObject(),S=this.internal.getEncryptor(b.objId),A=r.title||"Note";s="<</Type /Annot /Subtype /Text "+(n="/Rect ["+l(r.bounds.x)+" "+i(r.bounds.y+r.bounds.h)+" "+l(r.bounds.x+r.bounds.w)+" "+i(r.bounds.y)+"] ")+"/Contents ("+p(S(r.contents))+")",s+=" /Popup "+_.objId+" 0 R",s+=" /P "+d.objId+" 0 R",s+=" /T ("+p(S(A))+") >>",b.content=s;var L=b.objId+" 0 R";s="<</Type /Annot /Subtype /Popup "+(n="/Rect ["+l(r.bounds.x+30)+" "+i(r.bounds.y+r.bounds.h)+" "+l(r.bounds.x+r.bounds.w+30)+" "+i(r.bounds.y)+"] ")+" /Parent "+L,r.open&&(s+=" /Open true"),s+=" >>",_.content=s,this.internal.write(b.objId,"0 R",_.objId,"0 R");break;case"freetext":n="/Rect ["+l(r.bounds.x)+" "+i(r.bounds.y)+" "+l(r.bounds.x+r.bounds.w)+" "+i(r.bounds.y+r.bounds.h)+"] ";var k=r.color||"#000000";s="<</Type /Annot /Subtype /FreeText "+n+"/Contents ("+p(w(r.contents))+")",s+=" /DS(font: Helvetica,sans-serif 12.0pt; text-align:left; color:#"+k+")",s+=" /Border [0 0 0]",s+=" >>",this.internal.write(s);break;case"link":if(r.options.name){var I=this.annotations._nameMap[r.options.name];r.options.pageNumber=I.page,r.options.top=I.y}else r.options.top||(r.options.top=0);if(n="/Rect ["+r.finalBounds.x+" "+r.finalBounds.y+" "+r.finalBounds.w+" "+r.finalBounds.h+"] ",s="",r.options.url)s="<</Type /Annot /Subtype /Link "+n+"/Border [0 0 0] /A <</S /URI /URI ("+p(w(r.options.url))+") >>";else if(r.options.pageNumber)switch(s="<</Type /Annot /Subtype /Link "+n+"/Border [0 0 0] /Dest ["+this.internal.getPageInfo(r.options.pageNumber).objId+" 0 R",r.options.magFactor=r.options.magFactor||"XYZ",r.options.magFactor){case"Fit":s+=" /Fit]";break;case"FitH":s+=" /FitH "+r.options.top+"]";break;case"FitV":r.options.left=r.options.left||0,s+=" /FitV "+r.options.left+"]";break;default:var j=i(r.options.top);r.options.left=r.options.left||0,r.options.zoom===void 0&&(r.options.zoom=0),s+=" /XYZ "+r.options.left+" "+j+" "+r.options.zoom+"]"}s!=""&&(s+=" >>",this.internal.write(s))}}this.internal.write("]")}}]),e.createAnnotation=function(a){var r=this.internal.getCurrentPageInfo();switch(a.type){case"link":this.link(a.bounds.x,a.bounds.y,a.bounds.w,a.bounds.h,a);break;case"text":case"freetext":r.pageContext.annotations.push(a)}},e.link=function(a,r,n,s,l){var i=this.internal.getCurrentPageInfo(),d=this.internal.getCoordinateString,c=this.internal.getVerticalCoordinateString;i.pageContext.annotations.push({finalBounds:{x:d(a),y:c(r),w:d(a+n),h:c(r+s)},options:l,type:"link"})},e.textWithLink=function(a,r,n,s){var l,i,d=this.getTextWidth(a),c=this.internal.getLineHeight()/this.internal.scaleFactor;if(s.maxWidth!==void 0){i=s.maxWidth;var f=this.splitTextToSize(a,i).length;l=Math.ceil(c*f)}else i=d,l=c;return this.text(a,r,n,s),n+=.2*c,s.align==="center"&&(r-=d/2),s.align==="right"&&(r-=d),this.link(r,n-c,i,l,s),d},e.getTextWidth=function(a){var r=this.internal.getFontSize();return this.getStringUnitWidth(a)*r/this.internal.scaleFactor}}(He.API),function(e){var t={1569:[65152],1570:[65153,65154],1571:[65155,65156],1572:[65157,65158],1573:[65159,65160],1574:[65161,65162,65163,65164],1575:[65165,65166],1576:[65167,65168,65169,65170],1577:[65171,65172],1578:[65173,65174,65175,65176],1579:[65177,65178,65179,65180],1580:[65181,65182,65183,65184],1581:[65185,65186,65187,65188],1582:[65189,65190,65191,65192],1583:[65193,65194],1584:[65195,65196],1585:[65197,65198],1586:[65199,65200],1587:[65201,65202,65203,65204],1588:[65205,65206,65207,65208],1589:[65209,65210,65211,65212],1590:[65213,65214,65215,65216],1591:[65217,65218,65219,65220],1592:[65221,65222,65223,65224],1593:[65225,65226,65227,65228],1594:[65229,65230,65231,65232],1601:[65233,65234,65235,65236],1602:[65237,65238,65239,65240],1603:[65241,65242,65243,65244],1604:[65245,65246,65247,65248],1605:[65249,65250,65251,65252],1606:[65253,65254,65255,65256],1607:[65257,65258,65259,65260],1608:[65261,65262],1609:[65263,65264,64488,64489],1610:[65265,65266,65267,65268],1649:[64336,64337],1655:[64477],1657:[64358,64359,64360,64361],1658:[64350,64351,64352,64353],1659:[64338,64339,64340,64341],1662:[64342,64343,64344,64345],1663:[64354,64355,64356,64357],1664:[64346,64347,64348,64349],1667:[64374,64375,64376,64377],1668:[64370,64371,64372,64373],1670:[64378,64379,64380,64381],1671:[64382,64383,64384,64385],1672:[64392,64393],1676:[64388,64389],1677:[64386,64387],1678:[64390,64391],1681:[64396,64397],1688:[64394,64395],1700:[64362,64363,64364,64365],1702:[64366,64367,64368,64369],1705:[64398,64399,64400,64401],1709:[64467,64468,64469,64470],1711:[64402,64403,64404,64405],1713:[64410,64411,64412,64413],1715:[64406,64407,64408,64409],1722:[64414,64415],1723:[64416,64417,64418,64419],1726:[64426,64427,64428,64429],1728:[64420,64421],1729:[64422,64423,64424,64425],1733:[64480,64481],1734:[64473,64474],1735:[64471,64472],1736:[64475,64476],1737:[64482,64483],1739:[64478,64479],1740:[64508,64509,64510,64511],1744:[64484,64485,64486,64487],1746:[64430,64431],1747:[64432,64433]},a={65247:{65154:65269,65156:65271,65160:65273,65166:65275},65248:{65154:65270,65156:65272,65160:65274,65166:65276},65165:{65247:{65248:{65258:65010}}},1617:{1612:64606,1613:64607,1614:64608,1615:64609,1616:64610}},r={1612:64606,1613:64607,1614:64608,1615:64609,1616:64610},n=[1570,1571,1573,1575];e.__arabicParser__={};var s=e.__arabicParser__.isInArabicSubstitutionA=function(b){return t[b.charCodeAt(0)]!==void 0},l=e.__arabicParser__.isArabicLetter=function(b){return typeof b=="string"&&/^[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+$/.test(b)},i=e.__arabicParser__.isArabicEndLetter=function(b){return l(b)&&s(b)&&t[b.charCodeAt(0)].length<=2},d=e.__arabicParser__.isArabicAlfLetter=function(b){return l(b)&&n.indexOf(b.charCodeAt(0))>=0};e.__arabicParser__.arabicLetterHasIsolatedForm=function(b){return l(b)&&s(b)&&t[b.charCodeAt(0)].length>=1};var c=e.__arabicParser__.arabicLetterHasFinalForm=function(b){return l(b)&&s(b)&&t[b.charCodeAt(0)].length>=2};e.__arabicParser__.arabicLetterHasInitialForm=function(b){return l(b)&&s(b)&&t[b.charCodeAt(0)].length>=3};var f=e.__arabicParser__.arabicLetterHasMedialForm=function(b){return l(b)&&s(b)&&t[b.charCodeAt(0)].length==4},h=e.__arabicParser__.resolveLigatures=function(b){var _=0,S=a,A="",L=0;for(_=0;_<b.length;_+=1)S[b.charCodeAt(_)]!==void 0?(L++,typeof(S=S[b.charCodeAt(_)])=="number"&&(A+=String.fromCharCode(S),S=a,L=0),_===b.length-1&&(S=a,A+=b.charAt(_-(L-1)),_-=L-1,L=0)):(S=a,A+=b.charAt(_-L),_-=L,L=0);return A};e.__arabicParser__.isArabicDiacritic=function(b){return b!==void 0&&r[b.charCodeAt(0)]!==void 0};var y=e.__arabicParser__.getCorrectForm=function(b,_,S){return l(b)?s(b)===!1?-1:!c(b)||!l(_)&&!l(S)||!l(S)&&i(_)||i(b)&&!l(_)||i(b)&&d(_)||i(b)&&i(_)?0:f(b)&&l(_)&&!i(_)&&l(S)&&c(S)?3:i(b)||!l(S)?1:2:-1},p=function(b){var _=0,S=0,A=0,L="",k="",I="",j=(b=b||"").split("\\s+"),W=[];for(_=0;_<j.length;_+=1){for(W.push(""),S=0;S<j[_].length;S+=1)L=j[_][S],k=j[_][S-1],I=j[_][S+1],l(L)?(A=y(L,k,I),W[_]+=A!==-1?String.fromCharCode(t[L.charCodeAt(0)][A]):L):W[_]+=L;W[_]=h(W[_])}return W.join(" ")},w=e.__arabicParser__.processArabic=e.processArabic=function(){var b,_=typeof arguments[0]=="string"?arguments[0]:arguments[0].text,S=[];if(Array.isArray(_)){var A=0;for(S=[],A=0;A<_.length;A+=1)Array.isArray(_[A])?S.push([p(_[A][0]),_[A][1],_[A][2]]):S.push([p(_[A])]);b=S}else b=p(_);return typeof arguments[0]=="string"?b:(arguments[0].text=b,arguments[0])};e.events.push(["preProcessText",w])}(He.API),He.API.autoPrint=function(e){var t;return(e=e||{}).variant=e.variant||"non-conform",e.variant==="javascript"?this.addJS("print({});"):(this.internal.events.subscribe("postPutResources",function(){t=this.internal.newObject(),this.internal.out("<<"),this.internal.out("/S /Named"),this.internal.out("/Type /Action"),this.internal.out("/N /Print"),this.internal.out(">>"),this.internal.out("endobj")}),this.internal.events.subscribe("putCatalog",function(){this.internal.out("/OpenAction "+t+" 0 R")})),this},function(e){var t=function(){var a=void 0;Object.defineProperty(this,"pdf",{get:function(){return a},set:function(i){a=i}});var r=150;Object.defineProperty(this,"width",{get:function(){return r},set:function(i){r=isNaN(i)||Number.isInteger(i)===!1||i<0?150:i,this.getContext("2d").pageWrapXEnabled&&(this.getContext("2d").pageWrapX=r+1)}});var n=300;Object.defineProperty(this,"height",{get:function(){return n},set:function(i){n=isNaN(i)||Number.isInteger(i)===!1||i<0?300:i,this.getContext("2d").pageWrapYEnabled&&(this.getContext("2d").pageWrapY=n+1)}});var s=[];Object.defineProperty(this,"childNodes",{get:function(){return s},set:function(i){s=i}});var l={};Object.defineProperty(this,"style",{get:function(){return l},set:function(i){l=i}}),Object.defineProperty(this,"parentNode",{})};t.prototype.getContext=function(a,r){var n;if((a=a||"2d")!=="2d")return null;for(n in r)this.pdf.context2d.hasOwnProperty(n)&&(this.pdf.context2d[n]=r[n]);return this.pdf.context2d._canvas=this,this.pdf.context2d},t.prototype.toDataURL=function(){throw new Error("toDataURL is not implemented.")},e.events.push(["initialized",function(){this.canvas=new t,this.canvas.pdf=this}])}(He.API),function(e){var t={left:0,top:0,bottom:0,right:0},a=!1,r=function(){this.internal.__cell__===void 0&&(this.internal.__cell__={},this.internal.__cell__.padding=3,this.internal.__cell__.headerFunction=void 0,this.internal.__cell__.margins=Object.assign({},t),this.internal.__cell__.margins.width=this.getPageWidth(),n.call(this))},n=function(){this.internal.__cell__.lastCell=new s,this.internal.__cell__.pages=1},s=function(){var d=arguments[0];Object.defineProperty(this,"x",{enumerable:!0,get:function(){return d},set:function(b){d=b}});var c=arguments[1];Object.defineProperty(this,"y",{enumerable:!0,get:function(){return c},set:function(b){c=b}});var f=arguments[2];Object.defineProperty(this,"width",{enumerable:!0,get:function(){return f},set:function(b){f=b}});var h=arguments[3];Object.defineProperty(this,"height",{enumerable:!0,get:function(){return h},set:function(b){h=b}});var y=arguments[4];Object.defineProperty(this,"text",{enumerable:!0,get:function(){return y},set:function(b){y=b}});var p=arguments[5];Object.defineProperty(this,"lineNumber",{enumerable:!0,get:function(){return p},set:function(b){p=b}});var w=arguments[6];return Object.defineProperty(this,"align",{enumerable:!0,get:function(){return w},set:function(b){w=b}}),this};s.prototype.clone=function(){return new s(this.x,this.y,this.width,this.height,this.text,this.lineNumber,this.align)},s.prototype.toArray=function(){return[this.x,this.y,this.width,this.height,this.text,this.lineNumber,this.align]},e.setHeaderFunction=function(d){return r.call(this),this.internal.__cell__.headerFunction=typeof d=="function"?d:void 0,this},e.getTextDimensions=function(d,c){r.call(this);var f=(c=c||{}).fontSize||this.getFontSize(),h=c.font||this.getFont(),y=c.scaleFactor||this.internal.scaleFactor,p=0,w=0,b=0,_=this;if(!Array.isArray(d)&&typeof d!="string"){if(typeof d!="number")throw new Error("getTextDimensions expects text-parameter to be of type String or type Number or an Array of Strings.");d=String(d)}var S=c.maxWidth;S>0?typeof d=="string"?d=this.splitTextToSize(d,S):Object.prototype.toString.call(d)==="[object Array]"&&(d=d.reduce(function(L,k){return L.concat(_.splitTextToSize(k,S))},[])):d=Array.isArray(d)?d:[d];for(var A=0;A<d.length;A++)p<(b=this.getStringUnitWidth(d[A],{font:h})*f)&&(p=b);return p!==0&&(w=d.length),{w:p/=y,h:Math.max((w*f*this.getLineHeightFactor()-f*(this.getLineHeightFactor()-1))/y,0)}},e.cellAddPage=function(){r.call(this),this.addPage();var d=this.internal.__cell__.margins||t;return this.internal.__cell__.lastCell=new s(d.left,d.top,void 0,void 0),this.internal.__cell__.pages+=1,this};var l=e.cell=function(){var d;d=arguments[0]instanceof s?arguments[0]:new s(arguments[0],arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6]),r.call(this);var c=this.internal.__cell__.lastCell,f=this.internal.__cell__.padding,h=this.internal.__cell__.margins||t,y=this.internal.__cell__.tableHeaderRow,p=this.internal.__cell__.printHeaders;return c.lineNumber!==void 0&&(c.lineNumber===d.lineNumber?(d.x=(c.x||0)+(c.width||0),d.y=c.y||0):c.y+c.height+d.height+h.bottom>this.getPageHeight()?(this.cellAddPage(),d.y=h.top,p&&y&&(this.printHeaderRow(d.lineNumber,!0),d.y+=y[0].height)):d.y=c.y+c.height||d.y),d.text[0]!==void 0&&(this.rect(d.x,d.y,d.width,d.height,a===!0?"FD":void 0),d.align==="right"?this.text(d.text,d.x+d.width-f,d.y+f,{align:"right",baseline:"top"}):d.align==="center"?this.text(d.text,d.x+d.width/2,d.y+f,{align:"center",baseline:"top",maxWidth:d.width-f-f}):this.text(d.text,d.x+f,d.y+f,{align:"left",baseline:"top",maxWidth:d.width-f-f})),this.internal.__cell__.lastCell=d,this};e.table=function(d,c,f,h,y){if(r.call(this),!f)throw new Error("No data for PDF table.");var p,w,b,_,S=[],A=[],L=[],k={},I={},j=[],W=[],F=(y=y||{}).autoSize||!1,q=y.printHeaders!==!1,J=y.css&&y.css["font-size"]!==void 0?16*y.css["font-size"]:y.fontSize||12,P=y.margins||Object.assign({width:this.getPageWidth()},t),C=typeof y.padding=="number"?y.padding:3,M=y.headerBackgroundColor||"#c8c8c8",D=y.headerTextColor||"#000";if(n.call(this),this.internal.__cell__.printHeaders=q,this.internal.__cell__.margins=P,this.internal.__cell__.table_font_size=J,this.internal.__cell__.padding=C,this.internal.__cell__.headerBackgroundColor=M,this.internal.__cell__.headerTextColor=D,this.setFontSize(J),h==null)A=S=Object.keys(f[0]),L=S.map(function(){return"left"});else if(Array.isArray(h)&&jt(h[0])==="object")for(S=h.map(function(me){return me.name}),A=h.map(function(me){return me.prompt||me.name||""}),L=h.map(function(me){return me.align||"left"}),p=0;p<h.length;p+=1)I[h[p].name]=.7499990551181103*h[p].width;else Array.isArray(h)&&typeof h[0]=="string"&&(A=S=h,L=S.map(function(){return"left"}));if(F||Array.isArray(h)&&typeof h[0]=="string")for(p=0;p<S.length;p+=1){for(k[_=S[p]]=f.map(function(me){return me[_]}),this.setFont(void 0,"bold"),j.push(this.getTextDimensions(A[p],{fontSize:this.internal.__cell__.table_font_size,scaleFactor:this.internal.scaleFactor}).w),w=k[_],this.setFont(void 0,"normal"),b=0;b<w.length;b+=1)j.push(this.getTextDimensions(w[b],{fontSize:this.internal.__cell__.table_font_size,scaleFactor:this.internal.scaleFactor}).w);I[_]=Math.max.apply(null,j)+C+C,j=[]}if(q){var Q={};for(p=0;p<S.length;p+=1)Q[S[p]]={},Q[S[p]].text=A[p],Q[S[p]].align=L[p];var le=i.call(this,Q,I);W=S.map(function(me){return new s(d,c,I[me],le,Q[me].text,void 0,Q[me].align)}),this.setTableHeaderRow(W),this.printHeaderRow(1,!1)}var se=h.reduce(function(me,re){return me[re.name]=re.align,me},{});for(p=0;p<f.length;p+=1){"rowStart"in y&&y.rowStart instanceof Function&&y.rowStart({row:p,data:f[p]},this);var X=i.call(this,f[p],I);for(b=0;b<S.length;b+=1){var ce=f[p][S[b]];"cellStart"in y&&y.cellStart instanceof Function&&y.cellStart({row:p,col:b,data:ce},this),l.call(this,new s(d,c,I[S[b]],X,ce,p+2,se[S[b]]))}}return this.internal.__cell__.table_x=d,this.internal.__cell__.table_y=c,this};var i=function(d,c){var f=this.internal.__cell__.padding,h=this.internal.__cell__.table_font_size,y=this.internal.scaleFactor;return Object.keys(d).map(function(p){var w=d[p];return this.splitTextToSize(w.hasOwnProperty("text")?w.text:w,c[p]-f-f)},this).map(function(p){return this.getLineHeightFactor()*p.length*h/y+f+f},this).reduce(function(p,w){return Math.max(p,w)},0)};e.setTableHeaderRow=function(d){r.call(this),this.internal.__cell__.tableHeaderRow=d},e.printHeaderRow=function(d,c){if(r.call(this),!this.internal.__cell__.tableHeaderRow)throw new Error("Property tableHeaderRow does not exist.");var f;if(a=!0,typeof this.internal.__cell__.headerFunction=="function"){var h=this.internal.__cell__.headerFunction(this,this.internal.__cell__.pages);this.internal.__cell__.lastCell=new s(h[0],h[1],h[2],h[3],void 0,-1)}this.setFont(void 0,"bold");for(var y=[],p=0;p<this.internal.__cell__.tableHeaderRow.length;p+=1){f=this.internal.__cell__.tableHeaderRow[p].clone(),c&&(f.y=this.internal.__cell__.margins.top||0,y.push(f)),f.lineNumber=d;var w=this.getTextColor();this.setTextColor(this.internal.__cell__.headerTextColor),this.setFillColor(this.internal.__cell__.headerBackgroundColor),l.call(this,f),this.setTextColor(w)}y.length>0&&this.setTableHeaderRow(y),this.setFont(void 0,"normal"),a=!1}}(He.API);var Fm={italic:["italic","oblique","normal"],oblique:["oblique","italic","normal"],normal:["normal","oblique","italic"]},Om=["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded"],Od=Rm(Om),Bm=[100,200,300,400,500,600,700,800,900],cv=Rm(Bm);function md(e){var t=e.family.replace(/"|'/g,"").toLowerCase(),a=function(s){return Fm[s=s||"normal"]?s:"normal"}(e.style),r=function(s){return s?typeof s=="number"?s>=100&&s<=900&&s%100==0?s:400:/^\d00$/.test(s)?parseInt(s):s==="bold"?700:400:400}(e.weight),n=function(s){return typeof Od[s=s||"normal"]=="number"?s:"normal"}(e.stretch);return{family:t,style:a,weight:r,stretch:n,src:e.src||[],ref:e.ref||{name:t,style:[n,a,r].join(" ")}}}function Ep(e,t,a,r){var n;for(n=a;n>=0&&n<t.length;n+=r)if(e[t[n]])return e[t[n]];for(n=a;n>=0&&n<t.length;n-=r)if(e[t[n]])return e[t[n]]}var uv={"sans-serif":"helvetica",fixed:"courier",monospace:"courier",terminal:"courier",cursive:"times",fantasy:"times",serif:"times"},jp={caption:"times",icon:"times",menu:"times","message-box":"times","small-caption":"times","status-bar":"times"};function Cp(e){return[e.stretch,e.style,e.weight,e.family].join(" ")}function qp(e){return e.trimLeft()}function pv(e,t){for(var a=0;a<e.length;){if(e.charAt(a)===t)return[e.substring(0,a),e.substring(a+1)];a+=1}return null}function fv(e){var t=e.match(/^(-[a-z_]|[a-z_])[a-z0-9_-]*/i);return t===null?null:[t[0],e.substring(t[0].length)]}var qo,Mp,Ip,Es,Mo,Dp,Rp,Fp,hd=["times"];function Op(e,t,a,r,n){var s=4,l=Up;switch(n){case He.API.image_compression.FAST:s=1,l=Bp;break;case He.API.image_compression.MEDIUM:s=6,l=Hp;break;case He.API.image_compression.SLOW:s=9,l=Kp}e=function(d,c,f,h){for(var y,p=d.length/c,w=new Uint8Array(d.length+p),b=[mv,Bp,Up,Hp,Kp],_=0;_<p;_+=1){var S=_*c,A=d.subarray(S,S+c);if(h)w.set(h(A,f,y),S+_);else{for(var L=b.length,k=[],I=0;I<L;I+=1)k[I]=b[I](A,f,y);var j=gv(k.concat());w.set(k[j],S+_)}y=A}return w}(e,t,Math.ceil(a*r/8),l);var i=Cd(e,{level:s});return He.API.__addimage__.arrayBufferToBinaryString(i)}function mv(e){var t=Array.apply([],e);return t.unshift(0),t}function Bp(e,t){var a=e.length,r=[];r[0]=1;for(var n=0;n<a;n+=1){var s=e[n-t]||0;r[n+1]=e[n]-s+256&255}return r}function Up(e,t,a){var r=e.length,n=[];n[0]=2;for(var s=0;s<r;s+=1){var l=a&&a[s]||0;n[s+1]=e[s]-l+256&255}return n}function Hp(e,t,a){var r=e.length,n=[];n[0]=3;for(var s=0;s<r;s+=1){var l=e[s-t]||0,i=a&&a[s]||0;n[s+1]=e[s]+256-(l+i>>>1)&255}return n}function Kp(e,t,a){var r=e.length,n=[];n[0]=4;for(var s=0;s<r;s+=1){var l=hv(e[s-t]||0,a&&a[s]||0,a&&a[s-t]||0);n[s+1]=e[s]-l+256&255}return n}function hv(e,t,a){if(e===t&&t===a)return e;var r=Math.abs(t-a),n=Math.abs(e-a),s=Math.abs(e+t-a-a);return r<=n&&r<=s?e:n<=s?t:a}function gv(e){var t=e.map(function(a){return a.reduce(function(r,n){return r+Math.abs(n)},0)});return t.indexOf(Math.min.apply(null,t))}function gd(e,t,a){var r=t*a,n=Math.floor(r/8),s=16-(r-8*n+a),l=(1<<a)-1;return Um(e,n)>>s&l}function Gp(e,t,a,r){var n=a*r,s=Math.floor(n/8),l=16-(n-8*s+r),i=(1<<r)-1,d=(t&i)<<l;(function(c,f,h){if(f+1<c.byteLength)c.setUint16(f,h,!1);else{var y=h>>8&255;c.setUint8(f,y)}})(e,s,Um(e,s)&~(i<<l)&65535|d)}function Um(e,t){return t+1<e.byteLength?e.getUint16(t,!1):e.getUint8(t)<<8}function bv(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!=56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var a=e[t++]|e[t++]<<8,r=e[t++]|e[t++]<<8,n=e[t++],s=n>>7,l=1<<1+(7&n);e[t++],e[t++];var i=null,d=null;s&&(i=t,d=l,t+=3*l);var c=!0,f=[],h=0,y=null,p=0,w=null;for(this.width=a,this.height=r;c&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,w=e[t++]|e[t++]<<8,t++;else for(t+=12;;){if(!((P=e[t++])>=0))throw Error("Invalid block size");if(P===0)break;t+=P}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var b=e[t++];h=e[t++]|e[t++]<<8,y=e[t++],1&b||(y=null),p=b>>2&7,t++;break;case 254:for(;;){if(!((P=e[t++])>=0))throw Error("Invalid block size");if(P===0)break;t+=P}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var _=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,A=e[t++]|e[t++]<<8,L=e[t++]|e[t++]<<8,k=e[t++],I=k>>6&1,j=1<<1+(7&k),W=i,F=d,q=!1;k>>7&&(q=!0,W=t,F=j,t+=3*j);var J=t;for(t++;;){var P;if(!((P=e[t++])>=0))throw Error("Invalid block size");if(P===0)break;t+=P}f.push({x:_,y:S,width:A,height:L,has_local_palette:q,palette_offset:W,palette_size:F,data_offset:J,data_length:t-J,transparent_index:y,interlaced:!!I,delay:h,disposal:p});break;case 59:c=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return f.length},this.loopCount=function(){return w},this.frameInfo=function(C){if(C<0||C>=f.length)throw new Error("Frame index out of range.");return f[C]},this.decodeAndBlitFrameBGRA=function(C,M){var D=this.frameInfo(C),Q=D.width*D.height,le=new Uint8Array(Q);zp(e,D.data_offset,le,Q);var se=D.palette_offset,X=D.transparent_index;X===null&&(X=256);var ce=D.width,me=a-ce,re=ce,v=4*(D.y*a+D.x),O=4*((D.y+D.height)*a+D.x),V=v,Y=4*me;D.interlaced===!0&&(Y+=4*a*7);for(var U=8,Z=0,de=le.length;Z<de;++Z){var ie=le[Z];if(re===0&&(re=ce,(V+=Y)>=O&&(Y=4*me+4*a*(U-1),V=v+(ce+me)*(U<<1),U>>=1)),ie===X)V+=4;else{var he=e[se+3*ie],Se=e[se+3*ie+1],Pe=e[se+3*ie+2];M[V++]=Pe,M[V++]=Se,M[V++]=he,M[V++]=255}--re}},this.decodeAndBlitFrameRGBA=function(C,M){var D=this.frameInfo(C),Q=D.width*D.height,le=new Uint8Array(Q);zp(e,D.data_offset,le,Q);var se=D.palette_offset,X=D.transparent_index;X===null&&(X=256);var ce=D.width,me=a-ce,re=ce,v=4*(D.y*a+D.x),O=4*((D.y+D.height)*a+D.x),V=v,Y=4*me;D.interlaced===!0&&(Y+=4*a*7);for(var U=8,Z=0,de=le.length;Z<de;++Z){var ie=le[Z];if(re===0&&(re=ce,(V+=Y)>=O&&(Y=4*me+4*a*(U-1),V=v+(ce+me)*(U<<1),U>>=1)),ie===X)V+=4;else{var he=e[se+3*ie],Se=e[se+3*ie+1],Pe=e[se+3*ie+2];M[V++]=he,M[V++]=Se,M[V++]=Pe,M[V++]=255}--re}}}function zp(e,t,a,r){for(var n=e[t++],s=1<<n,l=s+1,i=l+1,d=n+1,c=(1<<d)-1,f=0,h=0,y=0,p=e[t++],w=new Int32Array(4096),b=null;;){for(;f<16&&p!==0;)h|=e[t++]<<f,f+=8,p===1?p=e[t++]:--p;if(f<d)break;var _=h&c;if(h>>=d,f-=d,_!==s){if(_===l)break;for(var S=_<i?_:b,A=0,L=S;L>s;)L=w[L]>>8,++A;var k=L;if(y+A+(S!==_?1:0)>r)return void Mt.log("Warning, gif stream longer than expected.");a[y++]=k;var I=y+=A;for(S!==_&&(a[y++]=k),L=S;A--;)L=w[L],a[--I]=255&L,L>>=8;b!==null&&i<4096&&(w[i++]=b<<8|k,i>=c+1&&d<12&&(++d,c=c<<1|1)),b=_}else i=l+1,c=(1<<(d=n+1))-1,b=null}return y!==r&&Mt.log("Warning, gif stream shorter than expected."),a}/**
 * @license
  Copyright (c) 2008, Adobe Systems Incorporated
  All rights reserved.

  Redistribution and use in source and binary forms, with or without 
  modification, are permitted provided that the following conditions are
  met:

  * Redistributions of source code must retain the above copyright notice, 
    this list of conditions and the following disclaimer.
  
  * Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the 
    documentation and/or other materials provided with the distribution.
  
  * Neither the name of Adobe Systems Incorporated nor the names of its 
    contributors may be used to endorse or promote products derived from 
    this software without specific prior written permission.

  THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS
  IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
  THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
  PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR 
  CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
  EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
  PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
  PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
  LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
  NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
  SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/function bd(e){var t,a,r,n,s,l=Math.floor,i=new Array(64),d=new Array(64),c=new Array(64),f=new Array(64),h=new Array(65535),y=new Array(65535),p=new Array(64),w=new Array(64),b=[],_=0,S=7,A=new Array(64),L=new Array(64),k=new Array(64),I=new Array(256),j=new Array(2048),W=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],F=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],q=[0,1,2,3,4,5,6,7,8,9,10,11],J=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],P=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],C=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],M=[0,1,2,3,4,5,6,7,8,9,10,11],D=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],Q=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function le(v,O){for(var V=0,Y=0,U=new Array,Z=1;Z<=16;Z++){for(var de=1;de<=v[Z];de++)U[O[Y]]=[],U[O[Y]][0]=V,U[O[Y]][1]=Z,Y++,V++;V*=2}return U}function se(v){for(var O=v[0],V=v[1]-1;V>=0;)O&1<<V&&(_|=1<<S),V--,--S<0&&(_==255?(X(255),X(0)):X(_),S=7,_=0)}function X(v){b.push(v)}function ce(v){X(v>>8&255),X(255&v)}function me(v,O,V,Y,U){for(var Z,de=U[0],ie=U[240],he=function(Le,Je){var je,We,Ge,_t,bt,rt,yt,xt,De,it,Ke=0;for(De=0;De<8;++De){je=Le[Ke],We=Le[Ke+1],Ge=Le[Ke+2],_t=Le[Ke+3],bt=Le[Ke+4],rt=Le[Ke+5],yt=Le[Ke+6];var Xt=je+(xt=Le[Ke+7]),kt=je-xt,ut=We+yt,pt=We-yt,Ut=Ge+rt,ze=Ge-rt,It=_t+bt,Ze=_t-bt,nt=Xt+It,Ht=Xt-It,ft=ut+Ut,Ye=ut-Ut;Le[Ke]=nt+ft,Le[Ke+4]=nt-ft;var At=.707106781*(Ye+Ht);Le[Ke+2]=Ht+At,Le[Ke+6]=Ht-At;var qn=.382683433*((nt=Ze+ze)-(Ye=pt+kt)),Aa=.5411961*nt+qn,Br=1.306562965*Ye+qn,_r=.707106781*(ft=ze+pt),Xe=kt+_r,Ur=kt-_r;Le[Ke+5]=Ur+Aa,Le[Ke+3]=Ur-Aa,Le[Ke+1]=Xe+Br,Le[Ke+7]=Xe-Br,Ke+=8}for(Ke=0,De=0;De<8;++De){je=Le[Ke],We=Le[Ke+8],Ge=Le[Ke+16],_t=Le[Ke+24],bt=Le[Ke+32],rt=Le[Ke+40],yt=Le[Ke+48];var Hr=je+(xt=Le[Ke+56]),Qa=je-xt,er=We+yt,zt=We-yt,ha=Ge+rt,ba=Ge-rt,Mn=_t+bt,pn=_t-bt,ur=Hr+Mn,Ar=Hr-Mn,pr=er+ha,fr=er-ha;Le[Ke]=ur+pr,Le[Ke+32]=ur-pr;var tr=.707106781*(fr+Ar);Le[Ke+16]=Ar+tr,Le[Ke+48]=Ar-tr;var In=.382683433*((ur=pn+ba)-(fr=zt+Qa)),Pr=.5411961*ur+In,Dn=1.306562965*fr+In,fs=.707106781*(pr=ba+zt),ms=Qa+fs,hs=Qa-fs;Le[Ke+40]=hs+Pr,Le[Ke+24]=hs-Pr,Le[Ke+8]=ms+Dn,Le[Ke+56]=ms-Dn,Ke++}for(De=0;De<64;++De)it=Le[De]*Je[De],p[De]=it>0?it+.5|0:it-.5|0;return p}(v,O),Se=0;Se<64;++Se)w[W[Se]]=he[Se];var Pe=w[0]-V;V=w[0],Pe==0?se(Y[0]):(se(Y[y[Z=32767+Pe]]),se(h[Z]));for(var Ne=63;Ne>0&&w[Ne]==0;)Ne--;if(Ne==0)return se(de),V;for(var Be,H=1;H<=Ne;){for(var $e=H;w[H]==0&&H<=Ne;)++H;var ct=H-$e;if(ct>=16){Be=ct>>4;for(var Ve=1;Ve<=Be;++Ve)se(ie);ct&=15}Z=32767+w[H],se(U[(ct<<4)+y[Z]]),se(h[Z]),H++}return Ne!=63&&se(de),V}function re(v){v=Math.min(Math.max(v,1),100),s!=v&&(function(O){for(var V=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],Y=0;Y<64;Y++){var U=l((V[Y]*O+50)/100);U=Math.min(Math.max(U,1),255),i[W[Y]]=U}for(var Z=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],de=0;de<64;de++){var ie=l((Z[de]*O+50)/100);ie=Math.min(Math.max(ie,1),255),d[W[de]]=ie}for(var he=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],Se=0,Pe=0;Pe<8;Pe++)for(var Ne=0;Ne<8;Ne++)c[Se]=1/(i[W[Se]]*he[Pe]*he[Ne]*8),f[Se]=1/(d[W[Se]]*he[Pe]*he[Ne]*8),Se++}(v<50?Math.floor(5e3/v):Math.floor(200-2*v)),s=v)}this.encode=function(v,O){O&&re(O),b=new Array,_=0,S=7,ce(65496),ce(65504),ce(16),X(74),X(70),X(73),X(70),X(0),X(1),X(1),X(0),ce(1),ce(1),X(0),X(0),function(){ce(65499),ce(132),X(0);for(var We=0;We<64;We++)X(i[We]);X(1);for(var Ge=0;Ge<64;Ge++)X(d[Ge])}(),function(We,Ge){ce(65472),ce(17),X(8),ce(Ge),ce(We),X(3),X(1),X(17),X(0),X(2),X(17),X(1),X(3),X(17),X(1)}(v.width,v.height),function(){ce(65476),ce(418),X(0);for(var We=0;We<16;We++)X(F[We+1]);for(var Ge=0;Ge<=11;Ge++)X(q[Ge]);X(16);for(var _t=0;_t<16;_t++)X(J[_t+1]);for(var bt=0;bt<=161;bt++)X(P[bt]);X(1);for(var rt=0;rt<16;rt++)X(C[rt+1]);for(var yt=0;yt<=11;yt++)X(M[yt]);X(17);for(var xt=0;xt<16;xt++)X(D[xt+1]);for(var De=0;De<=161;De++)X(Q[De])}(),ce(65498),ce(12),X(3),X(1),X(0),X(2),X(17),X(3),X(17),X(0),X(63),X(0);var V=0,Y=0,U=0;_=0,S=7,this.encode.displayName="_encode_";for(var Z,de,ie,he,Se,Pe,Ne,Be,H,$e=v.data,ct=v.width,Ve=v.height,Le=4*ct,Je=0;Je<Ve;){for(Z=0;Z<Le;){for(Se=Le*Je+Z,Ne=-1,Be=0,H=0;H<64;H++)Pe=Se+(Be=H>>3)*Le+(Ne=4*(7&H)),Je+Be>=Ve&&(Pe-=Le*(Je+1+Be-Ve)),Z+Ne>=Le&&(Pe-=Z+Ne-Le+4),de=$e[Pe++],ie=$e[Pe++],he=$e[Pe++],A[H]=(j[de]+j[ie+256|0]+j[he+512|0]>>16)-128,L[H]=(j[de+768|0]+j[ie+1024|0]+j[he+1280|0]>>16)-128,k[H]=(j[de+1280|0]+j[ie+1536|0]+j[he+1792|0]>>16)-128;V=me(A,c,V,t,r),Y=me(L,f,Y,a,n),U=me(k,f,U,a,n),Z+=32}Je+=8}if(S>=0){var je=[];je[1]=S+1,je[0]=(1<<S+1)-1,se(je)}return ce(65497),new Uint8Array(b)},e=e||50,function(){for(var v=String.fromCharCode,O=0;O<256;O++)I[O]=v(O)}(),t=le(F,q),a=le(C,M),r=le(J,P),n=le(D,Q),function(){for(var v=1,O=2,V=1;V<=15;V++){for(var Y=v;Y<O;Y++)y[32767+Y]=V,h[32767+Y]=[],h[32767+Y][1]=V,h[32767+Y][0]=Y;for(var U=-(O-1);U<=-v;U++)y[32767+U]=V,h[32767+U]=[],h[32767+U][1]=V,h[32767+U][0]=O-1+U;v<<=1,O<<=1}}(),function(){for(var v=0;v<256;v++)j[v]=19595*v,j[v+256|0]=38470*v,j[v+512|0]=7471*v+32768,j[v+768|0]=-11059*v,j[v+1024|0]=-21709*v,j[v+1280|0]=32768*v+8421375,j[v+1536|0]=-27439*v,j[v+1792|0]=-5329*v}(),re(e)}/**
 * @license
 * Copyright (c) 2017 Aras Abbasi
 *
 * Licensed under the MIT License.
 * http://opensource.org/licenses/mit-license
 */function yr(e,t){if(this.pos=0,this.buffer=e,this.datav=new DataView(e.buffer),this.is_with_alpha=!!t,this.bottom_up=!0,this.flag=String.fromCharCode(this.buffer[0])+String.fromCharCode(this.buffer[1]),this.pos+=2,["BM","BA","CI","CP","IC","PT"].indexOf(this.flag)===-1)throw new Error("Invalid BMP File");this.parseHeader(),this.parseBGR()}function Wp(e){function t(q){if(!q)throw Error("assert :P")}function a(q,J,P){for(var C=0;4>C;C++)if(q[J+C]!=P.charCodeAt(C))return!0;return!1}function r(q,J,P,C,M){for(var D=0;D<M;D++)q[J+D]=P[C+D]}function n(q,J,P,C){for(var M=0;M<C;M++)q[J+M]=P}function s(q){return new Int32Array(q)}function l(q,J){for(var P=[],C=0;C<q;C++)P.push(new J);return P}function i(q,J){var P=[];return function C(M,D,Q){for(var le=Q[D],se=0;se<le&&(M.push(Q.length>D+1?[]:new J),!(Q.length<D+1));se++)C(M[se],D+1,Q)}(P,0,q),P}var d=function(){var q=this;function J(o,u){for(var g=1<<u-1>>>0;o&g;)g>>>=1;return g?(o&g-1)+g:o}function P(o,u,g,x,$){t(!(x%g));do o[u+(x-=g)]=$;while(0<x)}function C(o,u,g,x,$){if(t(2328>=$),512>=$)var T=s(512);else if((T=s($))==null)return 0;return function(E,R,B,K,te,pe){var G,ae,oe=R,be=1<<B,ue=s(16),xe=s(16);for(t(te!=0),t(K!=null),t(E!=null),t(0<B),ae=0;ae<te;++ae){if(15<K[ae])return 0;++ue[K[ae]]}if(ue[0]==te)return 0;for(xe[1]=0,G=1;15>G;++G){if(ue[G]>1<<G)return 0;xe[G+1]=xe[G]+ue[G]}for(ae=0;ae<te;++ae)G=K[ae],0<K[ae]&&(pe[xe[G]++]=ae);if(xe[15]==1)return(K=new M).g=0,K.value=pe[0],P(E,oe,1,be,K),be;var ve,_e=-1,ke=be-1,Ue=0,Ee=1,lt=1,Me=1<<B;for(ae=0,G=1,te=2;G<=B;++G,te<<=1){if(Ee+=lt<<=1,0>(lt-=ue[G]))return 0;for(;0<ue[G];--ue[G])(K=new M).g=G,K.value=pe[ae++],P(E,oe+Ue,te,Me,K),Ue=J(Ue,G)}for(G=B+1,te=2;15>=G;++G,te<<=1){if(Ee+=lt<<=1,0>(lt-=ue[G]))return 0;for(;0<ue[G];--ue[G]){if(K=new M,(Ue&ke)!=_e){for(oe+=Me,ve=1<<(_e=G)-B;15>_e&&!(0>=(ve-=ue[_e]));)++_e,ve<<=1;be+=Me=1<<(ve=_e-B),E[R+(_e=Ue&ke)].g=ve+B,E[R+_e].value=oe-R-_e}K.g=G-B,K.value=pe[ae++],P(E,oe+(Ue>>B),te,Me,K),Ue=J(Ue,G)}}return Ee!=2*xe[15]-1?0:be}(o,u,g,x,$,T)}function M(){this.value=this.g=0}function D(){this.value=this.g=0}function Q(){this.G=l(5,M),this.H=s(5),this.jc=this.Qb=this.qb=this.nd=0,this.pd=l(Vn,D)}function le(o,u,g,x){t(o!=null),t(u!=null),t(2147483648>x),o.Ca=254,o.I=0,o.b=-8,o.Ka=0,o.oa=u,o.pa=g,o.Jd=u,o.Yc=g+x,o.Zc=4<=x?g+x-4+1:g,de(o)}function se(o,u){for(var g=0;0<u--;)g|=he(o,128)<<u;return g}function X(o,u){var g=se(o,u);return ie(o)?-g:g}function ce(o,u,g,x){var $,T=0;for(t(o!=null),t(u!=null),t(4294967288>x),o.Sb=x,o.Ra=0,o.u=0,o.h=0,4<x&&(x=4),$=0;$<x;++$)T+=u[g+$]<<8*$;o.Ra=T,o.bb=x,o.oa=u,o.pa=g}function me(o){for(;8<=o.u&&o.bb<o.Sb;)o.Ra>>>=8,o.Ra+=o.oa[o.pa+o.bb]<<gn-8>>>0,++o.bb,o.u-=8;Y(o)&&(o.h=1,o.u=0)}function re(o,u){if(t(0<=u),!o.h&&u<=Ha){var g=V(o)&Ua[u];return o.u+=u,me(o),g}return o.h=1,o.u=0}function v(){this.b=this.Ca=this.I=0,this.oa=[],this.pa=0,this.Jd=[],this.Yc=0,this.Zc=[],this.Ka=0}function O(){this.Ra=0,this.oa=[],this.h=this.u=this.bb=this.Sb=this.pa=0}function V(o){return o.Ra>>>(o.u&gn-1)>>>0}function Y(o){return t(o.bb<=o.Sb),o.h||o.bb==o.Sb&&o.u>gn}function U(o,u){o.u=u,o.h=Y(o)}function Z(o){o.u>=en&&(t(o.u>=en),me(o))}function de(o){t(o!=null&&o.oa!=null),o.pa<o.Zc?(o.I=(o.oa[o.pa++]|o.I<<8)>>>0,o.b+=8):(t(o!=null&&o.oa!=null),o.pa<o.Yc?(o.b+=8,o.I=o.oa[o.pa++]|o.I<<8):o.Ka?o.b=0:(o.I<<=8,o.b+=8,o.Ka=1))}function ie(o){return se(o,1)}function he(o,u){var g=o.Ca;0>o.b&&de(o);var x=o.b,$=g*u>>>8,T=(o.I>>>x>$)+0;for(T?(g-=$,o.I-=$+1<<x>>>0):g=$+1,x=g,$=0;256<=x;)$+=8,x>>=8;return x=7^$+bn[x],o.b-=x,o.Ca=(g<<x)-1,T}function Se(o,u,g){o[u+0]=g>>24&255,o[u+1]=g>>16&255,o[u+2]=g>>8&255,o[u+3]=255&g}function Pe(o,u){return o[u+0]|o[u+1]<<8}function Ne(o,u){return Pe(o,u)|o[u+2]<<16}function Be(o,u){return Pe(o,u)|Pe(o,u+2)<<16}function H(o,u){var g=1<<u;return t(o!=null),t(0<u),o.X=s(g),o.X==null?0:(o.Mb=32-u,o.Xa=u,1)}function $e(o,u){t(o!=null),t(u!=null),t(o.Xa==u.Xa),r(u.X,0,o.X,0,1<<u.Xa)}function ct(){this.X=[],this.Xa=this.Mb=0}function Ve(o,u,g,x){t(g!=null),t(x!=null);var $=g[0],T=x[0];return $==0&&($=(o*T+u/2)/u),T==0&&(T=(u*$+o/2)/o),0>=$||0>=T?0:(g[0]=$,x[0]=T,1)}function Le(o,u){return o+(1<<u)-1>>>u}function Je(o,u){return((4278255360&o)+(4278255360&u)>>>0&4278255360)+((16711935&o)+(16711935&u)>>>0&16711935)>>>0}function je(o,u){q[u]=function(g,x,$,T,E,R,B){var K;for(K=0;K<E;++K){var te=q[o](R[B+K-1],$,T+K);R[B+K]=Je(g[x+K],te)}}}function We(){this.ud=this.hd=this.jd=0}function Ge(o,u){return((4278124286&(o^u))>>>1)+(o&u)>>>0}function _t(o){return 0<=o&&256>o?o:0>o?0:255<o?255:void 0}function bt(o,u){return _t(o+(o-u+.5>>1))}function rt(o,u,g){return Math.abs(u-g)-Math.abs(o-g)}function yt(o,u,g,x,$,T,E){for(x=T[E-1],g=0;g<$;++g)T[E+g]=x=Je(o[u+g],x)}function xt(o,u,g,x,$){var T;for(T=0;T<g;++T){var E=o[u+T],R=E>>8&255,B=16711935&(B=(B=16711935&E)+((R<<16)+R));x[$+T]=(4278255360&E)+B>>>0}}function De(o,u){u.jd=255&o,u.hd=o>>8&255,u.ud=o>>16&255}function it(o,u,g,x,$,T){var E;for(E=0;E<x;++E){var R=u[g+E],B=R>>>8,K=R,te=255&(te=(te=R>>>16)+((o.jd<<24>>24)*(B<<24>>24)>>>5));K=255&(K=(K+=(o.hd<<24>>24)*(B<<24>>24)>>>5)+((o.ud<<24>>24)*(te<<24>>24)>>>5)),$[T+E]=(4278255360&R)+(te<<16)+K}}function Ke(o,u,g,x,$){q[u]=function(T,E,R,B,K,te,pe,G,ae){for(B=pe;B<G;++B)for(pe=0;pe<ae;++pe)K[te++]=$(R[x(T[E++])])},q[o]=function(T,E,R,B,K,te,pe){var G=8>>T.b,ae=T.Ea,oe=T.K[0],be=T.w;if(8>G)for(T=(1<<T.b)-1,be=(1<<G)-1;E<R;++E){var ue,xe=0;for(ue=0;ue<ae;++ue)ue&T||(xe=x(B[K++])),te[pe++]=$(oe[xe&be]),xe>>=G}else q["VP8LMapColor"+g](B,K,oe,be,te,pe,E,R,ae)}}function Xt(o,u,g,x,$){for(g=u+g;u<g;){var T=o[u++];x[$++]=T>>16&255,x[$++]=T>>8&255,x[$++]=255&T}}function kt(o,u,g,x,$){for(g=u+g;u<g;){var T=o[u++];x[$++]=T>>16&255,x[$++]=T>>8&255,x[$++]=255&T,x[$++]=T>>24&255}}function ut(o,u,g,x,$){for(g=u+g;u<g;){var T=(E=o[u++])>>16&240|E>>12&15,E=240&E|E>>28&15;x[$++]=T,x[$++]=E}}function pt(o,u,g,x,$){for(g=u+g;u<g;){var T=(E=o[u++])>>16&248|E>>13&7,E=E>>5&224|E>>3&31;x[$++]=T,x[$++]=E}}function Ut(o,u,g,x,$){for(g=u+g;u<g;){var T=o[u++];x[$++]=255&T,x[$++]=T>>8&255,x[$++]=T>>16&255}}function ze(o,u,g,x,$,T){if(T==0)for(g=u+g;u<g;)Se(x,((T=o[u++])[0]>>24|T[1]>>8&65280|T[2]<<8&16711680|T[3]<<24)>>>0),$+=32;else r(x,$,o,u,g)}function It(o,u){q[u][0]=q[o+"0"],q[u][1]=q[o+"1"],q[u][2]=q[o+"2"],q[u][3]=q[o+"3"],q[u][4]=q[o+"4"],q[u][5]=q[o+"5"],q[u][6]=q[o+"6"],q[u][7]=q[o+"7"],q[u][8]=q[o+"8"],q[u][9]=q[o+"9"],q[u][10]=q[o+"10"],q[u][11]=q[o+"11"],q[u][12]=q[o+"12"],q[u][13]=q[o+"13"],q[u][14]=q[o+"0"],q[u][15]=q[o+"0"]}function Ze(o){return o==_l||o==Al||o==co||o==Pl}function nt(){this.eb=[],this.size=this.A=this.fb=0}function Ht(){this.y=[],this.f=[],this.ea=[],this.F=[],this.Tc=this.Ed=this.Cd=this.Fd=this.lb=this.Db=this.Ab=this.fa=this.J=this.W=this.N=this.O=0}function ft(){this.Rd=this.height=this.width=this.S=0,this.f={},this.f.RGBA=new nt,this.f.kb=new Ht,this.sd=null}function Ye(){this.width=[0],this.height=[0],this.Pd=[0],this.Qd=[0],this.format=[0]}function At(){this.Id=this.fd=this.Md=this.hb=this.ib=this.da=this.bd=this.cd=this.j=this.v=this.Da=this.Sd=this.ob=0}function qn(o){return alert("todo:WebPSamplerProcessPlane"),o.T}function Aa(o,u){var g=o.T,x=u.ba.f.RGBA,$=x.eb,T=x.fb+o.ka*x.A,E=or[u.ba.S],R=o.y,B=o.O,K=o.f,te=o.N,pe=o.ea,G=o.W,ae=u.cc,oe=u.dc,be=u.Mc,ue=u.Nc,xe=o.ka,ve=o.ka+o.T,_e=o.U,ke=_e+1>>1;for(xe==0?E(R,B,null,null,K,te,pe,G,K,te,pe,G,$,T,null,null,_e):(E(u.ec,u.fc,R,B,ae,oe,be,ue,K,te,pe,G,$,T-x.A,$,T,_e),++g);xe+2<ve;xe+=2)ae=K,oe=te,be=pe,ue=G,te+=o.Rc,G+=o.Rc,T+=2*x.A,E(R,(B+=2*o.fa)-o.fa,R,B,ae,oe,be,ue,K,te,pe,G,$,T-x.A,$,T,_e);return B+=o.fa,o.j+ve<o.o?(r(u.ec,u.fc,R,B,_e),r(u.cc,u.dc,K,te,ke),r(u.Mc,u.Nc,pe,G,ke),g--):1&ve||E(R,B,null,null,K,te,pe,G,K,te,pe,G,$,T+x.A,null,null,_e),g}function Br(o,u,g){var x=o.F,$=[o.J];if(x!=null){var T=o.U,E=u.ba.S,R=E==lo||E==co;u=u.ba.f.RGBA;var B=[0],K=o.ka;B[0]=o.T,o.Kb&&(K==0?--B[0]:(--K,$[0]-=o.width),o.j+o.ka+o.T==o.o&&(B[0]=o.o-o.j-K));var te=u.eb;K=u.fb+K*u.A,o=xc(x,$[0],o.width,T,B,te,K+(R?0:3),u.A),t(g==B),o&&Ze(E)&&pi(te,K,R,T,B,u.A)}return 0}function _r(o){var u=o.ma,g=u.ba.S,x=11>g,$=g==io||g==oo||g==lo||g==Ll||g==12||Ze(g);if(u.memory=null,u.Ib=null,u.Jb=null,u.Nd=null,!ni(u.Oa,o,$?11:12))return 0;if($&&Ze(g)&&ti(),o.da)alert("todo:use_scaling");else{if(x){if(u.Ib=qn,o.Kb){if(g=o.U+1>>1,u.memory=s(o.U+2*g),u.memory==null)return 0;u.ec=u.memory,u.fc=0,u.cc=u.ec,u.dc=u.fc+o.U,u.Mc=u.cc,u.Nc=u.dc+g,u.Ib=Aa,ti()}}else alert("todo:EmitYUV");$&&(u.Jb=Br,x&&hr())}if(x&&!qc){for(o=0;256>o;++o)fh[o]=89858*(o-128)+po>>uo,gh[o]=-22014*(o-128)+po,hh[o]=-45773*(o-128),mh[o]=113618*(o-128)+po>>uo;for(o=mi;o<Tl;++o)u=76283*(o-16)+po>>uo,bh[o-mi]=Nr(u,255),xh[o-mi]=Nr(u+8>>4,15);qc=1}return 1}function Xe(o){var u=o.ma,g=o.U,x=o.T;return t(!(1&o.ka)),0>=g||0>=x?0:(g=u.Ib(o,u),u.Jb!=null&&u.Jb(o,u,g),u.Dc+=g,1)}function Ur(o){o.ma.memory=null}function Hr(o,u,g,x){return re(o,8)!=47?0:(u[0]=re(o,14)+1,g[0]=re(o,14)+1,x[0]=re(o,1),re(o,3)!=0?0:!o.h)}function Qa(o,u){if(4>o)return o+1;var g=o-2>>1;return(2+(1&o)<<g)+re(u,g)+1}function er(o,u){return 120<u?u-120:1<=(g=((g=Qm[u-1])>>4)*o+(8-(15&g)))?g:1;var g}function zt(o,u,g){var x=V(g),$=o[u+=255&x].g-8;return 0<$&&(U(g,g.u+8),x=V(g),u+=o[u].value,u+=x&(1<<$)-1),U(g,g.u+o[u].g),o[u].value}function ha(o,u,g){return g.g+=o.g,g.value+=o.value<<u>>>0,t(8>=g.g),o.g}function ba(o,u,g){var x=o.xc;return t((u=x==0?0:o.vc[o.md*(g>>x)+(u>>x)])<o.Wb),o.Ya[u]}function Mn(o,u,g,x){var $=o.ab,T=o.c*u,E=o.C;u=E+u;var R=g,B=x;for(x=o.Ta,g=o.Ua;0<$--;){var K=o.gc[$],te=E,pe=u,G=R,ae=B,oe=(B=x,R=g,K.Ea);switch(t(te<pe),t(pe<=K.nc),K.hc){case 2:Zt(G,ae,(pe-te)*oe,B,R);break;case 0:var be=te,ue=pe,xe=B,ve=R,_e=(Me=K).Ea;be==0&&(ii(G,ae,null,null,1,xe,ve),yt(G,ae+1,0,0,_e-1,xe,ve+1),ae+=_e,ve+=_e,++be);for(var ke=1<<Me.b,Ue=ke-1,Ee=Le(_e,Me.b),lt=Me.K,Me=Me.w+(be>>Me.b)*Ee;be<ue;){var vt=lt,pa=Me,dt=1;for(Ss(G,ae,xe,ve-_e,1,xe,ve);dt<_e;){var Ie=(dt&~Ue)+ke;Ie>_e&&(Ie=_e),(0,li[vt[pa++]>>8&15])(G,ae+ +dt,xe,ve+dt-_e,Ie-dt,xe,ve+dt),dt=Ie}ae+=_e,ve+=_e,++be&Ue||(Me+=Ee)}pe!=K.nc&&r(B,R-oe,B,R+(pe-te-1)*oe,oe);break;case 1:for(oe=G,ue=ae,_e=(G=K.Ea)-(ve=G&~(xe=(ae=1<<K.b)-1)),be=Le(G,K.b),ke=K.K,K=K.w+(te>>K.b)*be;te<pe;){for(Ue=ke,Ee=K,lt=new We,Me=ue+ve,vt=ue+G;ue<Me;)De(Ue[Ee++],lt),di(lt,oe,ue,ae,B,R),ue+=ae,R+=ae;ue<vt&&(De(Ue[Ee++],lt),di(lt,oe,ue,_e,B,R),ue+=_e,R+=_e),++te&xe||(K+=be)}break;case 3:if(G==B&&ae==R&&0<K.b){for(ue=B,G=oe=R+(pe-te)*oe-(ve=(pe-te)*Le(K.Ea,K.b)),ae=B,xe=R,be=[],ve=(_e=ve)-1;0<=ve;--ve)be[ve]=ae[xe+ve];for(ve=_e-1;0<=ve;--ve)ue[G+ve]=be[ve];ao(K,te,pe,B,oe,B,R)}else ao(K,te,pe,G,ae,B,R)}R=x,B=g}B!=g&&r(x,g,R,B,T)}function pn(o,u){var g=o.V,x=o.Ba+o.c*o.C,$=u-o.C;if(t(u<=o.l.o),t(16>=$),0<$){var T=o.l,E=o.Ta,R=o.Ua,B=T.width;if(Mn(o,$,g,x),$=R=[R],t((g=o.C)<(x=u)),t(T.v<T.va),x>T.o&&(x=T.o),g<T.j){var K=T.j-g;g=T.j,$[0]+=K*B}if(g>=x?g=0:($[0]+=4*T.v,T.ka=g-T.j,T.U=T.va-T.v,T.T=x-g,g=1),g){if(R=R[0],11>(g=o.ca).S){var te=g.f.RGBA,pe=(x=g.S,$=T.U,T=T.T,K=te.eb,te.A),G=T;for(te=te.fb+o.Ma*te.A;0<G--;){var ae=E,oe=R,be=$,ue=K,xe=te;switch(x){case so:ci(ae,oe,be,ue,xe);break;case io:xn(ae,oe,be,ue,xe);break;case _l:xn(ae,oe,be,ue,xe),pi(ue,xe,0,be,1,0);break;case _c:Jn(ae,oe,be,ue,xe);break;case oo:ze(ae,oe,be,ue,xe,1);break;case Al:ze(ae,oe,be,ue,xe,1),pi(ue,xe,0,be,1,0);break;case lo:ze(ae,oe,be,ue,xe,0);break;case co:ze(ae,oe,be,ue,xe,0),pi(ue,xe,1,be,1,0);break;case Ll:yn(ae,oe,be,ue,xe);break;case Pl:yn(ae,oe,be,ue,xe),bc(ue,xe,be,1,0);break;case Ac:vn(ae,oe,be,ue,xe);break;default:t(0)}R+=B,te+=pe}o.Ma+=T}else alert("todo:EmitRescaledRowsYUVA");t(o.Ma<=g.height)}}o.C=u,t(o.C<=o.i)}function ur(o){var u;if(0<o.ua)return 0;for(u=0;u<o.Wb;++u){var g=o.Ya[u].G,x=o.Ya[u].H;if(0<g[1][x[1]+0].g||0<g[2][x[2]+0].g||0<g[3][x[3]+0].g)return 0}return 1}function Ar(o,u,g,x,$,T){if(o.Z!=0){var E=o.qd,R=o.rd;for(t(Sn[o.Z]!=null);u<g;++u)Sn[o.Z](E,R,x,$,x,$,T),E=x,R=$,$+=T;o.qd=E,o.rd=R}}function pr(o,u){var g=o.l.ma,x=g.Z==0||g.Z==1?o.l.j:o.C;if(x=o.C<x?x:o.C,t(u<=o.l.o),u>x){var $=o.l.width,T=g.ca,E=g.tb+$*x,R=o.V,B=o.Ba+o.c*x,K=o.gc;t(o.ab==1),t(K[0].hc==3),jr(K[0],x,u,R,B,T,E),Ar(g,x,u,T,E,$)}o.C=o.Ma=u}function fr(o,u,g,x,$,T,E){var R=o.$/x,B=o.$%x,K=o.m,te=o.s,pe=g+o.$,G=pe;$=g+x*$;var ae=g+x*T,oe=280+te.ua,be=o.Pb?R:16777216,ue=0<te.ua?te.Wa:null,xe=te.wc,ve=pe<ae?ba(te,B,R):null;t(o.C<T),t(ae<=$);var _e=!1;e:for(;;){for(;_e||pe<ae;){var ke=0;if(R>=be){var Ue=pe-g;t((be=o).Pb),be.wd=be.m,be.xd=Ue,0<be.s.ua&&$e(be.s.Wa,be.s.vb),be=R+th}if(B&xe||(ve=ba(te,B,R)),t(ve!=null),ve.Qb&&(u[pe]=ve.qb,_e=!0),!_e)if(Z(K),ve.jc){ke=K,Ue=u;var Ee=pe,lt=ve.pd[V(ke)&Vn-1];t(ve.jc),256>lt.g?(U(ke,ke.u+lt.g),Ue[Ee]=lt.value,ke=0):(U(ke,ke.u+lt.g-256),t(256<=lt.value),ke=lt.value),ke==0&&(_e=!0)}else ke=zt(ve.G[0],ve.H[0],K);if(K.h)break;if(_e||256>ke){if(!_e)if(ve.nd)u[pe]=(ve.qb|ke<<8)>>>0;else{if(Z(K),_e=zt(ve.G[1],ve.H[1],K),Z(K),Ue=zt(ve.G[2],ve.H[2],K),Ee=zt(ve.G[3],ve.H[3],K),K.h)break;u[pe]=(Ee<<24|_e<<16|ke<<8|Ue)>>>0}if(_e=!1,++pe,++B>=x&&(B=0,++R,E!=null&&R<=T&&!(R%16)&&E(o,R),ue!=null))for(;G<pe;)ke=u[G++],ue.X[(506832829*ke&4294967295)>>>ue.Mb]=ke}else if(280>ke){if(ke=Qa(ke-256,K),Ue=zt(ve.G[4],ve.H[4],K),Z(K),Ue=er(x,Ue=Qa(Ue,K)),K.h)break;if(pe-g<Ue||$-pe<ke)break e;for(Ee=0;Ee<ke;++Ee)u[pe+Ee]=u[pe+Ee-Ue];for(pe+=ke,B+=ke;B>=x;)B-=x,++R,E!=null&&R<=T&&!(R%16)&&E(o,R);if(t(pe<=$),B&xe&&(ve=ba(te,B,R)),ue!=null)for(;G<pe;)ke=u[G++],ue.X[(506832829*ke&4294967295)>>>ue.Mb]=ke}else{if(!(ke<oe))break e;for(_e=ke-280,t(ue!=null);G<pe;)ke=u[G++],ue.X[(506832829*ke&4294967295)>>>ue.Mb]=ke;ke=pe,t(!(_e>>>(Ue=ue).Xa)),u[ke]=Ue.X[_e],_e=!0}_e||t(K.h==Y(K))}if(o.Pb&&K.h&&pe<$)t(o.m.h),o.a=5,o.m=o.wd,o.$=o.xd,0<o.s.ua&&$e(o.s.vb,o.s.Wa);else{if(K.h)break e;E!=null&&E(o,R>T?T:R),o.a=0,o.$=pe-g}return 1}return o.a=3,0}function tr(o){t(o!=null),o.vc=null,o.yc=null,o.Ya=null;var u=o.Wa;u!=null&&(u.X=null),o.vb=null,t(o!=null)}function In(){var o=new et;return o==null?null:(o.a=0,o.xb=$c,It("Predictor","VP8LPredictors"),It("Predictor","VP8LPredictors_C"),It("PredictorAdd","VP8LPredictorsAdd"),It("PredictorAdd","VP8LPredictorsAdd_C"),Zt=xt,di=it,ci=Xt,xn=kt,yn=ut,vn=pt,Jn=Ut,q.VP8LMapColor32b=Er,q.VP8LMapColor8b=oi,o)}function Pr(o,u,g,x,$){var T=1,E=[o],R=[u],B=x.m,K=x.s,te=null,pe=0;e:for(;;){if(g)for(;T&&re(B,1);){var G=E,ae=R,oe=x,be=1,ue=oe.m,xe=oe.gc[oe.ab],ve=re(ue,2);if(oe.Oc&1<<ve)T=0;else{switch(oe.Oc|=1<<ve,xe.hc=ve,xe.Ea=G[0],xe.nc=ae[0],xe.K=[null],++oe.ab,t(4>=oe.ab),ve){case 0:case 1:xe.b=re(ue,3)+2,be=Pr(Le(xe.Ea,xe.b),Le(xe.nc,xe.b),0,oe,xe.K),xe.K=xe.K[0];break;case 3:var _e,ke=re(ue,8)+1,Ue=16<ke?0:4<ke?1:2<ke?2:3;if(G[0]=Le(xe.Ea,Ue),xe.b=Ue,_e=be=Pr(ke,1,0,oe,xe.K)){var Ee,lt=ke,Me=xe,vt=1<<(8>>Me.b),pa=s(vt);if(pa==null)_e=0;else{var dt=Me.K[0],Ie=Me.w;for(pa[0]=Me.K[0][0],Ee=1;Ee<1*lt;++Ee)pa[Ee]=Je(dt[Ie+Ee],pa[Ee-1]);for(;Ee<4*vt;++Ee)pa[Ee]=0;Me.K[0]=null,Me.K[0]=pa,_e=1}}be=_e;break;case 2:break;default:t(0)}T=be}}if(E=E[0],R=R[0],T&&re(B,1)&&!(T=1<=(pe=re(B,4))&&11>=pe)){x.a=3;break e}var Ae;if(Ae=T)t:{var ea,st,wt,Ft=x,va=E,Ca=R,Wt=pe,Pa=g,qa=Ft.m,fa=Ft.s,Lt=[null],Nt=1,Vt=0,$t=eh[Wt];a:for(;;){if(Pa&&re(qa,1)){var wa=re(qa,3)+2,br=Le(va,wa),ta=Le(Ca,wa),Ia=br*ta;if(!Pr(br,ta,0,Ft,Lt))break a;for(Lt=Lt[0],fa.xc=wa,ea=0;ea<Ia;++ea){var qt=Lt[ea]>>8&65535;Lt[ea]=qt,qt>=Nt&&(Nt=qt+1)}}if(qa.h)break a;for(st=0;5>st;++st){var ma=Pc[st];!st&&0<Wt&&(ma+=1<<Wt),Vt<ma&&(Vt=ma)}var Ga=l(Nt*$t,M),Ma=Nt,za=l(Ma,Q);if(za==null)var Wa=null;else t(65536>=Ma),Wa=za;var Da=s(Vt);if(Wa==null||Da==null||Ga==null){Ft.a=1;break a}var Va=Ga;for(ea=wt=0;ea<Nt;++ea){var Rt=Wa[ea],Ja=Rt.G,xr=Rt.H,Xn=0,rn=1,ka=0;for(st=0;5>st;++st){ma=Pc[st],Ja[st]=Va,xr[st]=wt,!st&&0<Wt&&(ma+=1<<Wt);n:{var mo,El=ma,ho=Ft,hi=Da,wh=Va,kh=wt,jl=0,Ln=ho.m,Sh=re(Ln,1);if(n(hi,0,0,El),Sh){var Lh=re(Ln,1)+1,_h=re(Ln,1),Dc=re(Ln,_h==0?1:8);hi[Dc]=1,Lh==2&&(hi[Dc=re(Ln,8)]=1);var go=1}else{var Rc=s(19),Fc=re(Ln,4)+4;if(19<Fc){ho.a=3;var bo=0;break n}for(mo=0;mo<Fc;++mo)Rc[Zm[mo]]=re(Ln,3);var Cl=void 0,gi=void 0,Oc=ho,Ah=Rc,xo=El,Bc=hi,ql=0,_n=Oc.m,Uc=8,Hc=l(128,M);r:for(;C(Hc,0,7,Ah,19);){if(re(_n,1)){var Ph=2+2*re(_n,3);if((Cl=2+re(_n,Ph))>xo)break r}else Cl=xo;for(gi=0;gi<xo&&Cl--;){Z(_n);var Kc=Hc[0+(127&V(_n))];U(_n,_n.u+Kc.g);var _s=Kc.value;if(16>_s)Bc[gi++]=_s,_s!=0&&(Uc=_s);else{var Nh=_s==16,Gc=_s-16,$h=Ym[Gc],zc=re(_n,Jm[Gc])+$h;if(gi+zc>xo)break r;for(var Th=Nh?Uc:0;0<zc--;)Bc[gi++]=Th}}ql=1;break r}ql||(Oc.a=3),go=ql}(go=go&&!Ln.h)&&(jl=C(wh,kh,8,hi,El)),go&&jl!=0?bo=jl:(ho.a=3,bo=0)}if(bo==0)break a;if(rn&&Xm[st]==1&&(rn=Va[wt].g==0),Xn+=Va[wt].g,wt+=bo,3>=st){var bi,Ml=Da[0];for(bi=1;bi<ma;++bi)Da[bi]>Ml&&(Ml=Da[bi]);ka+=Ml}}if(Rt.nd=rn,Rt.Qb=0,rn&&(Rt.qb=(Ja[3][xr[3]+0].value<<24|Ja[1][xr[1]+0].value<<16|Ja[2][xr[2]+0].value)>>>0,Xn==0&&256>Ja[0][xr[0]+0].value&&(Rt.Qb=1,Rt.qb+=Ja[0][xr[0]+0].value<<8)),Rt.jc=!Rt.Qb&&6>ka,Rt.jc){var yo,nn=Rt;for(yo=0;yo<Vn;++yo){var An=yo,Pn=nn.pd[An],vo=nn.G[0][nn.H[0]+An];256<=vo.value?(Pn.g=vo.g+256,Pn.value=vo.value):(Pn.g=0,Pn.value=0,An>>=ha(vo,8,Pn),An>>=ha(nn.G[1][nn.H[1]+An],16,Pn),An>>=ha(nn.G[2][nn.H[2]+An],0,Pn),ha(nn.G[3][nn.H[3]+An],24,Pn))}}}fa.vc=Lt,fa.Wb=Nt,fa.Ya=Wa,fa.yc=Ga,Ae=1;break t}Ae=0}if(!(T=Ae)){x.a=3;break e}if(0<pe){if(K.ua=1<<pe,!H(K.Wa,pe)){x.a=1,T=0;break e}}else K.ua=0;var Il=x,Wc=E,Eh=R,Dl=Il.s,Rl=Dl.xc;if(Il.c=Wc,Il.i=Eh,Dl.md=Le(Wc,Rl),Dl.wc=Rl==0?-1:(1<<Rl)-1,g){x.xb=lh;break e}if((te=s(E*R))==null){x.a=1,T=0;break e}T=(T=fr(x,te,0,E,R,R,null))&&!B.h;break e}return T?($!=null?$[0]=te:(t(te==null),t(g)),x.$=0,g||tr(K)):tr(K),T}function Dn(o,u){var g=o.c*o.i,x=g+u+16*u;return t(o.c<=u),o.V=s(x),o.V==null?(o.Ta=null,o.Ua=0,o.a=1,0):(o.Ta=o.V,o.Ua=o.Ba+g+u,1)}function fs(o,u){var g=o.C,x=u-g,$=o.V,T=o.Ba+o.c*g;for(t(u<=o.l.o);0<x;){var E=16<x?16:x,R=o.l.ma,B=o.l.width,K=B*E,te=R.ca,pe=R.tb+B*g,G=o.Ta,ae=o.Ua;Mn(o,E,$,T),yc(G,ae,te,pe,K),Ar(R,g,g+E,te,pe,B),x-=E,$+=E*o.c,g+=E}t(g==u),o.C=o.Ma=u}function ms(){this.ub=this.yd=this.td=this.Rb=0}function hs(){this.Kd=this.Ld=this.Ud=this.Td=this.i=this.c=0}function ol(){this.Fb=this.Bb=this.Cb=0,this.Zb=s(4),this.Lb=s(4)}function Ks(){this.Yb=function(){var o=[];return function u(g,x,$){for(var T=$[x],E=0;E<T&&(g.push($.length>x+1?[]:0),!($.length<x+1));E++)u(g[E],x+1,$)}(o,0,[3,11]),o}()}function Ri(){this.jb=s(3),this.Wc=i([4,8],Ks),this.Xc=i([4,17],Ks)}function Fi(){this.Pc=this.wb=this.Tb=this.zd=0,this.vd=new s(4),this.od=new s(4)}function ar(){this.ld=this.La=this.dd=this.tc=0}function Gs(){this.Na=this.la=0}function Oi(){this.Sc=[0,0],this.Eb=[0,0],this.Qc=[0,0],this.ia=this.lc=0}function zs(){this.ad=s(384),this.Za=0,this.Ob=s(16),this.$b=this.Ad=this.ia=this.Gc=this.Hc=this.Dd=0}function Bi(){this.uc=this.M=this.Nb=0,this.wa=Array(new ar),this.Y=0,this.ya=Array(new zs),this.aa=0,this.l=new gs}function Ui(){this.y=s(16),this.f=s(8),this.ea=s(8)}function Hi(){this.cb=this.a=0,this.sc="",this.m=new v,this.Od=new ms,this.Kc=new hs,this.ed=new Fi,this.Qa=new ol,this.Ic=this.$c=this.Aa=0,this.D=new Bi,this.Xb=this.Va=this.Hb=this.zb=this.yb=this.Ub=this.za=0,this.Jc=l(8,v),this.ia=0,this.pb=l(4,Oi),this.Pa=new Ri,this.Bd=this.kc=0,this.Ac=[],this.Bc=0,this.zc=[0,0,0,0],this.Gd=Array(new Ui),this.Hd=0,this.rb=Array(new Gs),this.sb=0,this.wa=Array(new ar),this.Y=0,this.oc=[],this.pc=0,this.sa=[],this.ta=0,this.qa=[],this.ra=0,this.Ha=[],this.B=this.R=this.Ia=0,this.Ec=[],this.M=this.ja=this.Vb=this.Fc=0,this.ya=Array(new zs),this.L=this.aa=0,this.gd=i([4,2],ar),this.ga=null,this.Fa=[],this.Cc=this.qc=this.P=0,this.Gb=[],this.Uc=0,this.mb=[],this.nb=0,this.rc=[],this.Ga=this.Vc=0}function Nr(o,u){return 0>o?0:o>u?u:o}function gs(){this.T=this.U=this.ka=this.height=this.width=0,this.y=[],this.f=[],this.ea=[],this.Rc=this.fa=this.W=this.N=this.O=0,this.ma="void",this.put="VP8IoPutHook",this.ac="VP8IoSetupHook",this.bc="VP8IoTeardownHook",this.ha=this.Kb=0,this.data=[],this.hb=this.ib=this.da=this.o=this.j=this.va=this.v=this.Da=this.ob=this.w=0,this.F=[],this.J=0}function ll(){var o=new Hi;return o!=null&&(o.a=0,o.sc="OK",o.cb=0,o.Xb=0,fi||(fi=bs)),o}function ia(o,u,g){return o.a==0&&(o.a=u,o.sc=g,o.cb=0),0}function Ki(o,u,g){return 3<=g&&o[u+0]==157&&o[u+1]==1&&o[u+2]==42}function $r(o,u){if(o==null)return 0;if(o.a=0,o.sc="OK",u==null)return ia(o,2,"null VP8Io passed to VP8GetHeaders()");var g=u.data,x=u.w,$=u.ha;if(4>$)return ia(o,7,"Truncated header.");var T=g[x+0]|g[x+1]<<8|g[x+2]<<16,E=o.Od;if(E.Rb=!(1&T),E.td=T>>1&7,E.yd=T>>4&1,E.ub=T>>5,3<E.td)return ia(o,3,"Incorrect keyframe parameters.");if(!E.yd)return ia(o,4,"Frame not displayable.");x+=3,$-=3;var R=o.Kc;if(E.Rb){if(7>$)return ia(o,7,"cannot parse picture header");if(!Ki(g,x,$))return ia(o,3,"Bad code word");R.c=16383&(g[x+4]<<8|g[x+3]),R.Td=g[x+4]>>6,R.i=16383&(g[x+6]<<8|g[x+5]),R.Ud=g[x+6]>>6,x+=7,$-=7,o.za=R.c+15>>4,o.Ub=R.i+15>>4,u.width=R.c,u.height=R.i,u.Da=0,u.j=0,u.v=0,u.va=u.width,u.o=u.height,u.da=0,u.ib=u.width,u.hb=u.height,u.U=u.width,u.T=u.height,n((T=o.Pa).jb,0,255,T.jb.length),t((T=o.Qa)!=null),T.Cb=0,T.Bb=0,T.Fb=1,n(T.Zb,0,0,T.Zb.length),n(T.Lb,0,0,T.Lb)}if(E.ub>$)return ia(o,7,"bad partition length");le(T=o.m,g,x,E.ub),x+=E.ub,$-=E.ub,E.Rb&&(R.Ld=ie(T),R.Kd=ie(T)),R=o.Qa;var B,K=o.Pa;if(t(T!=null),t(R!=null),R.Cb=ie(T),R.Cb){if(R.Bb=ie(T),ie(T)){for(R.Fb=ie(T),B=0;4>B;++B)R.Zb[B]=ie(T)?X(T,7):0;for(B=0;4>B;++B)R.Lb[B]=ie(T)?X(T,6):0}if(R.Bb)for(B=0;3>B;++B)K.jb[B]=ie(T)?se(T,8):255}else R.Bb=0;if(T.Ka)return ia(o,3,"cannot parse segment header");if((R=o.ed).zd=ie(T),R.Tb=se(T,6),R.wb=se(T,3),R.Pc=ie(T),R.Pc&&ie(T)){for(K=0;4>K;++K)ie(T)&&(R.vd[K]=X(T,6));for(K=0;4>K;++K)ie(T)&&(R.od[K]=X(T,6))}if(o.L=R.Tb==0?0:R.zd?1:2,T.Ka)return ia(o,3,"cannot parse filter header");var te=$;if($=B=x,x=B+te,R=te,o.Xb=(1<<se(o.m,2))-1,te<3*(K=o.Xb))g=7;else{for(B+=3*K,R-=3*K,te=0;te<K;++te){var pe=g[$+0]|g[$+1]<<8|g[$+2]<<16;pe>R&&(pe=R),le(o.Jc[+te],g,B,pe),B+=pe,R-=pe,$+=3}le(o.Jc[+K],g,B,R),g=B<x?0:5}if(g!=0)return ia(o,g,"cannot parse partitions");for(g=se(B=o.m,7),$=ie(B)?X(B,4):0,x=ie(B)?X(B,4):0,R=ie(B)?X(B,4):0,K=ie(B)?X(B,4):0,B=ie(B)?X(B,4):0,te=o.Qa,pe=0;4>pe;++pe){if(te.Cb){var G=te.Zb[pe];te.Fb||(G+=g)}else{if(0<pe){o.pb[pe]=o.pb[0];continue}G=g}var ae=o.pb[pe];ae.Sc[0]=Nl[Nr(G+$,127)],ae.Sc[1]=$l[Nr(G+0,127)],ae.Eb[0]=2*Nl[Nr(G+x,127)],ae.Eb[1]=101581*$l[Nr(G+R,127)]>>16,8>ae.Eb[1]&&(ae.Eb[1]=8),ae.Qc[0]=Nl[Nr(G+K,117)],ae.Qc[1]=$l[Nr(G+B,127)],ae.lc=G+B}if(!E.Rb)return ia(o,4,"Not a key frame.");for(ie(T),E=o.Pa,g=0;4>g;++g){for($=0;8>$;++$)for(x=0;3>x;++x)for(R=0;11>R;++R)K=he(T,ih[g][$][x][R])?se(T,8):nh[g][$][x][R],E.Wc[g][$].Yb[x][R]=K;for($=0;17>$;++$)E.Xc[g][$]=E.Wc[g][oh[$]]}return o.kc=ie(T),o.kc&&(o.Bd=se(T,8)),o.cb=1}function bs(o,u,g,x,$,T,E){var R=u[$].Yb[g];for(g=0;16>$;++$){if(!he(o,R[g+0]))return $;for(;!he(o,R[g+1]);)if(R=u[++$].Yb[0],g=0,$==16)return 16;var B=u[$+1].Yb;if(he(o,R[g+2])){var K=o,te=0;if(he(K,(G=R)[(pe=g)+3]))if(he(K,G[pe+6])){for(R=0,pe=2*(te=he(K,G[pe+8]))+(G=he(K,G[pe+9+te])),te=0,G=ah[pe];G[R];++R)te+=te+he(K,G[R]);te+=3+(8<<pe)}else he(K,G[pe+7])?(te=7+2*he(K,165),te+=he(K,145)):te=5+he(K,159);else te=he(K,G[pe+4])?3+he(K,G[pe+5]):2;R=B[2]}else te=1,R=B[1];B=E+rh[$],0>(K=o).b&&de(K);var pe,G=K.b,ae=(pe=K.Ca>>1)-(K.I>>G)>>31;--K.b,K.Ca+=ae,K.Ca|=1,K.I-=(pe+1&ae)<<G,T[B]=((te^ae)-ae)*x[(0<$)+0]}return 16}function Gi(o){var u=o.rb[o.sb-1];u.la=0,u.Na=0,n(o.zc,0,0,o.zc.length),o.ja=0}function rr(o,u,g,x,$){$=o[u+g+32*x]+($>>3),o[u+g+32*x]=-256&$?0>$?0:255:$}function da(o,u,g,x,$,T){rr(o,u,0,g,x+$),rr(o,u,1,g,x+T),rr(o,u,2,g,x-T),rr(o,u,3,g,x-$)}function Kr(o){return(20091*o>>16)+o}function zi(o,u,g,x){var $,T=0,E=s(16);for($=0;4>$;++$){var R=o[u+0]+o[u+8],B=o[u+0]-o[u+8],K=(35468*o[u+4]>>16)-Kr(o[u+12]),te=Kr(o[u+4])+(35468*o[u+12]>>16);E[T+0]=R+te,E[T+1]=B+K,E[T+2]=B-K,E[T+3]=R-te,T+=4,u++}for($=T=0;4>$;++$)R=(o=E[T+0]+4)+E[T+8],B=o-E[T+8],K=(35468*E[T+4]>>16)-Kr(E[T+12]),rr(g,x,0,0,R+(te=Kr(E[T+4])+(35468*E[T+12]>>16))),rr(g,x,1,0,B+K),rr(g,x,2,0,B-K),rr(g,x,3,0,R-te),T++,x+=32}function dl(o,u,g,x){var $=o[u+0]+4,T=35468*o[u+4]>>16,E=Kr(o[u+4]),R=35468*o[u+1]>>16;da(g,x,0,$+E,o=Kr(o[u+1]),R),da(g,x,1,$+T,o,R),da(g,x,2,$-T,o,R),da(g,x,3,$-E,o,R)}function cl(o,u,g,x,$){zi(o,u,g,x),$&&zi(o,u+16,g,x+4)}function Tr(o,u,g,x){Yn(o,u+0,g,x,1),Yn(o,u+32,g,x+128,1)}function Wi(o,u,g,x){var $;for(o=o[u+0]+4,$=0;4>$;++$)for(u=0;4>u;++u)rr(g,x,u,$,o)}function Vi(o,u,g,x){o[u+0]&&Pt(o,u+0,g,x),o[u+16]&&Pt(o,u+16,g,x+4),o[u+32]&&Pt(o,u+32,g,x+128),o[u+48]&&Pt(o,u+48,g,x+128+4)}function xs(o,u,g,x){var $,T=s(16);for($=0;4>$;++$){var E=o[u+0+$]+o[u+12+$],R=o[u+4+$]+o[u+8+$],B=o[u+4+$]-o[u+8+$],K=o[u+0+$]-o[u+12+$];T[0+$]=E+R,T[8+$]=E-R,T[4+$]=K+B,T[12+$]=K-B}for($=0;4>$;++$)E=(o=T[0+4*$]+3)+T[3+4*$],R=T[1+4*$]+T[2+4*$],B=T[1+4*$]-T[2+4*$],K=o-T[3+4*$],g[x+0]=E+R>>3,g[x+16]=K+B>>3,g[x+32]=E-R>>3,g[x+48]=K-B>>3,x+=64}function Rn(o,u,g){var x,$=u-32,T=Ka,E=255-o[$-1];for(x=0;x<g;++x){var R,B=T,K=E+o[u-1];for(R=0;R<g;++R)o[u+R]=B[K+o[$+R]];u+=32}}function ul(o,u){Rn(o,u,4)}function pl(o,u){Rn(o,u,8)}function fl(o,u){Rn(o,u,16)}function Ws(o,u){var g;for(g=0;16>g;++g)r(o,u+32*g,o,u-32,16)}function Ji(o,u){var g;for(g=16;0<g;--g)n(o,u,o[u-1],16),u+=32}function mr(o,u,g){var x;for(x=0;16>x;++x)n(u,g+32*x,o,16)}function ml(o,u){var g,x=16;for(g=0;16>g;++g)x+=o[u-1+32*g]+o[u+g-32];mr(x>>5,o,u)}function Fn(o,u){var g,x=8;for(g=0;16>g;++g)x+=o[u-1+32*g];mr(x>>4,o,u)}function Vs(o,u){var g,x=8;for(g=0;16>g;++g)x+=o[u+g-32];mr(x>>4,o,u)}function hl(o,u){mr(128,o,u)}function tt(o,u,g){return o+2*u+g+2>>2}function gl(o,u){var g,x=u-32;for(x=new Uint8Array([tt(o[x-1],o[x+0],o[x+1]),tt(o[x+0],o[x+1],o[x+2]),tt(o[x+1],o[x+2],o[x+3]),tt(o[x+2],o[x+3],o[x+4])]),g=0;4>g;++g)r(o,u+32*g,x,0,x.length)}function bl(o,u){var g=o[u-1],x=o[u-1+32],$=o[u-1+64],T=o[u-1+96];Se(o,u+0,16843009*tt(o[u-1-32],g,x)),Se(o,u+32,16843009*tt(g,x,$)),Se(o,u+64,16843009*tt(x,$,T)),Se(o,u+96,16843009*tt($,T,T))}function xl(o,u){var g,x=4;for(g=0;4>g;++g)x+=o[u+g-32]+o[u-1+32*g];for(x>>=3,g=0;4>g;++g)n(o,u+32*g,x,4)}function Gr(o,u){var g=o[u-1+0],x=o[u-1+32],$=o[u-1+64],T=o[u-1-32],E=o[u+0-32],R=o[u+1-32],B=o[u+2-32],K=o[u+3-32];o[u+0+96]=tt(x,$,o[u-1+96]),o[u+1+96]=o[u+0+64]=tt(g,x,$),o[u+2+96]=o[u+1+64]=o[u+0+32]=tt(T,g,x),o[u+3+96]=o[u+2+64]=o[u+1+32]=o[u+0+0]=tt(E,T,g),o[u+3+64]=o[u+2+32]=o[u+1+0]=tt(R,E,T),o[u+3+32]=o[u+2+0]=tt(B,R,E),o[u+3+0]=tt(K,B,R)}function zr(o,u){var g=o[u+1-32],x=o[u+2-32],$=o[u+3-32],T=o[u+4-32],E=o[u+5-32],R=o[u+6-32],B=o[u+7-32];o[u+0+0]=tt(o[u+0-32],g,x),o[u+1+0]=o[u+0+32]=tt(g,x,$),o[u+2+0]=o[u+1+32]=o[u+0+64]=tt(x,$,T),o[u+3+0]=o[u+2+32]=o[u+1+64]=o[u+0+96]=tt($,T,E),o[u+3+32]=o[u+2+64]=o[u+1+96]=tt(T,E,R),o[u+3+64]=o[u+2+96]=tt(E,R,B),o[u+3+96]=tt(R,B,B)}function yl(o,u){var g=o[u-1+0],x=o[u-1+32],$=o[u-1+64],T=o[u-1-32],E=o[u+0-32],R=o[u+1-32],B=o[u+2-32],K=o[u+3-32];o[u+0+0]=o[u+1+64]=T+E+1>>1,o[u+1+0]=o[u+2+64]=E+R+1>>1,o[u+2+0]=o[u+3+64]=R+B+1>>1,o[u+3+0]=B+K+1>>1,o[u+0+96]=tt($,x,g),o[u+0+64]=tt(x,g,T),o[u+0+32]=o[u+1+96]=tt(g,T,E),o[u+1+32]=o[u+2+96]=tt(T,E,R),o[u+2+32]=o[u+3+96]=tt(E,R,B),o[u+3+32]=tt(R,B,K)}function vl(o,u){var g=o[u+0-32],x=o[u+1-32],$=o[u+2-32],T=o[u+3-32],E=o[u+4-32],R=o[u+5-32],B=o[u+6-32],K=o[u+7-32];o[u+0+0]=g+x+1>>1,o[u+1+0]=o[u+0+64]=x+$+1>>1,o[u+2+0]=o[u+1+64]=$+T+1>>1,o[u+3+0]=o[u+2+64]=T+E+1>>1,o[u+0+32]=tt(g,x,$),o[u+1+32]=o[u+0+96]=tt(x,$,T),o[u+2+32]=o[u+1+96]=tt($,T,E),o[u+3+32]=o[u+2+96]=tt(T,E,R),o[u+3+64]=tt(E,R,B),o[u+3+96]=tt(R,B,K)}function ys(o,u){var g=o[u-1+0],x=o[u-1+32],$=o[u-1+64],T=o[u-1+96];o[u+0+0]=g+x+1>>1,o[u+2+0]=o[u+0+32]=x+$+1>>1,o[u+2+32]=o[u+0+64]=$+T+1>>1,o[u+1+0]=tt(g,x,$),o[u+3+0]=o[u+1+32]=tt(x,$,T),o[u+3+32]=o[u+1+64]=tt($,T,T),o[u+3+64]=o[u+2+64]=o[u+0+96]=o[u+1+96]=o[u+2+96]=o[u+3+96]=T}function Js(o,u){var g=o[u-1+0],x=o[u-1+32],$=o[u-1+64],T=o[u-1+96],E=o[u-1-32],R=o[u+0-32],B=o[u+1-32],K=o[u+2-32];o[u+0+0]=o[u+2+32]=g+E+1>>1,o[u+0+32]=o[u+2+64]=x+g+1>>1,o[u+0+64]=o[u+2+96]=$+x+1>>1,o[u+0+96]=T+$+1>>1,o[u+3+0]=tt(R,B,K),o[u+2+0]=tt(E,R,B),o[u+1+0]=o[u+3+32]=tt(g,E,R),o[u+1+32]=o[u+3+64]=tt(x,g,E),o[u+1+64]=o[u+3+96]=tt($,x,g),o[u+1+96]=tt(T,$,x)}function On(o,u){var g;for(g=0;8>g;++g)r(o,u+32*g,o,u-32,8)}function wl(o,u){var g;for(g=0;8>g;++g)n(o,u,o[u-1],8),u+=32}function Wr(o,u,g){var x;for(x=0;8>x;++x)n(u,g+32*x,o,8)}function kl(o,u){var g,x=8;for(g=0;8>g;++g)x+=o[u+g-32]+o[u-1+32*g];Wr(x>>4,o,u)}function Ys(o,u){var g,x=4;for(g=0;8>g;++g)x+=o[u+g-32];Wr(x>>3,o,u)}function Xs(o,u){var g,x=4;for(g=0;8>g;++g)x+=o[u-1+32*g];Wr(x>>3,o,u)}function Yi(o,u){Wr(128,o,u)}function Vr(o,u,g){var x=o[u-g],$=o[u+0],T=3*($-x)+Sl[1020+o[u-2*g]-o[u+g]],E=no[112+(T+4>>3)];o[u-g]=Ka[255+x+no[112+(T+3>>3)]],o[u+0]=Ka[255+$-E]}function Zs(o,u,g,x){var $=o[u+0],T=o[u+g];return ir[255+o[u-2*g]-o[u-g]]>x||ir[255+T-$]>x}function vs(o,u,g,x){return 4*ir[255+o[u-g]-o[u+0]]+ir[255+o[u-2*g]-o[u+g]]<=x}function Qs(o,u,g,x,$){var T=o[u-3*g],E=o[u-2*g],R=o[u-g],B=o[u+0],K=o[u+g],te=o[u+2*g],pe=o[u+3*g];return 4*ir[255+R-B]+ir[255+E-K]>x?0:ir[255+o[u-4*g]-T]<=$&&ir[255+T-E]<=$&&ir[255+E-R]<=$&&ir[255+pe-te]<=$&&ir[255+te-K]<=$&&ir[255+K-B]<=$}function Bn(o,u,g,x){var $=2*x+1;for(x=0;16>x;++x)vs(o,u+x,g,$)&&Vr(o,u+x,g)}function ei(o,u,g,x){var $=2*x+1;for(x=0;16>x;++x)vs(o,u+x*g,1,$)&&Vr(o,u+x*g,1)}function Xi(o,u,g,x){var $;for($=3;0<$;--$)Bn(o,u+=4*g,g,x)}function Zi(o,u,g,x){var $;for($=3;0<$;--$)ei(o,u+=4,g,x)}function Jr(o,u,g,x,$,T,E,R){for(T=2*T+1;0<$--;){if(Qs(o,u,g,T,E))if(Zs(o,u,g,R))Vr(o,u,g);else{var B=o,K=u,te=g,pe=B[K-2*te],G=B[K-te],ae=B[K+0],oe=B[K+te],be=B[K+2*te],ue=27*(ve=Sl[1020+3*(ae-G)+Sl[1020+pe-oe]])+63>>7,xe=18*ve+63>>7,ve=9*ve+63>>7;B[K-3*te]=Ka[255+B[K-3*te]+ve],B[K-2*te]=Ka[255+pe+xe],B[K-te]=Ka[255+G+ue],B[K+0]=Ka[255+ae-ue],B[K+te]=Ka[255+oe-xe],B[K+2*te]=Ka[255+be-ve]}u+=x}}function Yr(o,u,g,x,$,T,E,R){for(T=2*T+1;0<$--;){if(Qs(o,u,g,T,E))if(Zs(o,u,g,R))Vr(o,u,g);else{var B=o,K=u,te=g,pe=B[K-te],G=B[K+0],ae=B[K+te],oe=no[112+(4+(be=3*(G-pe))>>3)],be=no[112+(be+3>>3)],ue=oe+1>>1;B[K-2*te]=Ka[255+B[K-2*te]+ue],B[K-te]=Ka[255+pe+be],B[K+0]=Ka[255+G-oe],B[K+te]=Ka[255+ae-ue]}u+=x}}function Qi(o,u,g,x,$,T){Jr(o,u,g,1,16,x,$,T)}function Un(o,u,g,x,$,T){Jr(o,u,1,g,16,x,$,T)}function eo(o,u,g,x,$,T){var E;for(E=3;0<E;--E)Yr(o,u+=4*g,g,1,16,x,$,T)}function m(o,u,g,x,$,T){var E;for(E=3;0<E;--E)Yr(o,u+=4,1,g,16,x,$,T)}function N(o,u,g,x,$,T,E,R){Jr(o,u,$,1,8,T,E,R),Jr(g,x,$,1,8,T,E,R)}function z(o,u,g,x,$,T,E,R){Jr(o,u,1,$,8,T,E,R),Jr(g,x,1,$,8,T,E,R)}function ee(o,u,g,x,$,T,E,R){Yr(o,u+4*$,$,1,8,T,E,R),Yr(g,x+4*$,$,1,8,T,E,R)}function ne(o,u,g,x,$,T,E,R){Yr(o,u+4,1,$,8,T,E,R),Yr(g,x+4,1,$,8,T,E,R)}function ye(){this.ba=new ft,this.ec=[],this.cc=[],this.Mc=[],this.Dc=this.Nc=this.dc=this.fc=0,this.Oa=new At,this.memory=0,this.Ib="OutputFunc",this.Jb="OutputAlphaFunc",this.Nd="OutputRowFunc"}function we(){this.data=[],this.offset=this.kd=this.ha=this.w=0,this.na=[],this.xa=this.gb=this.Ja=this.Sa=this.P=0}function qe(){this.nc=this.Ea=this.b=this.hc=0,this.K=[],this.w=0}function Re(){this.ua=0,this.Wa=new ct,this.vb=new ct,this.md=this.xc=this.wc=0,this.vc=[],this.Wb=0,this.Ya=new Q,this.yc=new M}function et(){this.xb=this.a=0,this.l=new gs,this.ca=new ft,this.V=[],this.Ba=0,this.Ta=[],this.Ua=0,this.m=new O,this.Pb=0,this.wd=new O,this.Ma=this.$=this.C=this.i=this.c=this.xd=0,this.s=new Re,this.ab=0,this.gc=l(4,qe),this.Oc=0}function ot(){this.Lc=this.Z=this.$a=this.i=this.c=0,this.l=new gs,this.ic=0,this.ca=[],this.tb=0,this.qd=null,this.rd=0}function St(o,u,g,x,$,T,E){for(o=o==null?0:o[u+0],u=0;u<E;++u)$[T+u]=o+g[x+u]&255,o=$[T+u]}function Gt(o,u,g,x,$,T,E){var R;if(o==null)St(null,null,g,x,$,T,E);else for(R=0;R<E;++R)$[T+R]=o[u+R]+g[x+R]&255}function oa(o,u,g,x,$,T,E){if(o==null)St(null,null,g,x,$,T,E);else{var R,B=o[u+0],K=B,te=B;for(R=0;R<E;++R)K=te+(B=o[u+R])-K,te=g[x+R]+(-256&K?0>K?0:255:K)&255,K=B,$[T+R]=te}}function Dt(o,u,g,x){var $=u.width,T=u.o;if(t(o!=null&&u!=null),0>g||0>=x||g+x>T)return null;if(!o.Cc){if(o.ga==null){var E;if(o.ga=new ot,(E=o.ga==null)||(E=u.width*u.o,t(o.Gb.length==0),o.Gb=s(E),o.Uc=0,o.Gb==null?E=0:(o.mb=o.Gb,o.nb=o.Uc,o.rc=null,E=1),E=!E),!E){E=o.ga;var R=o.Fa,B=o.P,K=o.qc,te=o.mb,pe=o.nb,G=B+1,ae=K-1,oe=E.l;if(t(R!=null&&te!=null&&u!=null),Sn[0]=null,Sn[1]=St,Sn[2]=Gt,Sn[3]=oa,E.ca=te,E.tb=pe,E.c=u.width,E.i=u.height,t(0<E.c&&0<E.i),1>=K)u=0;else if(E.$a=3&R[B+0],E.Z=R[B+0]>>2&3,E.Lc=R[B+0]>>4&3,B=R[B+0]>>6&3,0>E.$a||1<E.$a||4<=E.Z||1<E.Lc||B)u=0;else if(oe.put=Xe,oe.ac=_r,oe.bc=Ur,oe.ma=E,oe.width=u.width,oe.height=u.height,oe.Da=u.Da,oe.v=u.v,oe.va=u.va,oe.j=u.j,oe.o=u.o,E.$a)e:{t(E.$a==1),u=In();t:for(;;){if(u==null){u=0;break e}if(t(E!=null),E.mc=u,u.c=E.c,u.i=E.i,u.l=E.l,u.l.ma=E,u.l.width=E.c,u.l.height=E.i,u.a=0,ce(u.m,R,G,ae),!Pr(E.c,E.i,1,u,null)||(u.ab==1&&u.gc[0].hc==3&&ur(u.s)?(E.ic=1,R=u.c*u.i,u.Ta=null,u.Ua=0,u.V=s(R),u.Ba=0,u.V==null?(u.a=1,u=0):u=1):(E.ic=0,u=Dn(u,E.c)),!u))break t;u=1;break e}E.mc=null,u=0}else u=ae>=E.c*E.i;E=!u}if(E)return null;o.ga.Lc!=1?o.Ga=0:x=T-g}t(o.ga!=null),t(g+x<=T);e:{if(u=(R=o.ga).c,T=R.l.o,R.$a==0){if(G=o.rc,ae=o.Vc,oe=o.Fa,B=o.P+1+g*u,K=o.mb,te=o.nb+g*u,t(B<=o.P+o.qc),R.Z!=0)for(t(Sn[R.Z]!=null),E=0;E<x;++E)Sn[R.Z](G,ae,oe,B,K,te,u),G=K,ae=te,te+=u,B+=u;else for(E=0;E<x;++E)r(K,te,oe,B,u),G=K,ae=te,te+=u,B+=u;o.rc=G,o.Vc=ae}else{if(t(R.mc!=null),u=g+x,t((E=R.mc)!=null),t(u<=E.i),E.C>=u)u=1;else if(R.ic||hr(),R.ic){R=E.V,G=E.Ba,ae=E.c;var be=E.i,ue=(oe=1,B=E.$/ae,K=E.$%ae,te=E.m,pe=E.s,E.$),xe=ae*be,ve=ae*u,_e=pe.wc,ke=ue<ve?ba(pe,K,B):null;t(ue<=xe),t(u<=be),t(ur(pe));t:for(;;){for(;!te.h&&ue<ve;){if(K&_e||(ke=ba(pe,K,B)),t(ke!=null),Z(te),256>(be=zt(ke.G[0],ke.H[0],te)))R[G+ue]=be,++ue,++K>=ae&&(K=0,++B<=u&&!(B%16)&&pr(E,B));else{if(!(280>be)){oe=0;break t}be=Qa(be-256,te);var Ue,Ee=zt(ke.G[4],ke.H[4],te);if(Z(te),!(ue>=(Ee=er(ae,Ee=Qa(Ee,te)))&&xe-ue>=be)){oe=0;break t}for(Ue=0;Ue<be;++Ue)R[G+ue+Ue]=R[G+ue+Ue-Ee];for(ue+=be,K+=be;K>=ae;)K-=ae,++B<=u&&!(B%16)&&pr(E,B);ue<ve&&K&_e&&(ke=ba(pe,K,B))}t(te.h==Y(te))}pr(E,B>u?u:B);break t}!oe||te.h&&ue<xe?(oe=0,E.a=te.h?5:3):E.$=ue,u=oe}else u=fr(E,E.V,E.Ba,E.c,E.i,u,fs);if(!u){x=0;break e}}g+x>=T&&(o.Cc=1),x=1}if(!x)return null;if(o.Cc&&((x=o.ga)!=null&&(x.mc=null),o.ga=null,0<o.Ga))return alert("todo:WebPDequantizeLevels"),null}return o.nb+g*$}function ca(o,u,g,x,$,T){for(;0<$--;){var E,R=o,B=u+(g?1:0),K=o,te=u+(g?0:3);for(E=0;E<x;++E){var pe=K[te+4*E];pe!=255&&(pe*=32897,R[B+4*E+0]=R[B+4*E+0]*pe>>23,R[B+4*E+1]=R[B+4*E+1]*pe>>23,R[B+4*E+2]=R[B+4*E+2]*pe>>23)}u+=T}}function la(o,u,g,x,$){for(;0<x--;){var T;for(T=0;T<g;++T){var E=o[u+2*T+0],R=15&(K=o[u+2*T+1]),B=4369*R,K=(240&K|K>>4)*B>>16;o[u+2*T+0]=(240&E|E>>4)*B>>16&240|(15&E|E<<4)*B>>16>>4&15,o[u+2*T+1]=240&K|R}u+=$}}function xa(o,u,g,x,$,T,E,R){var B,K,te=255;for(K=0;K<$;++K){for(B=0;B<x;++B){var pe=o[u+B];T[E+4*B]=pe,te&=pe}u+=g,E+=R}return te!=255}function Xr(o,u,g,x,$){var T;for(T=0;T<$;++T)g[x+T]=o[u+T]>>8}function hr(){pi=ca,bc=la,xc=xa,yc=Xr}function Zr(o,u,g){q[o]=function(x,$,T,E,R,B,K,te,pe,G,ae,oe,be,ue,xe,ve,_e){var ke,Ue=_e-1>>1,Ee=R[B+0]|K[te+0]<<16,lt=pe[G+0]|ae[oe+0]<<16;t(x!=null);var Me=3*Ee+lt+131074>>2;for(u(x[$+0],255&Me,Me>>16,be,ue),T!=null&&(Me=3*lt+Ee+131074>>2,u(T[E+0],255&Me,Me>>16,xe,ve)),ke=1;ke<=Ue;++ke){var vt=R[B+ke]|K[te+ke]<<16,pa=pe[G+ke]|ae[oe+ke]<<16,dt=Ee+vt+lt+pa+524296,Ie=dt+2*(vt+lt)>>3;Me=Ie+Ee>>1,Ee=(dt=dt+2*(Ee+pa)>>3)+vt>>1,u(x[$+2*ke-1],255&Me,Me>>16,be,ue+(2*ke-1)*g),u(x[$+2*ke-0],255&Ee,Ee>>16,be,ue+(2*ke-0)*g),T!=null&&(Me=dt+lt>>1,Ee=Ie+pa>>1,u(T[E+2*ke-1],255&Me,Me>>16,xe,ve+(2*ke-1)*g),u(T[E+2*ke+0],255&Ee,Ee>>16,xe,ve+(2*ke+0)*g)),Ee=vt,lt=pa}1&_e||(Me=3*Ee+lt+131074>>2,u(x[$+_e-1],255&Me,Me>>16,be,ue+(_e-1)*g),T!=null&&(Me=3*lt+Ee+131074>>2,u(T[E+_e-1],255&Me,Me>>16,xe,ve+(_e-1)*g)))}}function ti(){or[so]=dh,or[io]=Tc,or[_c]=ch,or[oo]=Ec,or[lo]=jc,or[Ll]=Cc,or[Ac]=uh,or[_l]=Tc,or[Al]=Ec,or[co]=jc,or[Pl]=Cc}function ws(o){return o&-16384?0>o?0:255:o>>ph}function fn(o,u){return ws((19077*o>>8)+(26149*u>>8)-14234)}function Hn(o,u,g){return ws((19077*o>>8)-(6419*u>>8)-(13320*g>>8)+8708)}function Kn(o,u){return ws((19077*o>>8)+(33050*u>>8)-17685)}function mn(o,u,g,x,$){x[$+0]=fn(o,g),x[$+1]=Hn(o,u,g),x[$+2]=Kn(o,u)}function ya(o,u,g,x,$){x[$+0]=Kn(o,u),x[$+1]=Hn(o,u,g),x[$+2]=fn(o,g)}function Gn(o,u,g,x,$){var T=Hn(o,u,g);u=T<<3&224|Kn(o,u)>>3,x[$+0]=248&fn(o,g)|T>>5,x[$+1]=u}function zn(o,u,g,x,$){var T=240&Kn(o,u)|15;x[$+0]=240&fn(o,g)|Hn(o,u,g)>>4,x[$+1]=T}function ai(o,u,g,x,$){x[$+0]=255,mn(o,u,g,x,$+1)}function ri(o,u,g,x,$){ya(o,u,g,x,$),x[$+3]=255}function ja(o,u,g,x,$){mn(o,u,g,x,$),x[$+3]=255}function Qr(o,u,g){q[o]=function(x,$,T,E,R,B,K,te,pe){for(var G=te+(-2&pe)*g;te!=G;)u(x[$+0],T[E+0],R[B+0],K,te),u(x[$+1],T[E+0],R[B+0],K,te+g),$+=2,++E,++B,te+=2*g;1&pe&&u(x[$+0],T[E+0],R[B+0],K,te)}}function ks(o,u,g){return g==0?o==0?u==0?6:5:u==0?4:0:g}function to(o,u,g,x,$){switch(o>>>30){case 3:Yn(u,g,x,$,0);break;case 2:sr(u,g,x,$);break;case 1:Pt(u,g,x,$)}}function nr(o,u){var g,x,$=u.M,T=u.Nb,E=o.oc,R=o.pc+40,B=o.oc,K=o.pc+584,te=o.oc,pe=o.pc+600;for(g=0;16>g;++g)E[R+32*g-1]=129;for(g=0;8>g;++g)B[K+32*g-1]=129,te[pe+32*g-1]=129;for(0<$?E[R-1-32]=B[K-1-32]=te[pe-1-32]=129:(n(E,R-32-1,127,21),n(B,K-32-1,127,9),n(te,pe-32-1,127,9)),x=0;x<o.za;++x){var G=u.ya[u.aa+x];if(0<x){for(g=-1;16>g;++g)r(E,R+32*g-4,E,R+32*g+12,4);for(g=-1;8>g;++g)r(B,K+32*g-4,B,K+32*g+4,4),r(te,pe+32*g-4,te,pe+32*g+4,4)}var ae=o.Gd,oe=o.Hd+x,be=G.ad,ue=G.Hc;if(0<$&&(r(E,R-32,ae[oe].y,0,16),r(B,K-32,ae[oe].f,0,8),r(te,pe-32,ae[oe].ea,0,8)),G.Za){var xe=E,ve=R-32+16;for(0<$&&(x>=o.za-1?n(xe,ve,ae[oe].y[15],4):r(xe,ve,ae[oe+1].y,0,4)),g=0;4>g;g++)xe[ve+128+g]=xe[ve+256+g]=xe[ve+384+g]=xe[ve+0+g];for(g=0;16>g;++g,ue<<=2)xe=E,ve=R+Mc[g],gr[G.Ob[g]](xe,ve),to(ue,be,16*+g,xe,ve)}else if(xe=ks(x,$,G.Ob[0]),kn[xe](E,R),ue!=0)for(g=0;16>g;++g,ue<<=2)to(ue,be,16*+g,E,R+Mc[g]);for(g=G.Gc,xe=ks(x,$,G.Dd),an[xe](B,K),an[xe](te,pe),ue=be,xe=B,ve=K,255&(G=0|g)&&(170&G?Cr(ue,256,xe,ve):Ct(ue,256,xe,ve)),G=te,ue=pe,255&(g>>=8)&&(170&g?Cr(be,320,G,ue):Ct(be,320,G,ue)),$<o.Ub-1&&(r(ae[oe].y,0,E,R+480,16),r(ae[oe].f,0,B,K+224,8),r(ae[oe].ea,0,te,pe+224,8)),g=8*T*o.B,ae=o.sa,oe=o.ta+16*x+16*T*o.R,be=o.qa,G=o.ra+8*x+g,ue=o.Ha,xe=o.Ia+8*x+g,g=0;16>g;++g)r(ae,oe+g*o.R,E,R+32*g,16);for(g=0;8>g;++g)r(be,G+g*o.B,B,K+32*g,8),r(ue,xe+g*o.B,te,pe+32*g,8)}}function Wn(o,u,g,x,$,T,E,R,B){var K=[0],te=[0],pe=0,G=B!=null?B.kd:0,ae=B??new we;if(o==null||12>g)return 7;ae.data=o,ae.w=u,ae.ha=g,u=[u],g=[g],ae.gb=[ae.gb];e:{var oe=u,be=g,ue=ae.gb;if(t(o!=null),t(be!=null),t(ue!=null),ue[0]=0,12<=be[0]&&!a(o,oe[0],"RIFF")){if(a(o,oe[0]+8,"WEBP")){ue=3;break e}var xe=Be(o,oe[0]+4);if(12>xe||4294967286<xe){ue=3;break e}if(G&&xe>be[0]-8){ue=7;break e}ue[0]=xe,oe[0]+=12,be[0]-=12}ue=0}if(ue!=0)return ue;for(xe=0<ae.gb[0],g=g[0];;){e:{var ve=o;be=u,ue=g;var _e=K,ke=te,Ue=oe=[0];if((Me=pe=[pe])[0]=0,8>ue[0])ue=7;else{if(!a(ve,be[0],"VP8X")){if(Be(ve,be[0]+4)!=10){ue=3;break e}if(18>ue[0]){ue=7;break e}var Ee=Be(ve,be[0]+8),lt=1+Ne(ve,be[0]+12);if(2147483648<=lt*(ve=1+Ne(ve,be[0]+15))){ue=3;break e}Ue!=null&&(Ue[0]=Ee),_e!=null&&(_e[0]=lt),ke!=null&&(ke[0]=ve),be[0]+=18,ue[0]-=18,Me[0]=1}ue=0}}if(pe=pe[0],oe=oe[0],ue!=0)return ue;if(be=!!(2&oe),!xe&&pe)return 3;if(T!=null&&(T[0]=!!(16&oe)),E!=null&&(E[0]=be),R!=null&&(R[0]=0),E=K[0],oe=te[0],pe&&be&&B==null){ue=0;break}if(4>g){ue=7;break}if(xe&&pe||!xe&&!pe&&!a(o,u[0],"ALPH")){g=[g],ae.na=[ae.na],ae.P=[ae.P],ae.Sa=[ae.Sa];e:{Ee=o,ue=u,xe=g;var Me=ae.gb;_e=ae.na,ke=ae.P,Ue=ae.Sa,lt=22,t(Ee!=null),t(xe!=null),ve=ue[0];var vt=xe[0];for(t(_e!=null),t(Ue!=null),_e[0]=null,ke[0]=null,Ue[0]=0;;){if(ue[0]=ve,xe[0]=vt,8>vt){ue=7;break e}var pa=Be(Ee,ve+4);if(4294967286<pa){ue=3;break e}var dt=8+pa+1&-2;if(lt+=dt,0<Me&&lt>Me){ue=3;break e}if(!a(Ee,ve,"VP8 ")||!a(Ee,ve,"VP8L")){ue=0;break e}if(vt[0]<dt){ue=7;break e}a(Ee,ve,"ALPH")||(_e[0]=Ee,ke[0]=ve+8,Ue[0]=pa),ve+=dt,vt-=dt}}if(g=g[0],ae.na=ae.na[0],ae.P=ae.P[0],ae.Sa=ae.Sa[0],ue!=0)break}g=[g],ae.Ja=[ae.Ja],ae.xa=[ae.xa];e:if(Me=o,ue=u,xe=g,_e=ae.gb[0],ke=ae.Ja,Ue=ae.xa,Ee=ue[0],ve=!a(Me,Ee,"VP8 "),lt=!a(Me,Ee,"VP8L"),t(Me!=null),t(xe!=null),t(ke!=null),t(Ue!=null),8>xe[0])ue=7;else{if(ve||lt){if(Me=Be(Me,Ee+4),12<=_e&&Me>_e-12){ue=3;break e}if(G&&Me>xe[0]-8){ue=7;break e}ke[0]=Me,ue[0]+=8,xe[0]-=8,Ue[0]=lt}else Ue[0]=5<=xe[0]&&Me[Ee+0]==47&&!(Me[Ee+4]>>5),ke[0]=xe[0];ue=0}if(g=g[0],ae.Ja=ae.Ja[0],ae.xa=ae.xa[0],u=u[0],ue!=0)break;if(4294967286<ae.Ja)return 3;if(R==null||be||(R[0]=ae.xa?2:1),E=[E],oe=[oe],ae.xa){if(5>g){ue=7;break}R=E,G=oe,be=T,o==null||5>g?o=0:5<=g&&o[u+0]==47&&!(o[u+4]>>5)?(xe=[0],Me=[0],_e=[0],ce(ke=new O,o,u,g),Hr(ke,xe,Me,_e)?(R!=null&&(R[0]=xe[0]),G!=null&&(G[0]=Me[0]),be!=null&&(be[0]=_e[0]),o=1):o=0):o=0}else{if(10>g){ue=7;break}R=oe,o==null||10>g||!Ki(o,u+3,g-3)?o=0:(G=o[u+0]|o[u+1]<<8|o[u+2]<<16,be=16383&(o[u+7]<<8|o[u+6]),o=16383&(o[u+9]<<8|o[u+8]),1&G||3<(G>>1&7)||!(G>>4&1)||G>>5>=ae.Ja||!be||!o?o=0:(E&&(E[0]=be),R&&(R[0]=o),o=1))}if(!o||(E=E[0],oe=oe[0],pe&&(K[0]!=E||te[0]!=oe)))return 3;B!=null&&(B[0]=ae,B.offset=u-B.w,t(4294967286>u-B.w),t(B.offset==B.ha-g));break}return ue==0||ue==7&&pe&&B==null?(T!=null&&(T[0]|=ae.na!=null&&0<ae.na.length),x!=null&&(x[0]=E),$!=null&&($[0]=oe),0):ue}function ni(o,u,g){var x=u.width,$=u.height,T=0,E=0,R=x,B=$;if(u.Da=o!=null&&0<o.Da,u.Da&&(R=o.cd,B=o.bd,T=o.v,E=o.j,11>g||(T&=-2,E&=-2),0>T||0>E||0>=R||0>=B||T+R>x||E+B>$))return 0;if(u.v=T,u.j=E,u.va=T+R,u.o=E+B,u.U=R,u.T=B,u.da=o!=null&&0<o.da,u.da){if(!Ve(R,B,g=[o.ib],T=[o.hb]))return 0;u.ib=g[0],u.hb=T[0]}return u.ob=o!=null&&o.ob,u.Kb=o==null||!o.Sd,u.da&&(u.ob=u.ib<3*x/4&&u.hb<3*$/4,u.Kb=0),1}function si(o){if(o==null)return 2;if(11>o.S){var u=o.f.RGBA;u.fb+=(o.height-1)*u.A,u.A=-u.A}else u=o.f.kb,o=o.height,u.O+=(o-1)*u.fa,u.fa=-u.fa,u.N+=(o-1>>1)*u.Ab,u.Ab=-u.Ab,u.W+=(o-1>>1)*u.Db,u.Db=-u.Db,u.F!=null&&(u.J+=(o-1)*u.lb,u.lb=-u.lb);return 0}function hn(o,u,g,x){if(x==null||0>=o||0>=u)return 2;if(g!=null){if(g.Da){var $=g.cd,T=g.bd,E=-2&g.v,R=-2&g.j;if(0>E||0>R||0>=$||0>=T||E+$>o||R+T>u)return 2;o=$,u=T}if(g.da){if(!Ve(o,u,$=[g.ib],T=[g.hb]))return 2;o=$[0],u=T[0]}}x.width=o,x.height=u;e:{var B=x.width,K=x.height;if(o=x.S,0>=B||0>=K||!(o>=so&&13>o))o=2;else{if(0>=x.Rd&&x.sd==null){E=T=$=u=0;var te=(R=B*Ic[o])*K;if(11>o||(T=(K+1)/2*(u=(B+1)/2),o==12&&(E=($=B)*K)),(K=s(te+2*T+E))==null){o=1;break e}x.sd=K,11>o?((B=x.f.RGBA).eb=K,B.fb=0,B.A=R,B.size=te):((B=x.f.kb).y=K,B.O=0,B.fa=R,B.Fd=te,B.f=K,B.N=0+te,B.Ab=u,B.Cd=T,B.ea=K,B.W=0+te+T,B.Db=u,B.Ed=T,o==12&&(B.F=K,B.J=0+te+2*T),B.Tc=E,B.lb=$)}if(u=1,$=x.S,T=x.width,E=x.height,$>=so&&13>$)if(11>$)o=x.f.RGBA,u&=(R=Math.abs(o.A))*(E-1)+T<=o.size,u&=R>=T*Ic[$],u&=o.eb!=null;else{o=x.f.kb,R=(T+1)/2,te=(E+1)/2,B=Math.abs(o.fa),K=Math.abs(o.Ab);var pe=Math.abs(o.Db),G=Math.abs(o.lb),ae=G*(E-1)+T;u&=B*(E-1)+T<=o.Fd,u&=K*(te-1)+R<=o.Cd,u=(u&=pe*(te-1)+R<=o.Ed)&B>=T&K>=R&pe>=R,u&=o.y!=null,u&=o.f!=null,u&=o.ea!=null,$==12&&(u&=G>=T,u&=ae<=o.Tc,u&=o.F!=null)}else u=0;o=u?0:2}}return o!=0||g!=null&&g.fd&&(o=si(x)),o}var Vn=64,Ua=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215],Ha=24,gn=32,en=8,bn=[0,0,1,1,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7];je("Predictor0","PredictorAdd0"),q.Predictor0=function(){return 4278190080},q.Predictor1=function(o){return o},q.Predictor2=function(o,u,g){return u[g+0]},q.Predictor3=function(o,u,g){return u[g+1]},q.Predictor4=function(o,u,g){return u[g-1]},q.Predictor5=function(o,u,g){return Ge(Ge(o,u[g+1]),u[g+0])},q.Predictor6=function(o,u,g){return Ge(o,u[g-1])},q.Predictor7=function(o,u,g){return Ge(o,u[g+0])},q.Predictor8=function(o,u,g){return Ge(u[g-1],u[g+0])},q.Predictor9=function(o,u,g){return Ge(u[g+0],u[g+1])},q.Predictor10=function(o,u,g){return Ge(Ge(o,u[g-1]),Ge(u[g+0],u[g+1]))},q.Predictor11=function(o,u,g){var x=u[g+0];return 0>=rt(x>>24&255,o>>24&255,(u=u[g-1])>>24&255)+rt(x>>16&255,o>>16&255,u>>16&255)+rt(x>>8&255,o>>8&255,u>>8&255)+rt(255&x,255&o,255&u)?x:o},q.Predictor12=function(o,u,g){var x=u[g+0];return(_t((o>>24&255)+(x>>24&255)-((u=u[g-1])>>24&255))<<24|_t((o>>16&255)+(x>>16&255)-(u>>16&255))<<16|_t((o>>8&255)+(x>>8&255)-(u>>8&255))<<8|_t((255&o)+(255&x)-(255&u)))>>>0},q.Predictor13=function(o,u,g){var x=u[g-1];return(bt((o=Ge(o,u[g+0]))>>24&255,x>>24&255)<<24|bt(o>>16&255,x>>16&255)<<16|bt(o>>8&255,x>>8&255)<<8|bt(255&o,255&x))>>>0};var ii=q.PredictorAdd0;q.PredictorAdd1=yt,je("Predictor2","PredictorAdd2"),je("Predictor3","PredictorAdd3"),je("Predictor4","PredictorAdd4"),je("Predictor5","PredictorAdd5"),je("Predictor6","PredictorAdd6"),je("Predictor7","PredictorAdd7"),je("Predictor8","PredictorAdd8"),je("Predictor9","PredictorAdd9"),je("Predictor10","PredictorAdd10"),je("Predictor11","PredictorAdd11"),je("Predictor12","PredictorAdd12"),je("Predictor13","PredictorAdd13");var Ss=q.PredictorAdd2;Ke("ColorIndexInverseTransform","MapARGB","32b",function(o){return o>>8&255},function(o){return o}),Ke("VP8LColorIndexInverseTransformAlpha","MapAlpha","8b",function(o){return o},function(o){return o>>8&255});var Zt,ao=q.ColorIndexInverseTransform,Er=q.MapARGB,jr=q.VP8LColorIndexInverseTransformAlpha,oi=q.MapAlpha,li=q.VP8LPredictorsAdd=[];li.length=16,(q.VP8LPredictors=[]).length=16,(q.VP8LPredictorsAdd_C=[]).length=16,(q.VP8LPredictors_C=[]).length=16;var di,ci,xn,yn,vn,Jn,wn,Yn,sr,Cr,Pt,Ct,Qt,ua,tn,ui,Ls,ro,uc,pc,fc,mc,hc,gc,pi,bc,xc,yc,vc=s(511),wc=s(2041),kc=s(225),Sc=s(767),Lc=0,Sl=wc,no=kc,Ka=Sc,ir=vc,so=0,io=1,_c=2,oo=3,lo=4,Ll=5,Ac=6,_l=7,Al=8,co=9,Pl=10,Jm=[2,3,7],Ym=[3,3,11],Pc=[280,256,256,256,40],Xm=[0,1,1,1,0],Zm=[17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],Qm=[24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],eh=[2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],th=8,Nl=[4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],$l=[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],fi=null,ah=[[173,148,140,0],[176,155,140,135,0],[180,157,141,134,130,0],[254,254,243,230,196,177,153,140,133,130,129,0]],rh=[0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],Nc=[-0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],nh=[[[[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128]],[[253,136,254,255,228,219,128,128,128,128,128],[189,129,242,255,227,213,255,219,128,128,128],[106,126,227,252,214,209,255,255,128,128,128]],[[1,98,248,255,236,226,255,255,128,128,128],[181,133,238,254,221,234,255,154,128,128,128],[78,134,202,247,198,180,255,219,128,128,128]],[[1,185,249,255,243,255,128,128,128,128,128],[184,150,247,255,236,224,128,128,128,128,128],[77,110,216,255,236,230,128,128,128,128,128]],[[1,101,251,255,241,255,128,128,128,128,128],[170,139,241,252,236,209,255,255,128,128,128],[37,116,196,243,228,255,255,255,128,128,128]],[[1,204,254,255,245,255,128,128,128,128,128],[207,160,250,255,238,128,128,128,128,128,128],[102,103,231,255,211,171,128,128,128,128,128]],[[1,152,252,255,240,255,128,128,128,128,128],[177,135,243,255,234,225,128,128,128,128,128],[80,129,211,255,194,224,128,128,128,128,128]],[[1,1,255,128,128,128,128,128,128,128,128],[246,1,255,128,128,128,128,128,128,128,128],[255,128,128,128,128,128,128,128,128,128,128]]],[[[198,35,237,223,193,187,162,160,145,155,62],[131,45,198,221,172,176,220,157,252,221,1],[68,47,146,208,149,167,221,162,255,223,128]],[[1,149,241,255,221,224,255,255,128,128,128],[184,141,234,253,222,220,255,199,128,128,128],[81,99,181,242,176,190,249,202,255,255,128]],[[1,129,232,253,214,197,242,196,255,255,128],[99,121,210,250,201,198,255,202,128,128,128],[23,91,163,242,170,187,247,210,255,255,128]],[[1,200,246,255,234,255,128,128,128,128,128],[109,178,241,255,231,245,255,255,128,128,128],[44,130,201,253,205,192,255,255,128,128,128]],[[1,132,239,251,219,209,255,165,128,128,128],[94,136,225,251,218,190,255,255,128,128,128],[22,100,174,245,186,161,255,199,128,128,128]],[[1,182,249,255,232,235,128,128,128,128,128],[124,143,241,255,227,234,128,128,128,128,128],[35,77,181,251,193,211,255,205,128,128,128]],[[1,157,247,255,236,231,255,255,128,128,128],[121,141,235,255,225,227,255,255,128,128,128],[45,99,188,251,195,217,255,224,128,128,128]],[[1,1,251,255,213,255,128,128,128,128,128],[203,1,248,255,255,128,128,128,128,128,128],[137,1,177,255,224,255,128,128,128,128,128]]],[[[253,9,248,251,207,208,255,192,128,128,128],[175,13,224,243,193,185,249,198,255,255,128],[73,17,171,221,161,179,236,167,255,234,128]],[[1,95,247,253,212,183,255,255,128,128,128],[239,90,244,250,211,209,255,255,128,128,128],[155,77,195,248,188,195,255,255,128,128,128]],[[1,24,239,251,218,219,255,205,128,128,128],[201,51,219,255,196,186,128,128,128,128,128],[69,46,190,239,201,218,255,228,128,128,128]],[[1,191,251,255,255,128,128,128,128,128,128],[223,165,249,255,213,255,128,128,128,128,128],[141,124,248,255,255,128,128,128,128,128,128]],[[1,16,248,255,255,128,128,128,128,128,128],[190,36,230,255,236,255,128,128,128,128,128],[149,1,255,128,128,128,128,128,128,128,128]],[[1,226,255,128,128,128,128,128,128,128,128],[247,192,255,128,128,128,128,128,128,128,128],[240,128,255,128,128,128,128,128,128,128,128]],[[1,134,252,255,255,128,128,128,128,128,128],[213,62,250,255,255,128,128,128,128,128,128],[55,93,255,128,128,128,128,128,128,128,128]],[[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128]]],[[[202,24,213,235,186,191,220,160,240,175,255],[126,38,182,232,169,184,228,174,255,187,128],[61,46,138,219,151,178,240,170,255,216,128]],[[1,112,230,250,199,191,247,159,255,255,128],[166,109,228,252,211,215,255,174,128,128,128],[39,77,162,232,172,180,245,178,255,255,128]],[[1,52,220,246,198,199,249,220,255,255,128],[124,74,191,243,183,193,250,221,255,255,128],[24,71,130,219,154,170,243,182,255,255,128]],[[1,182,225,249,219,240,255,224,128,128,128],[149,150,226,252,216,205,255,171,128,128,128],[28,108,170,242,183,194,254,223,255,255,128]],[[1,81,230,252,204,203,255,192,128,128,128],[123,102,209,247,188,196,255,233,128,128,128],[20,95,153,243,164,173,255,203,128,128,128]],[[1,222,248,255,216,213,128,128,128,128,128],[168,175,246,252,235,205,255,255,128,128,128],[47,116,215,255,211,212,255,255,128,128,128]],[[1,121,236,253,212,214,255,255,128,128,128],[141,84,213,252,201,202,255,219,128,128,128],[42,80,160,240,162,185,255,205,128,128,128]],[[1,1,255,128,128,128,128,128,128,128,128],[244,1,255,128,128,128,128,128,128,128,128],[238,1,255,128,128,128,128,128,128,128,128]]]],sh=[[[231,120,48,89,115,113,120,152,112],[152,179,64,126,170,118,46,70,95],[175,69,143,80,85,82,72,155,103],[56,58,10,171,218,189,17,13,152],[114,26,17,163,44,195,21,10,173],[121,24,80,195,26,62,44,64,85],[144,71,10,38,171,213,144,34,26],[170,46,55,19,136,160,33,206,71],[63,20,8,114,114,208,12,9,226],[81,40,11,96,182,84,29,16,36]],[[134,183,89,137,98,101,106,165,148],[72,187,100,130,157,111,32,75,80],[66,102,167,99,74,62,40,234,128],[41,53,9,178,241,141,26,8,107],[74,43,26,146,73,166,49,23,157],[65,38,105,160,51,52,31,115,128],[104,79,12,27,217,255,87,17,7],[87,68,71,44,114,51,15,186,23],[47,41,14,110,182,183,21,17,194],[66,45,25,102,197,189,23,18,22]],[[88,88,147,150,42,46,45,196,205],[43,97,183,117,85,38,35,179,61],[39,53,200,87,26,21,43,232,171],[56,34,51,104,114,102,29,93,77],[39,28,85,171,58,165,90,98,64],[34,22,116,206,23,34,43,166,73],[107,54,32,26,51,1,81,43,31],[68,25,106,22,64,171,36,225,114],[34,19,21,102,132,188,16,76,124],[62,18,78,95,85,57,50,48,51]],[[193,101,35,159,215,111,89,46,111],[60,148,31,172,219,228,21,18,111],[112,113,77,85,179,255,38,120,114],[40,42,1,196,245,209,10,25,109],[88,43,29,140,166,213,37,43,154],[61,63,30,155,67,45,68,1,209],[100,80,8,43,154,1,51,26,71],[142,78,78,16,255,128,34,197,171],[41,40,5,102,211,183,4,1,221],[51,50,17,168,209,192,23,25,82]],[[138,31,36,171,27,166,38,44,229],[67,87,58,169,82,115,26,59,179],[63,59,90,180,59,166,93,73,154],[40,40,21,116,143,209,34,39,175],[47,15,16,183,34,223,49,45,183],[46,17,33,183,6,98,15,32,183],[57,46,22,24,128,1,54,17,37],[65,32,73,115,28,128,23,128,205],[40,3,9,115,51,192,18,6,223],[87,37,9,115,59,77,64,21,47]],[[104,55,44,218,9,54,53,130,226],[64,90,70,205,40,41,23,26,57],[54,57,112,184,5,41,38,166,213],[30,34,26,133,152,116,10,32,134],[39,19,53,221,26,114,32,73,255],[31,9,65,234,2,15,1,118,73],[75,32,12,51,192,255,160,43,51],[88,31,35,67,102,85,55,186,85],[56,21,23,111,59,205,45,37,192],[55,38,70,124,73,102,1,34,98]],[[125,98,42,88,104,85,117,175,82],[95,84,53,89,128,100,113,101,45],[75,79,123,47,51,128,81,171,1],[57,17,5,71,102,57,53,41,49],[38,33,13,121,57,73,26,1,85],[41,10,67,138,77,110,90,47,114],[115,21,2,10,102,255,166,23,6],[101,29,16,10,85,128,101,196,26],[57,18,10,102,102,213,34,20,43],[117,20,15,36,163,128,68,1,26]],[[102,61,71,37,34,53,31,243,192],[69,60,71,38,73,119,28,222,37],[68,45,128,34,1,47,11,245,171],[62,17,19,70,146,85,55,62,70],[37,43,37,154,100,163,85,160,1],[63,9,92,136,28,64,32,201,85],[75,15,9,9,64,255,184,119,16],[86,6,28,5,64,255,25,248,1],[56,8,17,132,137,255,55,116,128],[58,15,20,82,135,57,26,121,40]],[[164,50,31,137,154,133,25,35,218],[51,103,44,131,131,123,31,6,158],[86,40,64,135,148,224,45,183,128],[22,26,17,131,240,154,14,1,209],[45,16,21,91,64,222,7,1,197],[56,21,39,155,60,138,23,102,213],[83,12,13,54,192,255,68,47,28],[85,26,85,85,128,128,32,146,171],[18,11,7,63,144,171,4,4,246],[35,27,10,146,174,171,12,26,128]],[[190,80,35,99,180,80,126,54,45],[85,126,47,87,176,51,41,20,32],[101,75,128,139,118,146,116,128,85],[56,41,15,176,236,85,37,9,62],[71,30,17,119,118,255,17,18,138],[101,38,60,138,55,70,43,26,142],[146,36,19,30,171,255,97,27,20],[138,45,61,62,219,1,81,188,64],[32,41,20,117,151,142,20,21,163],[112,19,12,61,195,128,48,4,24]]],ih=[[[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[176,246,255,255,255,255,255,255,255,255,255],[223,241,252,255,255,255,255,255,255,255,255],[249,253,253,255,255,255,255,255,255,255,255]],[[255,244,252,255,255,255,255,255,255,255,255],[234,254,254,255,255,255,255,255,255,255,255],[253,255,255,255,255,255,255,255,255,255,255]],[[255,246,254,255,255,255,255,255,255,255,255],[239,253,254,255,255,255,255,255,255,255,255],[254,255,254,255,255,255,255,255,255,255,255]],[[255,248,254,255,255,255,255,255,255,255,255],[251,255,254,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,253,254,255,255,255,255,255,255,255,255],[251,254,254,255,255,255,255,255,255,255,255],[254,255,254,255,255,255,255,255,255,255,255]],[[255,254,253,255,254,255,255,255,255,255,255],[250,255,254,255,254,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]],[[[217,255,255,255,255,255,255,255,255,255,255],[225,252,241,253,255,255,254,255,255,255,255],[234,250,241,250,253,255,253,254,255,255,255]],[[255,254,255,255,255,255,255,255,255,255,255],[223,254,254,255,255,255,255,255,255,255,255],[238,253,254,254,255,255,255,255,255,255,255]],[[255,248,254,255,255,255,255,255,255,255,255],[249,254,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,253,255,255,255,255,255,255,255,255,255],[247,254,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,253,254,255,255,255,255,255,255,255,255],[252,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,254,254,255,255,255,255,255,255,255,255],[253,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,254,253,255,255,255,255,255,255,255,255],[250,255,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]],[[[186,251,250,255,255,255,255,255,255,255,255],[234,251,244,254,255,255,255,255,255,255,255],[251,251,243,253,254,255,254,255,255,255,255]],[[255,253,254,255,255,255,255,255,255,255,255],[236,253,254,255,255,255,255,255,255,255,255],[251,253,253,254,254,255,255,255,255,255,255]],[[255,254,254,255,255,255,255,255,255,255,255],[254,254,254,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,254,255,255,255,255,255,255,255,255,255],[254,254,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]],[[[248,255,255,255,255,255,255,255,255,255,255],[250,254,252,254,255,255,255,255,255,255,255],[248,254,249,253,255,255,255,255,255,255,255]],[[255,253,253,255,255,255,255,255,255,255,255],[246,253,253,255,255,255,255,255,255,255,255],[252,254,251,254,254,255,255,255,255,255,255]],[[255,254,252,255,255,255,255,255,255,255,255],[248,254,253,255,255,255,255,255,255,255,255],[253,255,254,254,255,255,255,255,255,255,255]],[[255,251,254,255,255,255,255,255,255,255,255],[245,251,254,255,255,255,255,255,255,255,255],[253,253,254,255,255,255,255,255,255,255,255]],[[255,251,253,255,255,255,255,255,255,255,255],[252,253,254,255,255,255,255,255,255,255,255],[255,254,255,255,255,255,255,255,255,255,255]],[[255,252,255,255,255,255,255,255,255,255,255],[249,255,254,255,255,255,255,255,255,255,255],[255,255,254,255,255,255,255,255,255,255,255]],[[255,255,253,255,255,255,255,255,255,255,255],[250,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]]],oh=[0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],kn=[],gr=[],an=[],lh=1,$c=2,Sn=[],or=[];Zr("UpsampleRgbLinePair",mn,3),Zr("UpsampleBgrLinePair",ya,3),Zr("UpsampleRgbaLinePair",ja,4),Zr("UpsampleBgraLinePair",ri,4),Zr("UpsampleArgbLinePair",ai,4),Zr("UpsampleRgba4444LinePair",zn,2),Zr("UpsampleRgb565LinePair",Gn,2);var dh=q.UpsampleRgbLinePair,ch=q.UpsampleBgrLinePair,Tc=q.UpsampleRgbaLinePair,Ec=q.UpsampleBgraLinePair,jc=q.UpsampleArgbLinePair,Cc=q.UpsampleRgba4444LinePair,uh=q.UpsampleRgb565LinePair,uo=16,po=1<<uo-1,mi=-227,Tl=482,ph=6,qc=0,fh=s(256),mh=s(256),hh=s(256),gh=s(256),bh=s(Tl-mi),xh=s(Tl-mi);Qr("YuvToRgbRow",mn,3),Qr("YuvToBgrRow",ya,3),Qr("YuvToRgbaRow",ja,4),Qr("YuvToBgraRow",ri,4),Qr("YuvToArgbRow",ai,4),Qr("YuvToRgba4444Row",zn,2),Qr("YuvToRgb565Row",Gn,2);var Mc=[0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],fo=[0,2,8],yh=[8,7,6,4,4,2,2,2,1,1,1,1],vh=1;this.WebPDecodeRGBA=function(o,u,g,x,$){var T=io,E=new ye,R=new ft;E.ba=R,R.S=T,R.width=[R.width],R.height=[R.height];var B=R.width,K=R.height,te=new Ye;if(te==null||o==null)var pe=2;else t(te!=null),pe=Wn(o,u,g,te.width,te.height,te.Pd,te.Qd,te.format,null);if(pe!=0?B=0:(B!=null&&(B[0]=te.width[0]),K!=null&&(K[0]=te.height[0]),B=1),B){R.width=R.width[0],R.height=R.height[0],x!=null&&(x[0]=R.width),$!=null&&($[0]=R.height);e:{if(x=new gs,($=new we).data=o,$.w=u,$.ha=g,$.kd=1,u=[0],t($!=null),((o=Wn($.data,$.w,$.ha,null,null,null,u,null,$))==0||o==7)&&u[0]&&(o=4),(u=o)==0){if(t(E!=null),x.data=$.data,x.w=$.w+$.offset,x.ha=$.ha-$.offset,x.put=Xe,x.ac=_r,x.bc=Ur,x.ma=E,$.xa){if((o=In())==null){E=1;break e}if(function(G,ae){var oe=[0],be=[0],ue=[0];t:for(;;){if(G==null)return 0;if(ae==null)return G.a=2,0;if(G.l=ae,G.a=0,ce(G.m,ae.data,ae.w,ae.ha),!Hr(G.m,oe,be,ue)){G.a=3;break t}if(G.xb=$c,ae.width=oe[0],ae.height=be[0],!Pr(oe[0],be[0],1,G,null))break t;return 1}return t(G.a!=0),0}(o,x)){if(x=(u=hn(x.width,x.height,E.Oa,E.ba))==0){t:{x=o;a:for(;;){if(x==null){x=0;break t}if(t(x.s.yc!=null),t(x.s.Ya!=null),t(0<x.s.Wb),t((g=x.l)!=null),t(($=g.ma)!=null),x.xb!=0){if(x.ca=$.ba,x.tb=$.tb,t(x.ca!=null),!ni($.Oa,g,oo)){x.a=2;break a}if(!Dn(x,g.width)||g.da)break a;if((g.da||Ze(x.ca.S))&&hr(),11>x.ca.S||(alert("todo:WebPInitConvertARGBToYUV"),x.ca.f.kb.F!=null&&hr()),x.Pb&&0<x.s.ua&&x.s.vb.X==null&&!H(x.s.vb,x.s.Wa.Xa)){x.a=1;break a}x.xb=0}if(!fr(x,x.V,x.Ba,x.c,x.i,g.o,pn))break a;$.Dc=x.Ma,x=1;break t}t(x.a!=0),x=0}x=!x}x&&(u=o.a)}else u=o.a}else{if((o=new ll)==null){E=1;break e}if(o.Fa=$.na,o.P=$.P,o.qc=$.Sa,$r(o,x)){if((u=hn(x.width,x.height,E.Oa,E.ba))==0){if(o.Aa=0,g=E.Oa,t(($=o)!=null),g!=null){if(0<(B=0>(B=g.Md)?0:100<B?255:255*B/100)){for(K=te=0;4>K;++K)12>(pe=$.pb[K]).lc&&(pe.ia=B*yh[0>pe.lc?0:pe.lc]>>3),te|=pe.ia;te&&(alert("todo:VP8InitRandom"),$.ia=1)}$.Ga=g.Id,100<$.Ga?$.Ga=100:0>$.Ga&&($.Ga=0)}(function(G,ae){if(G==null)return 0;if(ae==null)return ia(G,2,"NULL VP8Io parameter in VP8Decode().");if(!G.cb&&!$r(G,ae))return 0;if(t(G.cb),ae.ac==null||ae.ac(ae)){ae.ob&&(G.L=0);var oe=fo[G.L];if(G.L==2?(G.yb=0,G.zb=0):(G.yb=ae.v-oe>>4,G.zb=ae.j-oe>>4,0>G.yb&&(G.yb=0),0>G.zb&&(G.zb=0)),G.Va=ae.o+15+oe>>4,G.Hb=ae.va+15+oe>>4,G.Hb>G.za&&(G.Hb=G.za),G.Va>G.Ub&&(G.Va=G.Ub),0<G.L){var be=G.ed;for(oe=0;4>oe;++oe){var ue;if(G.Qa.Cb){var xe=G.Qa.Lb[oe];G.Qa.Fb||(xe+=be.Tb)}else xe=be.Tb;for(ue=0;1>=ue;++ue){var ve=G.gd[oe][ue],_e=xe;if(be.Pc&&(_e+=be.vd[0],ue&&(_e+=be.od[0])),0<(_e=0>_e?0:63<_e?63:_e)){var ke=_e;0<be.wb&&(ke=4<be.wb?ke>>2:ke>>1)>9-be.wb&&(ke=9-be.wb),1>ke&&(ke=1),ve.dd=ke,ve.tc=2*_e+ke,ve.ld=40<=_e?2:15<=_e?1:0}else ve.tc=0;ve.La=ue}}}oe=0}else ia(G,6,"Frame setup failed"),oe=G.a;if(oe=oe==0){if(oe){G.$c=0,0<G.Aa||(G.Ic=vh);t:{oe=G.Ic,be=4*(ke=G.za);var Ue=32*ke,Ee=ke+1,lt=0<G.L?ke*(0<G.Aa?2:1):0,Me=(G.Aa==2?2:1)*ke;if((ve=be+832+(ue=3*(16*oe+fo[G.L])/2*Ue)+(xe=G.Fa!=null&&0<G.Fa.length?G.Kc.c*G.Kc.i:0))!=ve)oe=0;else{if(ve>G.Vb){if(G.Vb=0,G.Ec=s(ve),G.Fc=0,G.Ec==null){oe=ia(G,1,"no memory during frame initialization.");break t}G.Vb=ve}ve=G.Ec,_e=G.Fc,G.Ac=ve,G.Bc=_e,_e+=be,G.Gd=l(Ue,Ui),G.Hd=0,G.rb=l(Ee+1,Gs),G.sb=1,G.wa=lt?l(lt,ar):null,G.Y=0,G.D.Nb=0,G.D.wa=G.wa,G.D.Y=G.Y,0<G.Aa&&(G.D.Y+=ke),t(!0),G.oc=ve,G.pc=_e,_e+=832,G.ya=l(Me,zs),G.aa=0,G.D.ya=G.ya,G.D.aa=G.aa,G.Aa==2&&(G.D.aa+=ke),G.R=16*ke,G.B=8*ke,ke=(Ue=fo[G.L])*G.R,Ue=Ue/2*G.B,G.sa=ve,G.ta=_e+ke,G.qa=G.sa,G.ra=G.ta+16*oe*G.R+Ue,G.Ha=G.qa,G.Ia=G.ra+8*oe*G.B+Ue,G.$c=0,_e+=ue,G.mb=xe?ve:null,G.nb=xe?_e:null,t(_e+xe<=G.Fc+G.Vb),Gi(G),n(G.Ac,G.Bc,0,be),oe=1}}if(oe){if(ae.ka=0,ae.y=G.sa,ae.O=G.ta,ae.f=G.qa,ae.N=G.ra,ae.ea=G.Ha,ae.Vd=G.Ia,ae.fa=G.R,ae.Rc=G.B,ae.F=null,ae.J=0,!Lc){for(oe=-255;255>=oe;++oe)vc[255+oe]=0>oe?-oe:oe;for(oe=-1020;1020>=oe;++oe)wc[1020+oe]=-128>oe?-128:127<oe?127:oe;for(oe=-112;112>=oe;++oe)kc[112+oe]=-16>oe?-16:15<oe?15:oe;for(oe=-255;510>=oe;++oe)Sc[255+oe]=0>oe?0:255<oe?255:oe;Lc=1}wn=xs,Yn=cl,Cr=Tr,Pt=Wi,Ct=Vi,sr=dl,Qt=Qi,ua=Un,tn=N,ui=z,Ls=eo,ro=m,uc=ee,pc=ne,fc=Bn,mc=ei,hc=Xi,gc=Zi,gr[0]=xl,gr[1]=ul,gr[2]=gl,gr[3]=bl,gr[4]=Gr,gr[5]=yl,gr[6]=zr,gr[7]=vl,gr[8]=Js,gr[9]=ys,kn[0]=ml,kn[1]=fl,kn[2]=Ws,kn[3]=Ji,kn[4]=Fn,kn[5]=Vs,kn[6]=hl,an[0]=kl,an[1]=pl,an[2]=On,an[3]=wl,an[4]=Xs,an[5]=Ys,an[6]=Yi,oe=1}else oe=0}oe&&(oe=function(vt,pa){for(vt.M=0;vt.M<vt.Va;++vt.M){var dt,Ie=vt.Jc[vt.M&vt.Xb],Ae=vt.m,ea=vt;for(dt=0;dt<ea.za;++dt){var st=Ae,wt=ea,Ft=wt.Ac,va=wt.Bc+4*dt,Ca=wt.zc,Wt=wt.ya[wt.aa+dt];if(wt.Qa.Bb?Wt.$b=he(st,wt.Pa.jb[0])?2+he(st,wt.Pa.jb[2]):he(st,wt.Pa.jb[1]):Wt.$b=0,wt.kc&&(Wt.Ad=he(st,wt.Bd)),Wt.Za=!he(st,145)+0,Wt.Za){var Pa=Wt.Ob,qa=0;for(wt=0;4>wt;++wt){var fa,Lt=Ca[0+wt];for(fa=0;4>fa;++fa){Lt=sh[Ft[va+fa]][Lt];for(var Nt=Nc[he(st,Lt[0])];0<Nt;)Nt=Nc[2*Nt+he(st,Lt[Nt])];Lt=-Nt,Ft[va+fa]=Lt}r(Pa,qa,Ft,va,4),qa+=4,Ca[0+wt]=Lt}}else Lt=he(st,156)?he(st,128)?1:3:he(st,163)?2:0,Wt.Ob[0]=Lt,n(Ft,va,Lt,4),n(Ca,0,Lt,4);Wt.Dd=he(st,142)?he(st,114)?he(st,183)?1:3:2:0}if(ea.m.Ka)return ia(vt,7,"Premature end-of-partition0 encountered.");for(;vt.ja<vt.za;++vt.ja){if(ea=Ie,st=(Ae=vt).rb[Ae.sb-1],Ft=Ae.rb[Ae.sb+Ae.ja],dt=Ae.ya[Ae.aa+Ae.ja],va=Ae.kc?dt.Ad:0)st.la=Ft.la=0,dt.Za||(st.Na=Ft.Na=0),dt.Hc=0,dt.Gc=0,dt.ia=0;else{var Vt,$t;if(st=Ft,Ft=ea,va=Ae.Pa.Xc,Ca=Ae.ya[Ae.aa+Ae.ja],Wt=Ae.pb[Ca.$b],wt=Ca.ad,Pa=0,qa=Ae.rb[Ae.sb-1],Lt=fa=0,n(wt,Pa,0,384),Ca.Za)var wa=0,br=va[3];else{Nt=s(16);var ta=st.Na+qa.Na;if(ta=fi(Ft,va[1],ta,Wt.Eb,0,Nt,0),st.Na=qa.Na=(0<ta)+0,1<ta)wn(Nt,0,wt,Pa);else{var Ia=Nt[0]+3>>3;for(Nt=0;256>Nt;Nt+=16)wt[Pa+Nt]=Ia}wa=1,br=va[0]}var qt=15&st.la,ma=15&qa.la;for(Nt=0;4>Nt;++Nt){var Ga=1&ma;for(Ia=$t=0;4>Ia;++Ia)qt=qt>>1|(Ga=(ta=fi(Ft,br,ta=Ga+(1&qt),Wt.Sc,wa,wt,Pa))>wa)<<7,$t=$t<<2|(3<ta?3:1<ta?2:wt[Pa+0]!=0),Pa+=16;qt>>=4,ma=ma>>1|Ga<<7,fa=(fa<<8|$t)>>>0}for(br=qt,wa=ma>>4,Vt=0;4>Vt;Vt+=2){for($t=0,qt=st.la>>4+Vt,ma=qa.la>>4+Vt,Nt=0;2>Nt;++Nt){for(Ga=1&ma,Ia=0;2>Ia;++Ia)ta=Ga+(1&qt),qt=qt>>1|(Ga=0<(ta=fi(Ft,va[2],ta,Wt.Qc,0,wt,Pa)))<<3,$t=$t<<2|(3<ta?3:1<ta?2:wt[Pa+0]!=0),Pa+=16;qt>>=2,ma=ma>>1|Ga<<5}Lt|=$t<<4*Vt,br|=qt<<4<<Vt,wa|=(240&ma)<<Vt}st.la=br,qa.la=wa,Ca.Hc=fa,Ca.Gc=Lt,Ca.ia=43690&Lt?0:Wt.ia,va=!(fa|Lt)}if(0<Ae.L&&(Ae.wa[Ae.Y+Ae.ja]=Ae.gd[dt.$b][dt.Za],Ae.wa[Ae.Y+Ae.ja].La|=!va),ea.Ka)return ia(vt,7,"Premature end-of-file encountered.")}if(Gi(vt),Ae=pa,ea=1,dt=(Ie=vt).D,st=0<Ie.L&&Ie.M>=Ie.zb&&Ie.M<=Ie.Va,Ie.Aa==0)t:{if(dt.M=Ie.M,dt.uc=st,nr(Ie,dt),ea=1,dt=($t=Ie.D).Nb,st=(Lt=fo[Ie.L])*Ie.R,Ft=Lt/2*Ie.B,Nt=16*dt*Ie.R,Ia=8*dt*Ie.B,va=Ie.sa,Ca=Ie.ta-st+Nt,Wt=Ie.qa,wt=Ie.ra-Ft+Ia,Pa=Ie.Ha,qa=Ie.Ia-Ft+Ia,ma=(qt=$t.M)==0,fa=qt>=Ie.Va-1,Ie.Aa==2&&nr(Ie,$t),$t.uc)for(Ga=(ta=Ie).D.M,t(ta.D.uc),$t=ta.yb;$t<ta.Hb;++$t){wa=$t,br=Ga;var Ma=(za=(ka=ta).D).Nb;Vt=ka.R;var za=za.wa[za.Y+wa],Wa=ka.sa,Da=ka.ta+16*Ma*Vt+16*wa,Va=za.dd,Rt=za.tc;if(Rt!=0)if(t(3<=Rt),ka.L==1)0<wa&&mc(Wa,Da,Vt,Rt+4),za.La&&gc(Wa,Da,Vt,Rt),0<br&&fc(Wa,Da,Vt,Rt+4),za.La&&hc(Wa,Da,Vt,Rt);else{var Ja=ka.B,xr=ka.qa,Xn=ka.ra+8*Ma*Ja+8*wa,rn=ka.Ha,ka=ka.Ia+8*Ma*Ja+8*wa;Ma=za.ld,0<wa&&(ua(Wa,Da,Vt,Rt+4,Va,Ma),ui(xr,Xn,rn,ka,Ja,Rt+4,Va,Ma)),za.La&&(ro(Wa,Da,Vt,Rt,Va,Ma),pc(xr,Xn,rn,ka,Ja,Rt,Va,Ma)),0<br&&(Qt(Wa,Da,Vt,Rt+4,Va,Ma),tn(xr,Xn,rn,ka,Ja,Rt+4,Va,Ma)),za.La&&(Ls(Wa,Da,Vt,Rt,Va,Ma),uc(xr,Xn,rn,ka,Ja,Rt,Va,Ma))}}if(Ie.ia&&alert("todo:DitherRow"),Ae.put!=null){if($t=16*qt,qt=16*(qt+1),ma?(Ae.y=Ie.sa,Ae.O=Ie.ta+Nt,Ae.f=Ie.qa,Ae.N=Ie.ra+Ia,Ae.ea=Ie.Ha,Ae.W=Ie.Ia+Ia):($t-=Lt,Ae.y=va,Ae.O=Ca,Ae.f=Wt,Ae.N=wt,Ae.ea=Pa,Ae.W=qa),fa||(qt-=Lt),qt>Ae.o&&(qt=Ae.o),Ae.F=null,Ae.J=null,Ie.Fa!=null&&0<Ie.Fa.length&&$t<qt&&(Ae.J=Dt(Ie,Ae,$t,qt-$t),Ae.F=Ie.mb,Ae.F==null&&Ae.F.length==0)){ea=ia(Ie,3,"Could not decode alpha data.");break t}$t<Ae.j&&(Lt=Ae.j-$t,$t=Ae.j,t(!(1&Lt)),Ae.O+=Ie.R*Lt,Ae.N+=Ie.B*(Lt>>1),Ae.W+=Ie.B*(Lt>>1),Ae.F!=null&&(Ae.J+=Ae.width*Lt)),$t<qt&&(Ae.O+=Ae.v,Ae.N+=Ae.v>>1,Ae.W+=Ae.v>>1,Ae.F!=null&&(Ae.J+=Ae.v),Ae.ka=$t-Ae.j,Ae.U=Ae.va-Ae.v,Ae.T=qt-$t,ea=Ae.put(Ae))}dt+1!=Ie.Ic||fa||(r(Ie.sa,Ie.ta-st,va,Ca+16*Ie.R,st),r(Ie.qa,Ie.ra-Ft,Wt,wt+8*Ie.B,Ft),r(Ie.Ha,Ie.Ia-Ft,Pa,qa+8*Ie.B,Ft))}if(!ea)return ia(vt,6,"Output aborted.")}return 1}(G,ae)),ae.bc!=null&&ae.bc(ae),oe&=1}return oe?(G.cb=0,oe):0})(o,x)||(u=o.a)}}else u=o.a}u==0&&E.Oa!=null&&E.Oa.fd&&(u=si(E.ba))}E=u}T=E!=0?null:11>T?R.f.RGBA.eb:R.f.kb.y}else T=null;return T};var Ic=[3,4,3,4,4,2,2,4,4,4,2,1,1]};function c(q,J){for(var P="",C=0;C<4;C++)P+=String.fromCharCode(q[J++]);return P}function f(q,J){return q[J+0]|q[J+1]<<8}function h(q,J){return(q[J+0]|q[J+1]<<8|q[J+2]<<16)>>>0}function y(q,J){return(q[J+0]|q[J+1]<<8|q[J+2]<<16|q[J+3]<<24)>>>0}new d;var p=[0],w=[0],b=[],_=new d,S=e,A=function(q,J){var P={},C=0,M=!1,D=0,Q=0;if(P.frames=[],!function(v,O){for(var V=0;V<4;V++)if(v[O+V]!="RIFF".charCodeAt(V))return!0;return!1}(q,J)){for(y(q,J+=4),J+=8;J<q.length;){var le=c(q,J),se=y(q,J+=4);J+=4;var X=se+(1&se);switch(le){case"VP8 ":case"VP8L":P.frames[C]===void 0&&(P.frames[C]={}),(re=P.frames[C]).src_off=M?Q:J-8,re.src_size=D+se+8,C++,M&&(M=!1,D=0,Q=0);break;case"VP8X":(re=P.header={}).feature_flags=q[J];var ce=J+4;re.canvas_width=1+h(q,ce),ce+=3,re.canvas_height=1+h(q,ce),ce+=3;break;case"ALPH":M=!0,D=X+8,Q=J-8;break;case"ANIM":(re=P.header).bgcolor=y(q,J),ce=J+4,re.loop_count=f(q,ce),ce+=2;break;case"ANMF":var me,re;(re=P.frames[C]={}).offset_x=2*h(q,J),J+=3,re.offset_y=2*h(q,J),J+=3,re.width=1+h(q,J),J+=3,re.height=1+h(q,J),J+=3,re.duration=h(q,J),J+=3,me=q[J++],re.dispose=1&me,re.blend=me>>1&1}le!="ANMF"&&(J+=X)}return P}}(S,0);A.response=S,A.rgbaoutput=!0,A.dataurl=!1;var L=A.header?A.header:null,k=A.frames?A.frames:null;if(L){L.loop_counter=L.loop_count,p=[L.canvas_height],w=[L.canvas_width];for(var I=0;I<k.length&&k[I].blend!=0;I++);}var j=k[0],W=_.WebPDecodeRGBA(S,j.src_off,j.src_size,w,p);j.rgba=W,j.imgwidth=w[0],j.imgheight=p[0];for(var F=0;F<w[0]*p[0]*4;F++)b[F]=W[F];return this.width=w,this.height=p,this.data=b,this}(function(e){var t,a,r,n,s,l,i,d,c,f=function(v){return v=v||{},this.isStrokeTransparent=v.isStrokeTransparent||!1,this.strokeOpacity=v.strokeOpacity||1,this.strokeStyle=v.strokeStyle||"#000000",this.fillStyle=v.fillStyle||"#000000",this.isFillTransparent=v.isFillTransparent||!1,this.fillOpacity=v.fillOpacity||1,this.font=v.font||"10px sans-serif",this.textBaseline=v.textBaseline||"alphabetic",this.textAlign=v.textAlign||"left",this.lineWidth=v.lineWidth||1,this.lineJoin=v.lineJoin||"miter",this.lineCap=v.lineCap||"butt",this.path=v.path||[],this.transform=v.transform!==void 0?v.transform.clone():new d,this.globalCompositeOperation=v.globalCompositeOperation||"normal",this.globalAlpha=v.globalAlpha||1,this.clip_path=v.clip_path||[],this.currentPoint=v.currentPoint||new l,this.miterLimit=v.miterLimit||10,this.lastPoint=v.lastPoint||new l,this.lineDashOffset=v.lineDashOffset||0,this.lineDash=v.lineDash||[],this.margin=v.margin||[0,0,0,0],this.prevPageLastElemOffset=v.prevPageLastElemOffset||0,this.ignoreClearRect=typeof v.ignoreClearRect!="boolean"||v.ignoreClearRect,this};e.events.push(["initialized",function(){this.context2d=new h(this),t=this.internal.f2,a=this.internal.getCoordinateString,r=this.internal.getVerticalCoordinateString,n=this.internal.getHorizontalCoordinate,s=this.internal.getVerticalCoordinate,l=this.internal.Point,i=this.internal.Rectangle,d=this.internal.Matrix,c=new f}]);var h=function(v){Object.defineProperty(this,"canvas",{get:function(){return{parentNode:!1,style:!1}}});var O=v;Object.defineProperty(this,"pdf",{get:function(){return O}});var V=!1;Object.defineProperty(this,"pageWrapXEnabled",{get:function(){return V},set:function(H){V=!!H}});var Y=!1;Object.defineProperty(this,"pageWrapYEnabled",{get:function(){return Y},set:function(H){Y=!!H}});var U=0;Object.defineProperty(this,"posX",{get:function(){return U},set:function(H){isNaN(H)||(U=H)}});var Z=0;Object.defineProperty(this,"posY",{get:function(){return Z},set:function(H){isNaN(H)||(Z=H)}}),Object.defineProperty(this,"margin",{get:function(){return c.margin},set:function(H){var $e;typeof H=="number"?$e=[H,H,H,H]:(($e=new Array(4))[0]=H[0],$e[1]=H.length>=2?H[1]:$e[0],$e[2]=H.length>=3?H[2]:$e[0],$e[3]=H.length>=4?H[3]:$e[1]),c.margin=$e}});var de=!1;Object.defineProperty(this,"autoPaging",{get:function(){return de},set:function(H){de=H}});var ie=0;Object.defineProperty(this,"lastBreak",{get:function(){return ie},set:function(H){ie=H}});var he=[];Object.defineProperty(this,"pageBreaks",{get:function(){return he},set:function(H){he=H}}),Object.defineProperty(this,"ctx",{get:function(){return c},set:function(H){H instanceof f&&(c=H)}}),Object.defineProperty(this,"path",{get:function(){return c.path},set:function(H){c.path=H}});var Se=[];Object.defineProperty(this,"ctxStack",{get:function(){return Se},set:function(H){Se=H}}),Object.defineProperty(this,"fillStyle",{get:function(){return this.ctx.fillStyle},set:function(H){var $e;$e=y(H),this.ctx.fillStyle=$e.style,this.ctx.isFillTransparent=$e.a===0,this.ctx.fillOpacity=$e.a,this.pdf.setFillColor($e.r,$e.g,$e.b,{a:$e.a}),this.pdf.setTextColor($e.r,$e.g,$e.b,{a:$e.a})}}),Object.defineProperty(this,"strokeStyle",{get:function(){return this.ctx.strokeStyle},set:function(H){var $e=y(H);this.ctx.strokeStyle=$e.style,this.ctx.isStrokeTransparent=$e.a===0,this.ctx.strokeOpacity=$e.a,$e.a===0?this.pdf.setDrawColor(255,255,255):($e.a,this.pdf.setDrawColor($e.r,$e.g,$e.b))}}),Object.defineProperty(this,"lineCap",{get:function(){return this.ctx.lineCap},set:function(H){["butt","round","square"].indexOf(H)!==-1&&(this.ctx.lineCap=H,this.pdf.setLineCap(H))}}),Object.defineProperty(this,"lineWidth",{get:function(){return this.ctx.lineWidth},set:function(H){isNaN(H)||(this.ctx.lineWidth=H,this.pdf.setLineWidth(H))}}),Object.defineProperty(this,"lineJoin",{get:function(){return this.ctx.lineJoin},set:function(H){["bevel","round","miter"].indexOf(H)!==-1&&(this.ctx.lineJoin=H,this.pdf.setLineJoin(H))}}),Object.defineProperty(this,"miterLimit",{get:function(){return this.ctx.miterLimit},set:function(H){isNaN(H)||(this.ctx.miterLimit=H,this.pdf.setMiterLimit(H))}}),Object.defineProperty(this,"textBaseline",{get:function(){return this.ctx.textBaseline},set:function(H){this.ctx.textBaseline=H}}),Object.defineProperty(this,"textAlign",{get:function(){return this.ctx.textAlign},set:function(H){["right","end","center","left","start"].indexOf(H)!==-1&&(this.ctx.textAlign=H)}});var Pe=null,Ne=null,Be=null;Object.defineProperty(this,"fontFaces",{get:function(){return Be},set:function(H){Pe=null,Ne=null,Be=H}}),Object.defineProperty(this,"font",{get:function(){return this.ctx.font},set:function(H){var $e;if(this.ctx.font=H,($e=/^\s*(?=(?:(?:[-a-z]+\s*){0,2}(italic|oblique))?)(?=(?:(?:[-a-z]+\s*){0,2}(small-caps))?)(?=(?:(?:[-a-z]+\s*){0,2}(bold(?:er)?|lighter|[1-9]00))?)(?:(?:normal|\1|\2|\3)\s*){0,3}((?:xx?-)?(?:small|large)|medium|smaller|larger|[.\d]+(?:\%|in|[cem]m|ex|p[ctx]))(?:\s*\/\s*(normal|[.\d]+(?:\%|in|[cem]m|ex|p[ctx])))?\s*([-_,\"\'\sa-z0-9]+?)\s*$/i.exec(H))!==null){var ct=$e[1];$e[2];var Ve=$e[3],Le=$e[4];$e[5];var Je=$e[6],je=/^([.\d]+)((?:%|in|[cem]m|ex|p[ctx]))$/i.exec(Le)[2];Le=Math.floor(je==="px"?parseFloat(Le)*this.pdf.internal.scaleFactor:je==="em"?parseFloat(Le)*this.pdf.getFontSize():parseFloat(Le)*this.pdf.internal.scaleFactor),this.pdf.setFontSize(Le);var We=function(Ke){var Xt,kt,ut=[],pt=Ke.trim();if(pt==="")return hd;if(pt in jp)return[jp[pt]];for(;pt!=="";){switch(kt=null,Xt=(pt=qp(pt)).charAt(0)){case'"':case"'":kt=pv(pt.substring(1),Xt);break;default:kt=fv(pt)}if(kt===null||(ut.push(kt[0]),(pt=qp(kt[1]))!==""&&pt.charAt(0)!==","))return hd;pt=pt.replace(/^,/,"")}return ut}(Je);if(this.fontFaces){var Ge=function(Ke,Xt){var kt=Ke.getFontList(),ut=JSON.stringify(kt);if(Pe===null||Ne!==ut){var pt=function(Ut){var ze=[];return Object.keys(Ut).forEach(function(It){Ut[It].forEach(function(Ze){var nt=null;switch(Ze){case"bold":nt={family:It,weight:"bold"};break;case"italic":nt={family:It,style:"italic"};break;case"bolditalic":nt={family:It,weight:"bold",style:"italic"};break;case"":case"normal":nt={family:It}}nt!==null&&(nt.ref={name:It,style:Ze},ze.push(nt))})}),ze}(kt);Pe=function(Ut){for(var ze={},It=0;It<Ut.length;++It){var Ze=md(Ut[It]),nt=Ze.family,Ht=Ze.stretch,ft=Ze.style,Ye=Ze.weight;ze[nt]=ze[nt]||{},ze[nt][Ht]=ze[nt][Ht]||{},ze[nt][Ht][ft]=ze[nt][Ht][ft]||{},ze[nt][Ht][ft][Ye]=Ze}return ze}(pt.concat(Xt)),Ne=ut}return Pe}(this.pdf,this.fontFaces),_t=We.map(function(Ke){return{family:Ke,stretch:"normal",weight:Ve,style:ct}}),bt=function(Ke,Xt,kt){for(var ut=(kt=kt||{}).defaultFontFamily||"times",pt=Object.assign({},uv,kt.genericFontFamilies||{}),Ut=null,ze=null,It=0;It<Xt.length;++It)if(pt[(Ut=md(Xt[It])).family]&&(Ut.family=pt[Ut.family]),Ke.hasOwnProperty(Ut.family)){ze=Ke[Ut.family];break}if(!(ze=ze||Ke[ut]))throw new Error("Could not find a font-family for the rule '"+Cp(Ut)+"' and default family '"+ut+"'.");if(ze=function(Ze,nt){if(nt[Ze])return nt[Ze];var Ht=Od[Ze],ft=Ht<=Od.normal?-1:1,Ye=Ep(nt,Om,Ht,ft);if(!Ye)throw new Error("Could not find a matching font-stretch value for "+Ze);return Ye}(Ut.stretch,ze),ze=function(Ze,nt){if(nt[Ze])return nt[Ze];for(var Ht=Fm[Ze],ft=0;ft<Ht.length;++ft)if(nt[Ht[ft]])return nt[Ht[ft]];throw new Error("Could not find a matching font-style for "+Ze)}(Ut.style,ze),!(ze=function(Ze,nt){if(nt[Ze])return nt[Ze];if(Ze===400&&nt[500])return nt[500];if(Ze===500&&nt[400])return nt[400];var Ht=cv[Ze],ft=Ep(nt,Bm,Ht,Ze<400?-1:1);if(!ft)throw new Error("Could not find a matching font-weight for value "+Ze);return ft}(Ut.weight,ze)))throw new Error("Failed to resolve a font for the rule '"+Cp(Ut)+"'.");return ze}(Ge,_t);this.pdf.setFont(bt.ref.name,bt.ref.style)}else{var rt="";(Ve==="bold"||parseInt(Ve,10)>=700||ct==="bold")&&(rt="bold"),ct==="italic"&&(rt+="italic"),rt.length===0&&(rt="normal");for(var yt="",xt={arial:"Helvetica",Arial:"Helvetica",verdana:"Helvetica",Verdana:"Helvetica",helvetica:"Helvetica",Helvetica:"Helvetica","sans-serif":"Helvetica",fixed:"Courier",monospace:"Courier",terminal:"Courier",cursive:"Times",fantasy:"Times",serif:"Times"},De=0;De<We.length;De++){if(this.pdf.internal.getFont(We[De],rt,{noFallback:!0,disableWarning:!0})!==void 0){yt=We[De];break}if(rt==="bolditalic"&&this.pdf.internal.getFont(We[De],"bold",{noFallback:!0,disableWarning:!0})!==void 0)yt=We[De],rt="bold";else if(this.pdf.internal.getFont(We[De],"normal",{noFallback:!0,disableWarning:!0})!==void 0){yt=We[De],rt="normal";break}}if(yt===""){for(var it=0;it<We.length;it++)if(xt[We[it]]){yt=xt[We[it]];break}}yt=yt===""?"Times":yt,this.pdf.setFont(yt,rt)}}}}),Object.defineProperty(this,"globalCompositeOperation",{get:function(){return this.ctx.globalCompositeOperation},set:function(H){this.ctx.globalCompositeOperation=H}}),Object.defineProperty(this,"globalAlpha",{get:function(){return this.ctx.globalAlpha},set:function(H){this.ctx.globalAlpha=H}}),Object.defineProperty(this,"lineDashOffset",{get:function(){return this.ctx.lineDashOffset},set:function(H){this.ctx.lineDashOffset=H,re.call(this)}}),Object.defineProperty(this,"lineDash",{get:function(){return this.ctx.lineDash},set:function(H){this.ctx.lineDash=H,re.call(this)}}),Object.defineProperty(this,"ignoreClearRect",{get:function(){return this.ctx.ignoreClearRect},set:function(H){this.ctx.ignoreClearRect=!!H}})};h.prototype.setLineDash=function(v){this.lineDash=v},h.prototype.getLineDash=function(){return this.lineDash.length%2?this.lineDash.concat(this.lineDash):this.lineDash.slice()},h.prototype.fill=function(){k.call(this,"fill",!1)},h.prototype.stroke=function(){k.call(this,"stroke",!1)},h.prototype.beginPath=function(){this.path=[{type:"begin"}]},h.prototype.moveTo=function(v,O){if(isNaN(v)||isNaN(O))throw Mt.error("jsPDF.context2d.moveTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.moveTo");var V=this.ctx.transform.applyToPoint(new l(v,O));this.path.push({type:"mt",x:V.x,y:V.y}),this.ctx.lastPoint=new l(v,O)},h.prototype.closePath=function(){var v=new l(0,0),O=0;for(O=this.path.length-1;O!==-1;O--)if(this.path[O].type==="begin"&&jt(this.path[O+1])==="object"&&typeof this.path[O+1].x=="number"){v=new l(this.path[O+1].x,this.path[O+1].y);break}this.path.push({type:"close"}),this.ctx.lastPoint=new l(v.x,v.y)},h.prototype.lineTo=function(v,O){if(isNaN(v)||isNaN(O))throw Mt.error("jsPDF.context2d.lineTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.lineTo");var V=this.ctx.transform.applyToPoint(new l(v,O));this.path.push({type:"lt",x:V.x,y:V.y}),this.ctx.lastPoint=new l(V.x,V.y)},h.prototype.clip=function(){this.ctx.clip_path=JSON.parse(JSON.stringify(this.path)),k.call(this,null,!0)},h.prototype.quadraticCurveTo=function(v,O,V,Y){if(isNaN(V)||isNaN(Y)||isNaN(v)||isNaN(O))throw Mt.error("jsPDF.context2d.quadraticCurveTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.quadraticCurveTo");var U=this.ctx.transform.applyToPoint(new l(V,Y)),Z=this.ctx.transform.applyToPoint(new l(v,O));this.path.push({type:"qct",x1:Z.x,y1:Z.y,x:U.x,y:U.y}),this.ctx.lastPoint=new l(U.x,U.y)},h.prototype.bezierCurveTo=function(v,O,V,Y,U,Z){if(isNaN(U)||isNaN(Z)||isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y))throw Mt.error("jsPDF.context2d.bezierCurveTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.bezierCurveTo");var de=this.ctx.transform.applyToPoint(new l(U,Z)),ie=this.ctx.transform.applyToPoint(new l(v,O)),he=this.ctx.transform.applyToPoint(new l(V,Y));this.path.push({type:"bct",x1:ie.x,y1:ie.y,x2:he.x,y2:he.y,x:de.x,y:de.y}),this.ctx.lastPoint=new l(de.x,de.y)},h.prototype.arc=function(v,O,V,Y,U,Z){if(isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y)||isNaN(U))throw Mt.error("jsPDF.context2d.arc: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.arc");if(Z=!!Z,!this.ctx.transform.isIdentity){var de=this.ctx.transform.applyToPoint(new l(v,O));v=de.x,O=de.y;var ie=this.ctx.transform.applyToPoint(new l(0,V)),he=this.ctx.transform.applyToPoint(new l(0,0));V=Math.sqrt(Math.pow(ie.x-he.x,2)+Math.pow(ie.y-he.y,2))}Math.abs(U-Y)>=2*Math.PI&&(Y=0,U=2*Math.PI),this.path.push({type:"arc",x:v,y:O,radius:V,startAngle:Y,endAngle:U,counterclockwise:Z})},h.prototype.arcTo=function(v,O,V,Y,U){throw new Error("arcTo not implemented.")},h.prototype.rect=function(v,O,V,Y){if(isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y))throw Mt.error("jsPDF.context2d.rect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.rect");this.moveTo(v,O),this.lineTo(v+V,O),this.lineTo(v+V,O+Y),this.lineTo(v,O+Y),this.lineTo(v,O),this.lineTo(v+V,O),this.lineTo(v,O)},h.prototype.fillRect=function(v,O,V,Y){if(isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y))throw Mt.error("jsPDF.context2d.fillRect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.fillRect");if(!p.call(this)){var U={};this.lineCap!=="butt"&&(U.lineCap=this.lineCap,this.lineCap="butt"),this.lineJoin!=="miter"&&(U.lineJoin=this.lineJoin,this.lineJoin="miter"),this.beginPath(),this.rect(v,O,V,Y),this.fill(),U.hasOwnProperty("lineCap")&&(this.lineCap=U.lineCap),U.hasOwnProperty("lineJoin")&&(this.lineJoin=U.lineJoin)}},h.prototype.strokeRect=function(v,O,V,Y){if(isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y))throw Mt.error("jsPDF.context2d.strokeRect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.strokeRect");w.call(this)||(this.beginPath(),this.rect(v,O,V,Y),this.stroke())},h.prototype.clearRect=function(v,O,V,Y){if(isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y))throw Mt.error("jsPDF.context2d.clearRect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.clearRect");this.ignoreClearRect||(this.fillStyle="#ffffff",this.fillRect(v,O,V,Y))},h.prototype.save=function(v){v=typeof v!="boolean"||v;for(var O=this.pdf.internal.getCurrentPageInfo().pageNumber,V=0;V<this.pdf.internal.getNumberOfPages();V++)this.pdf.setPage(V+1),this.pdf.internal.out("q");if(this.pdf.setPage(O),v){this.ctx.fontSize=this.pdf.internal.getFontSize();var Y=new f(this.ctx);this.ctxStack.push(this.ctx),this.ctx=Y}},h.prototype.restore=function(v){v=typeof v!="boolean"||v;for(var O=this.pdf.internal.getCurrentPageInfo().pageNumber,V=0;V<this.pdf.internal.getNumberOfPages();V++)this.pdf.setPage(V+1),this.pdf.internal.out("Q");this.pdf.setPage(O),v&&this.ctxStack.length!==0&&(this.ctx=this.ctxStack.pop(),this.fillStyle=this.ctx.fillStyle,this.strokeStyle=this.ctx.strokeStyle,this.font=this.ctx.font,this.lineCap=this.ctx.lineCap,this.lineWidth=this.ctx.lineWidth,this.lineJoin=this.ctx.lineJoin,this.lineDash=this.ctx.lineDash,this.lineDashOffset=this.ctx.lineDashOffset)},h.prototype.toDataURL=function(){throw new Error("toDataUrl not implemented.")};var y=function(v){var O,V,Y,U;if(v.isCanvasGradient===!0&&(v=v.getColor()),!v)return{r:0,g:0,b:0,a:0,style:v};if(/transparent|rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*0+\s*\)/.test(v))O=0,V=0,Y=0,U=0;else{var Z=/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/.exec(v);if(Z!==null)O=parseInt(Z[1]),V=parseInt(Z[2]),Y=parseInt(Z[3]),U=1;else if((Z=/rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)/.exec(v))!==null)O=parseInt(Z[1]),V=parseInt(Z[2]),Y=parseInt(Z[3]),U=parseFloat(Z[4]);else{if(U=1,typeof v=="string"&&v.charAt(0)!=="#"){var de=new jm(v);v=de.ok?de.toHex():"#000000"}v.length===4?(O=v.substring(1,2),O+=O,V=v.substring(2,3),V+=V,Y=v.substring(3,4),Y+=Y):(O=v.substring(1,3),V=v.substring(3,5),Y=v.substring(5,7)),O=parseInt(O,16),V=parseInt(V,16),Y=parseInt(Y,16)}}return{r:O,g:V,b:Y,a:U,style:v}},p=function(){return this.ctx.isFillTransparent||this.globalAlpha==0},w=function(){return!!(this.ctx.isStrokeTransparent||this.globalAlpha==0)};h.prototype.fillText=function(v,O,V,Y){if(isNaN(O)||isNaN(V)||typeof v!="string")throw Mt.error("jsPDF.context2d.fillText: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.fillText");if(Y=isNaN(Y)?void 0:Y,!p.call(this)){var U=X(this.ctx.transform.rotation),Z=this.ctx.transform.scaleX;C.call(this,{text:v,x:O,y:V,scale:Z,angle:U,align:this.textAlign,maxWidth:Y})}},h.prototype.strokeText=function(v,O,V,Y){if(isNaN(O)||isNaN(V)||typeof v!="string")throw Mt.error("jsPDF.context2d.strokeText: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.strokeText");if(!w.call(this)){Y=isNaN(Y)?void 0:Y;var U=X(this.ctx.transform.rotation),Z=this.ctx.transform.scaleX;C.call(this,{text:v,x:O,y:V,scale:Z,renderingMode:"stroke",angle:U,align:this.textAlign,maxWidth:Y})}},h.prototype.measureText=function(v){if(typeof v!="string")throw Mt.error("jsPDF.context2d.measureText: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.measureText");var O=this.pdf,V=this.pdf.internal.scaleFactor,Y=O.internal.getFontSize(),U=O.getStringUnitWidth(v)*Y/O.internal.scaleFactor;return new function(Z){var de=(Z=Z||{}).width||0;return Object.defineProperty(this,"width",{get:function(){return de}}),this}({width:U*=Math.round(96*V/72*1e4)/1e4})},h.prototype.scale=function(v,O){if(isNaN(v)||isNaN(O))throw Mt.error("jsPDF.context2d.scale: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.scale");var V=new d(v,0,0,O,0,0);this.ctx.transform=this.ctx.transform.multiply(V)},h.prototype.rotate=function(v){if(isNaN(v))throw Mt.error("jsPDF.context2d.rotate: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.rotate");var O=new d(Math.cos(v),Math.sin(v),-Math.sin(v),Math.cos(v),0,0);this.ctx.transform=this.ctx.transform.multiply(O)},h.prototype.translate=function(v,O){if(isNaN(v)||isNaN(O))throw Mt.error("jsPDF.context2d.translate: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.translate");var V=new d(1,0,0,1,v,O);this.ctx.transform=this.ctx.transform.multiply(V)},h.prototype.transform=function(v,O,V,Y,U,Z){if(isNaN(v)||isNaN(O)||isNaN(V)||isNaN(Y)||isNaN(U)||isNaN(Z))throw Mt.error("jsPDF.context2d.transform: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.transform");var de=new d(v,O,V,Y,U,Z);this.ctx.transform=this.ctx.transform.multiply(de)},h.prototype.setTransform=function(v,O,V,Y,U,Z){v=isNaN(v)?1:v,O=isNaN(O)?0:O,V=isNaN(V)?0:V,Y=isNaN(Y)?1:Y,U=isNaN(U)?0:U,Z=isNaN(Z)?0:Z,this.ctx.transform=new d(v,O,V,Y,U,Z)};var b=function(){return this.margin[0]>0||this.margin[1]>0||this.margin[2]>0||this.margin[3]>0};h.prototype.drawImage=function(v,O,V,Y,U,Z,de,ie,he){var Se=this.pdf.getImageProperties(v),Pe=1,Ne=1,Be=1,H=1;Y!==void 0&&ie!==void 0&&(Be=ie/Y,H=he/U,Pe=Se.width/Y*ie/Y,Ne=Se.height/U*he/U),Z===void 0&&(Z=O,de=V,O=0,V=0),Y!==void 0&&ie===void 0&&(ie=Y,he=U),Y===void 0&&ie===void 0&&(ie=Se.width,he=Se.height);var $e=this.ctx.transform.decompose(),ct=X($e.rotate.shx),Ve=new d,Le=(Ve=(Ve=(Ve=Ve.multiply($e.translate)).multiply($e.skew)).multiply($e.scale)).applyToRectangle(new i(Z-O*Be,de-V*H,Y*Pe,U*Ne));if(this.autoPaging){for(var Je,je=_.call(this,Le),We=[],Ge=0;Ge<je.length;Ge+=1)We.indexOf(je[Ge])===-1&&We.push(je[Ge]);L(We);for(var _t=We[0],bt=We[We.length-1],rt=_t;rt<bt+1;rt++){this.pdf.setPage(rt);var yt=this.pdf.internal.pageSize.width-this.margin[3]-this.margin[1],xt=rt===1?this.posY+this.margin[0]:this.margin[0],De=this.pdf.internal.pageSize.height-this.posY-this.margin[0]-this.margin[2],it=this.pdf.internal.pageSize.height-this.margin[0]-this.margin[2],Ke=rt===1?0:De+(rt-2)*it;if(this.ctx.clip_path.length!==0){var Xt=this.path;Je=JSON.parse(JSON.stringify(this.ctx.clip_path)),this.path=A(Je,this.posX+this.margin[3],-Ke+xt+this.ctx.prevPageLastElemOffset),I.call(this,"fill",!0),this.path=Xt}var kt=JSON.parse(JSON.stringify(Le));kt=A([kt],this.posX+this.margin[3],-Ke+xt+this.ctx.prevPageLastElemOffset)[0];var ut=(rt>_t||rt<bt)&&b.call(this);ut&&(this.pdf.saveGraphicsState(),this.pdf.rect(this.margin[3],this.margin[0],yt,it,null).clip().discardPath()),this.pdf.addImage(v,"JPEG",kt.x,kt.y,kt.w,kt.h,null,null,ct),ut&&this.pdf.restoreGraphicsState()}}else this.pdf.addImage(v,"JPEG",Le.x,Le.y,Le.w,Le.h,null,null,ct)};var _=function(v,O,V){var Y=[];O=O||this.pdf.internal.pageSize.width,V=V||this.pdf.internal.pageSize.height-this.margin[0]-this.margin[2];var U=this.posY+this.ctx.prevPageLastElemOffset;switch(v.type){default:case"mt":case"lt":Y.push(Math.floor((v.y+U)/V)+1);break;case"arc":Y.push(Math.floor((v.y+U-v.radius)/V)+1),Y.push(Math.floor((v.y+U+v.radius)/V)+1);break;case"qct":var Z=ce(this.ctx.lastPoint.x,this.ctx.lastPoint.y,v.x1,v.y1,v.x,v.y);Y.push(Math.floor((Z.y+U)/V)+1),Y.push(Math.floor((Z.y+Z.h+U)/V)+1);break;case"bct":var de=me(this.ctx.lastPoint.x,this.ctx.lastPoint.y,v.x1,v.y1,v.x2,v.y2,v.x,v.y);Y.push(Math.floor((de.y+U)/V)+1),Y.push(Math.floor((de.y+de.h+U)/V)+1);break;case"rect":Y.push(Math.floor((v.y+U)/V)+1),Y.push(Math.floor((v.y+v.h+U)/V)+1)}for(var ie=0;ie<Y.length;ie+=1)for(;this.pdf.internal.getNumberOfPages()<Y[ie];)S.call(this);return Y},S=function(){var v=this.fillStyle,O=this.strokeStyle,V=this.font,Y=this.lineCap,U=this.lineWidth,Z=this.lineJoin;this.pdf.addPage(),this.fillStyle=v,this.strokeStyle=O,this.font=V,this.lineCap=Y,this.lineWidth=U,this.lineJoin=Z},A=function(v,O,V){for(var Y=0;Y<v.length;Y++)switch(v[Y].type){case"bct":v[Y].x2+=O,v[Y].y2+=V;case"qct":v[Y].x1+=O,v[Y].y1+=V;default:v[Y].x+=O,v[Y].y+=V}return v},L=function(v){return v.sort(function(O,V){return O-V})},k=function(v,O){var V=this.fillStyle,Y=this.strokeStyle,U=this.lineCap,Z=this.lineWidth,de=Math.abs(Z*this.ctx.transform.scaleX),ie=this.lineJoin;if(this.autoPaging){for(var he,Se,Pe=JSON.parse(JSON.stringify(this.path)),Ne=JSON.parse(JSON.stringify(this.path)),Be=[],H=0;H<Ne.length;H++)if(Ne[H].x!==void 0)for(var $e=_.call(this,Ne[H]),ct=0;ct<$e.length;ct+=1)Be.indexOf($e[ct])===-1&&Be.push($e[ct]);for(var Ve=0;Ve<Be.length;Ve++)for(;this.pdf.internal.getNumberOfPages()<Be[Ve];)S.call(this);L(Be);for(var Le=Be[0],Je=Be[Be.length-1],je=Le;je<Je+1;je++){this.pdf.setPage(je),this.fillStyle=V,this.strokeStyle=Y,this.lineCap=U,this.lineWidth=de,this.lineJoin=ie;var We=this.pdf.internal.pageSize.width-this.margin[3]-this.margin[1],Ge=je===1?this.posY+this.margin[0]:this.margin[0],_t=this.pdf.internal.pageSize.height-this.posY-this.margin[0]-this.margin[2],bt=this.pdf.internal.pageSize.height-this.margin[0]-this.margin[2],rt=je===1?0:_t+(je-2)*bt;if(this.ctx.clip_path.length!==0){var yt=this.path;he=JSON.parse(JSON.stringify(this.ctx.clip_path)),this.path=A(he,this.posX+this.margin[3],-rt+Ge+this.ctx.prevPageLastElemOffset),I.call(this,v,!0),this.path=yt}if(Se=JSON.parse(JSON.stringify(Pe)),this.path=A(Se,this.posX+this.margin[3],-rt+Ge+this.ctx.prevPageLastElemOffset),O===!1||je===0){var xt=(je>Le||je<Je)&&b.call(this);xt&&(this.pdf.saveGraphicsState(),this.pdf.rect(this.margin[3],this.margin[0],We,bt,null).clip().discardPath()),I.call(this,v,O),xt&&this.pdf.restoreGraphicsState()}this.lineWidth=Z}this.path=Pe}else this.lineWidth=de,I.call(this,v,O),this.lineWidth=Z},I=function(v,O){if((v!=="stroke"||O||!w.call(this))&&(v==="stroke"||O||!p.call(this))){for(var V,Y,U=[],Z=this.path,de=0;de<Z.length;de++){var ie=Z[de];switch(ie.type){case"begin":U.push({begin:!0});break;case"close":U.push({close:!0});break;case"mt":U.push({start:ie,deltas:[],abs:[]});break;case"lt":var he=U.length;if(Z[de-1]&&!isNaN(Z[de-1].x)&&(V=[ie.x-Z[de-1].x,ie.y-Z[de-1].y],he>0)){for(;he>=0;he--)if(U[he-1].close!==!0&&U[he-1].begin!==!0){U[he-1].deltas.push(V),U[he-1].abs.push(ie);break}}break;case"bct":V=[ie.x1-Z[de-1].x,ie.y1-Z[de-1].y,ie.x2-Z[de-1].x,ie.y2-Z[de-1].y,ie.x-Z[de-1].x,ie.y-Z[de-1].y],U[U.length-1].deltas.push(V);break;case"qct":var Se=Z[de-1].x+2/3*(ie.x1-Z[de-1].x),Pe=Z[de-1].y+2/3*(ie.y1-Z[de-1].y),Ne=ie.x+2/3*(ie.x1-ie.x),Be=ie.y+2/3*(ie.y1-ie.y),H=ie.x,$e=ie.y;V=[Se-Z[de-1].x,Pe-Z[de-1].y,Ne-Z[de-1].x,Be-Z[de-1].y,H-Z[de-1].x,$e-Z[de-1].y],U[U.length-1].deltas.push(V);break;case"arc":U.push({deltas:[],abs:[],arc:!0}),Array.isArray(U[U.length-1].abs)&&U[U.length-1].abs.push(ie)}}Y=O?null:v==="stroke"?"stroke":"fill";for(var ct=!1,Ve=0;Ve<U.length;Ve++)if(U[Ve].arc)for(var Le=U[Ve].abs,Je=0;Je<Le.length;Je++){var je=Le[Je];je.type==="arc"?F.call(this,je.x,je.y,je.radius,je.startAngle,je.endAngle,je.counterclockwise,void 0,O,!ct):M.call(this,je.x,je.y),ct=!0}else if(U[Ve].close===!0)this.pdf.internal.out("h"),ct=!1;else if(U[Ve].begin!==!0){var We=U[Ve].start.x,Ge=U[Ve].start.y;D.call(this,U[Ve].deltas,We,Ge),ct=!0}Y&&q.call(this,Y),O&&J.call(this)}},j=function(v){var O=this.pdf.internal.getFontSize()/this.pdf.internal.scaleFactor,V=O*(this.pdf.internal.getLineHeightFactor()-1);switch(this.ctx.textBaseline){case"bottom":return v-V;case"top":return v+O-V;case"hanging":return v+O-2*V;case"middle":return v+O/2-V;default:return v}},W=function(v){return v+this.pdf.internal.getFontSize()/this.pdf.internal.scaleFactor*(this.pdf.internal.getLineHeightFactor()-1)};h.prototype.createLinearGradient=function(){var v=function(){};return v.colorStops=[],v.addColorStop=function(O,V){this.colorStops.push([O,V])},v.getColor=function(){return this.colorStops.length===0?"#000000":this.colorStops[0][1]},v.isCanvasGradient=!0,v},h.prototype.createPattern=function(){return this.createLinearGradient()},h.prototype.createRadialGradient=function(){return this.createLinearGradient()};var F=function(v,O,V,Y,U,Z,de,ie,he){for(var Se=le.call(this,V,Y,U,Z),Pe=0;Pe<Se.length;Pe++){var Ne=Se[Pe];Pe===0&&(he?P.call(this,Ne.x1+v,Ne.y1+O):M.call(this,Ne.x1+v,Ne.y1+O)),Q.call(this,v,O,Ne.x2,Ne.y2,Ne.x3,Ne.y3,Ne.x4,Ne.y4)}ie?J.call(this):q.call(this,de)},q=function(v){switch(v){case"stroke":this.pdf.internal.out("S");break;case"fill":this.pdf.internal.out("f")}},J=function(){this.pdf.clip(),this.pdf.discardPath()},P=function(v,O){this.pdf.internal.out(a(v)+" "+r(O)+" m")},C=function(v){var O;switch(v.align){case"right":case"end":O="right";break;case"center":O="center";break;default:O="left"}var V,Y,U,Z=this.pdf.getTextDimensions(v.text),de=j.call(this,v.y),ie=W.call(this,de)-Z.h,he=this.ctx.transform.applyToPoint(new l(v.x,de));if(this.autoPaging){var Se=this.ctx.transform.decompose(),Pe=new d;Pe=(Pe=(Pe=Pe.multiply(Se.translate)).multiply(Se.skew)).multiply(Se.scale);for(var Ne=this.ctx.transform.applyToRectangle(new i(v.x,de,Z.w,Z.h)),Be=Pe.applyToRectangle(new i(v.x,ie,Z.w,Z.h)),H=_.call(this,Be),$e=[],ct=0;ct<H.length;ct+=1)$e.indexOf(H[ct])===-1&&$e.push(H[ct]);L($e);for(var Ve=$e[0],Le=$e[$e.length-1],Je=Ve;Je<Le+1;Je++){this.pdf.setPage(Je);var je=Je===1?this.posY+this.margin[0]:this.margin[0],We=this.pdf.internal.pageSize.height-this.posY-this.margin[0]-this.margin[2],Ge=this.pdf.internal.pageSize.height-this.margin[2],_t=Ge-this.margin[0],bt=this.pdf.internal.pageSize.width-this.margin[1],rt=bt-this.margin[3],yt=Je===1?0:We+(Je-2)*_t;if(this.ctx.clip_path.length!==0){var xt=this.path;V=JSON.parse(JSON.stringify(this.ctx.clip_path)),this.path=A(V,this.posX+this.margin[3],-1*yt+je),I.call(this,"fill",!0),this.path=xt}var De=A([JSON.parse(JSON.stringify(Be))],this.posX+this.margin[3],-yt+je+this.ctx.prevPageLastElemOffset)[0];v.scale>=.01&&(Y=this.pdf.internal.getFontSize(),this.pdf.setFontSize(Y*v.scale),U=this.lineWidth,this.lineWidth=U*v.scale);var it=this.autoPaging!=="text";if(it||De.y+De.h<=Ge){if(it||De.y>=je&&De.x<=bt){var Ke=it?v.text:this.pdf.splitTextToSize(v.text,v.maxWidth||bt-De.x)[0],Xt=A([JSON.parse(JSON.stringify(Ne))],this.posX+this.margin[3],-yt+je+this.ctx.prevPageLastElemOffset)[0],kt=it&&(Je>Ve||Je<Le)&&b.call(this);kt&&(this.pdf.saveGraphicsState(),this.pdf.rect(this.margin[3],this.margin[0],rt,_t,null).clip().discardPath()),this.pdf.text(Ke,Xt.x,Xt.y,{angle:v.angle,align:O,renderingMode:v.renderingMode}),kt&&this.pdf.restoreGraphicsState()}}else De.y<Ge&&(this.ctx.prevPageLastElemOffset+=Ge-De.y);v.scale>=.01&&(this.pdf.setFontSize(Y),this.lineWidth=U)}}else v.scale>=.01&&(Y=this.pdf.internal.getFontSize(),this.pdf.setFontSize(Y*v.scale),U=this.lineWidth,this.lineWidth=U*v.scale),this.pdf.text(v.text,he.x+this.posX,he.y+this.posY,{angle:v.angle,align:O,renderingMode:v.renderingMode,maxWidth:v.maxWidth}),v.scale>=.01&&(this.pdf.setFontSize(Y),this.lineWidth=U)},M=function(v,O,V,Y){V=V||0,Y=Y||0,this.pdf.internal.out(a(v+V)+" "+r(O+Y)+" l")},D=function(v,O,V){return this.pdf.lines(v,O,V,null,null)},Q=function(v,O,V,Y,U,Z,de,ie){this.pdf.internal.out([t(n(V+v)),t(s(Y+O)),t(n(U+v)),t(s(Z+O)),t(n(de+v)),t(s(ie+O)),"c"].join(" "))},le=function(v,O,V,Y){for(var U=2*Math.PI,Z=Math.PI/2;O>V;)O-=U;var de=Math.abs(V-O);de<U&&Y&&(de=U-de);for(var ie=[],he=Y?-1:1,Se=O;de>1e-5;){var Pe=Se+he*Math.min(de,Z);ie.push(se.call(this,v,Se,Pe)),de-=Math.abs(Pe-Se),Se=Pe}return ie},se=function(v,O,V){var Y=(V-O)/2,U=v*Math.cos(Y),Z=v*Math.sin(Y),de=U,ie=-Z,he=de*de+ie*ie,Se=he+de*U+ie*Z,Pe=4/3*(Math.sqrt(2*he*Se)-Se)/(de*Z-ie*U),Ne=de-Pe*ie,Be=ie+Pe*de,H=Ne,$e=-Be,ct=Y+O,Ve=Math.cos(ct),Le=Math.sin(ct);return{x1:v*Math.cos(O),y1:v*Math.sin(O),x2:Ne*Ve-Be*Le,y2:Ne*Le+Be*Ve,x3:H*Ve-$e*Le,y3:H*Le+$e*Ve,x4:v*Math.cos(V),y4:v*Math.sin(V)}},X=function(v){return 180*v/Math.PI},ce=function(v,O,V,Y,U,Z){var de=v+.5*(V-v),ie=O+.5*(Y-O),he=U+.5*(V-U),Se=Z+.5*(Y-Z),Pe=Math.min(v,U,de,he),Ne=Math.max(v,U,de,he),Be=Math.min(O,Z,ie,Se),H=Math.max(O,Z,ie,Se);return new i(Pe,Be,Ne-Pe,H-Be)},me=function(v,O,V,Y,U,Z,de,ie){var he,Se,Pe,Ne,Be,H,$e,ct,Ve,Le,Je,je,We,Ge,_t=V-v,bt=Y-O,rt=U-V,yt=Z-Y,xt=de-U,De=ie-Z;for(Se=0;Se<41;Se++)Ve=($e=(Pe=v+(he=Se/40)*_t)+he*((Be=V+he*rt)-Pe))+he*(Be+he*(U+he*xt-Be)-$e),Le=(ct=(Ne=O+he*bt)+he*((H=Y+he*yt)-Ne))+he*(H+he*(Z+he*De-H)-ct),Se==0?(Je=Ve,je=Le,We=Ve,Ge=Le):(Je=Math.min(Je,Ve),je=Math.min(je,Le),We=Math.max(We,Ve),Ge=Math.max(Ge,Le));return new i(Math.round(Je),Math.round(je),Math.round(We-Je),Math.round(Ge-je))},re=function(){if(this.prevLineDash||this.ctx.lineDash.length||this.ctx.lineDashOffset){var v,O,V=(v=this.ctx.lineDash,O=this.ctx.lineDashOffset,JSON.stringify({lineDash:v,lineDashOffset:O}));this.prevLineDash!==V&&(this.pdf.setLineDash(this.ctx.lineDash,this.ctx.lineDashOffset),this.prevLineDash=V)}}})(He.API),function(e){var t=function(l){var i,d,c,f,h,y,p,w,b,_;for(d=[],c=0,f=(l+=i="\0\0\0\0".slice(l.length%4||4)).length;f>c;c+=4)(h=(l.charCodeAt(c)<<24)+(l.charCodeAt(c+1)<<16)+(l.charCodeAt(c+2)<<8)+l.charCodeAt(c+3))!==0?(y=(h=((h=((h=((h=(h-(_=h%85))/85)-(b=h%85))/85)-(w=h%85))/85)-(p=h%85))/85)%85,d.push(y+33,p+33,w+33,b+33,_+33)):d.push(122);return function(S,A){for(var L=A;L>0;L--)S.pop()}(d,i.length),String.fromCharCode.apply(String,d)+"~>"},a=function(l){var i,d,c,f,h,y=String,p="length",w=255,b="charCodeAt",_="slice",S="replace";for(l[_](-2),l=l[_](0,-2)[S](/\s/g,"")[S]("z","!!!!!"),c=[],f=0,h=(l+=i="uuuuu"[_](l[p]%5||5))[p];h>f;f+=5)d=52200625*(l[b](f)-33)+614125*(l[b](f+1)-33)+7225*(l[b](f+2)-33)+85*(l[b](f+3)-33)+(l[b](f+4)-33),c.push(w&d>>24,w&d>>16,w&d>>8,w&d);return function(A,L){for(var k=L;k>0;k--)A.pop()}(c,i[p]),y.fromCharCode.apply(y,c)},r=function(l){return l.split("").map(function(i){return("0"+i.charCodeAt().toString(16)).slice(-2)}).join("")+">"},n=function(l){var i=new RegExp(/^([0-9A-Fa-f]{2})+$/);if((l=l.replace(/\s/g,"")).indexOf(">")!==-1&&(l=l.substr(0,l.indexOf(">"))),l.length%2&&(l+="0"),i.test(l)===!1)return"";for(var d="",c=0;c<l.length;c+=2)d+=String.fromCharCode("0x"+(l[c]+l[c+1]));return d},s=function(l){for(var i=new Uint8Array(l.length),d=l.length;d--;)i[d]=l.charCodeAt(d);return(i=Cd(i)).reduce(function(c,f){return c+String.fromCharCode(f)},"")};e.processDataByFilters=function(l,i){var d=0,c=l||"",f=[];for(typeof(i=i||[])=="string"&&(i=[i]),d=0;d<i.length;d+=1)switch(i[d]){case"ASCII85Decode":case"/ASCII85Decode":c=a(c),f.push("/ASCII85Encode");break;case"ASCII85Encode":case"/ASCII85Encode":c=t(c),f.push("/ASCII85Decode");break;case"ASCIIHexDecode":case"/ASCIIHexDecode":c=n(c),f.push("/ASCIIHexEncode");break;case"ASCIIHexEncode":case"/ASCIIHexEncode":c=r(c),f.push("/ASCIIHexDecode");break;case"FlateEncode":case"/FlateEncode":c=s(c),f.push("/FlateDecode");break;default:throw new Error('The filter: "'+i[d]+'" is not implemented')}return{data:c,reverseChain:f.reverse().join(" ")}}}(He.API),function(e){e.loadFile=function(t,a,r){return function(n,s,l){s=s!==!1,l=typeof l=="function"?l:function(){};var i=void 0;try{i=function(d,c,f){var h=new XMLHttpRequest,y=0,p=function(w){var b=w.length,_=[],S=String.fromCharCode;for(y=0;y<b;y+=1)_.push(S(255&w.charCodeAt(y)));return _.join("")};if(h.open("GET",d,!c),h.overrideMimeType("text/plain; charset=x-user-defined"),c===!1&&(h.onload=function(){h.status===200?f(p(this.responseText)):f(void 0)}),h.send(null),c&&h.status===200)return p(h.responseText)}(n,s,l)}catch{}return i}(t,a,r)},e.loadImageFile=e.loadFile}(He.API),function(e){function t(){return(Qe.html2canvas?Promise.resolve(Qe.html2canvas):Yl(()=>import("./html2canvas.esm-CBrSDip1.js"),[])).catch(function(i){return Promise.reject(new Error("Could not load html2canvas: "+i))}).then(function(i){return i.default?i.default:i})}function a(){return(Qe.DOMPurify?Promise.resolve(Qe.DOMPurify):Yl(()=>import("./purify.es-B6FQ9oRL.js"),[])).catch(function(i){return Promise.reject(new Error("Could not load dompurify: "+i))}).then(function(i){return i.default?i.default:i})}var r=function(i){var d=jt(i);return d==="undefined"?"undefined":d==="string"||i instanceof String?"string":d==="number"||i instanceof Number?"number":d==="function"||i instanceof Function?"function":i&&i.constructor===Array?"array":i&&i.nodeType===1?"element":d==="object"?"object":"unknown"},n=function(i,d){var c=document.createElement(i);for(var f in d.className&&(c.className=d.className),d.innerHTML&&d.dompurify&&(c.innerHTML=d.dompurify.sanitize(d.innerHTML)),d.style)c.style[f]=d.style[f];return c},s=function i(d,c){for(var f=d.nodeType===3?document.createTextNode(d.nodeValue):d.cloneNode(!1),h=d.firstChild;h;h=h.nextSibling)c!==!0&&h.nodeType===1&&h.nodeName==="SCRIPT"||f.appendChild(i(h,c));return d.nodeType===1&&(d.nodeName==="CANVAS"?(f.width=d.width,f.height=d.height,f.getContext("2d").drawImage(d,0,0)):d.nodeName!=="TEXTAREA"&&d.nodeName!=="SELECT"||(f.value=d.value),f.addEventListener("load",function(){f.scrollTop=d.scrollTop,f.scrollLeft=d.scrollLeft},!0)),f},l=function i(d){var c=Object.assign(i.convert(Promise.resolve()),JSON.parse(JSON.stringify(i.template))),f=i.convert(Promise.resolve(),c);return(f=f.setProgress(1,i,1,[i])).set(d)};(l.prototype=Object.create(Promise.prototype)).constructor=l,l.convert=function(i,d){return i.__proto__=d||l.prototype,i},l.template={prop:{src:null,container:null,overlay:null,canvas:null,img:null,pdf:null,pageSize:null,callback:function(){}},progress:{val:0,state:null,n:0,stack:[]},opt:{filename:"file.pdf",margin:[0,0,0,0],enableLinks:!0,x:0,y:0,html2canvas:{},jsPDF:{},backgroundColor:"transparent"}},l.prototype.from=function(i,d){return this.then(function(){switch(d=d||function(c){switch(r(c)){case"string":return"string";case"element":return c.nodeName.toLowerCase()==="canvas"?"canvas":"element";default:return"unknown"}}(i),d){case"string":return this.then(a).then(function(c){return this.set({src:n("div",{innerHTML:i,dompurify:c})})});case"element":return this.set({src:i});case"canvas":return this.set({canvas:i});case"img":return this.set({img:i});default:return this.error("Unknown source type.")}})},l.prototype.to=function(i){switch(i){case"container":return this.toContainer();case"canvas":return this.toCanvas();case"img":return this.toImg();case"pdf":return this.toPdf();default:return this.error("Invalid target.")}},l.prototype.toContainer=function(){return this.thenList([function(){return this.prop.src||this.error("Cannot duplicate - no source HTML.")},function(){return this.prop.pageSize||this.setPageSize()}]).then(function(){var i={position:"relative",display:"inline-block",width:(typeof this.opt.width!="number"||isNaN(this.opt.width)||typeof this.opt.windowWidth!="number"||isNaN(this.opt.windowWidth)?Math.max(this.prop.src.clientWidth,this.prop.src.scrollWidth,this.prop.src.offsetWidth):this.opt.windowWidth)+"px",left:0,right:0,top:0,margin:"auto",backgroundColor:this.opt.backgroundColor},d=s(this.prop.src,this.opt.html2canvas.javascriptEnabled);d.tagName==="BODY"&&(i.height=Math.max(document.body.scrollHeight,document.body.offsetHeight,document.documentElement.clientHeight,document.documentElement.scrollHeight,document.documentElement.offsetHeight)+"px"),this.prop.overlay=n("div",{className:"html2pdf__overlay",style:{position:"fixed",overflow:"hidden",zIndex:1e3,left:"-100000px",right:0,bottom:0,top:0}}),this.prop.container=n("div",{className:"html2pdf__container",style:i}),this.prop.container.appendChild(d),this.prop.container.firstChild.appendChild(n("div",{style:{clear:"both",border:"0 none transparent",margin:0,padding:0,height:0}})),this.prop.container.style.float="none",this.prop.overlay.appendChild(this.prop.container),document.body.appendChild(this.prop.overlay),this.prop.container.firstChild.style.position="relative",this.prop.container.height=Math.max(this.prop.container.firstChild.clientHeight,this.prop.container.firstChild.scrollHeight,this.prop.container.firstChild.offsetHeight)+"px"})},l.prototype.toCanvas=function(){var i=[function(){return document.body.contains(this.prop.container)||this.toContainer()}];return this.thenList(i).then(t).then(function(d){var c=Object.assign({},this.opt.html2canvas);return delete c.onrendered,d(this.prop.container,c)}).then(function(d){(this.opt.html2canvas.onrendered||function(){})(d),this.prop.canvas=d,document.body.removeChild(this.prop.overlay)})},l.prototype.toContext2d=function(){var i=[function(){return document.body.contains(this.prop.container)||this.toContainer()}];return this.thenList(i).then(t).then(function(d){var c=this.opt.jsPDF,f=this.opt.fontFaces,h=typeof this.opt.width!="number"||isNaN(this.opt.width)||typeof this.opt.windowWidth!="number"||isNaN(this.opt.windowWidth)?1:this.opt.width/this.opt.windowWidth,y=Object.assign({async:!0,allowTaint:!0,scale:h,scrollX:this.opt.scrollX||0,scrollY:this.opt.scrollY||0,backgroundColor:"#ffffff",imageTimeout:15e3,logging:!0,proxy:null,removeContainer:!0,foreignObjectRendering:!1,useCORS:!1},this.opt.html2canvas);if(delete y.onrendered,c.context2d.autoPaging=this.opt.autoPaging===void 0||this.opt.autoPaging,c.context2d.posX=this.opt.x,c.context2d.posY=this.opt.y,c.context2d.margin=this.opt.margin,c.context2d.fontFaces=f,f)for(var p=0;p<f.length;++p){var w=f[p],b=w.src.find(function(_){return _.format==="truetype"});b&&c.addFont(b.url,w.ref.name,w.ref.style)}return y.windowHeight=y.windowHeight||0,y.windowHeight=y.windowHeight==0?Math.max(this.prop.container.clientHeight,this.prop.container.scrollHeight,this.prop.container.offsetHeight):y.windowHeight,c.context2d.save(!0),d(this.prop.container,y)}).then(function(d){this.opt.jsPDF.context2d.restore(!0),(this.opt.html2canvas.onrendered||function(){})(d),this.prop.canvas=d,document.body.removeChild(this.prop.overlay)})},l.prototype.toImg=function(){return this.thenList([function(){return this.prop.canvas||this.toCanvas()}]).then(function(){var i=this.prop.canvas.toDataURL("image/"+this.opt.image.type,this.opt.image.quality);this.prop.img=document.createElement("img"),this.prop.img.src=i})},l.prototype.toPdf=function(){return this.thenList([function(){return this.toContext2d()}]).then(function(){this.prop.pdf=this.prop.pdf||this.opt.jsPDF})},l.prototype.output=function(i,d,c){return(c=c||"pdf").toLowerCase()==="img"||c.toLowerCase()==="image"?this.outputImg(i,d):this.outputPdf(i,d)},l.prototype.outputPdf=function(i,d){return this.thenList([function(){return this.prop.pdf||this.toPdf()}]).then(function(){return this.prop.pdf.output(i,d)})},l.prototype.outputImg=function(i){return this.thenList([function(){return this.prop.img||this.toImg()}]).then(function(){switch(i){case void 0:case"img":return this.prop.img;case"datauristring":case"dataurlstring":return this.prop.img.src;case"datauri":case"dataurl":return document.location.href=this.prop.img.src;default:throw'Image output type "'+i+'" is not supported.'}})},l.prototype.save=function(i){return this.thenList([function(){return this.prop.pdf||this.toPdf()}]).set(i?{filename:i}:null).then(function(){this.prop.pdf.save(this.opt.filename)})},l.prototype.doCallback=function(){return this.thenList([function(){return this.prop.pdf||this.toPdf()}]).then(function(){this.prop.callback(this.prop.pdf)})},l.prototype.set=function(i){if(r(i)!=="object")return this;var d=Object.keys(i||{}).map(function(c){if(c in l.template.prop)return function(){this.prop[c]=i[c]};switch(c){case"margin":return this.setMargin.bind(this,i.margin);case"jsPDF":return function(){return this.opt.jsPDF=i.jsPDF,this.setPageSize()};case"pageSize":return this.setPageSize.bind(this,i.pageSize);default:return function(){this.opt[c]=i[c]}}},this);return this.then(function(){return this.thenList(d)})},l.prototype.get=function(i,d){return this.then(function(){var c=i in l.template.prop?this.prop[i]:this.opt[i];return d?d(c):c})},l.prototype.setMargin=function(i){return this.then(function(){switch(r(i)){case"number":i=[i,i,i,i];case"array":if(i.length===2&&(i=[i[0],i[1],i[0],i[1]]),i.length===4)break;default:return this.error("Invalid margin array.")}this.opt.margin=i}).then(this.setPageSize)},l.prototype.setPageSize=function(i){function d(c,f){return Math.floor(c*f/72*96)}return this.then(function(){(i=i||He.getPageSize(this.opt.jsPDF)).hasOwnProperty("inner")||(i.inner={width:i.width-this.opt.margin[1]-this.opt.margin[3],height:i.height-this.opt.margin[0]-this.opt.margin[2]},i.inner.px={width:d(i.inner.width,i.k),height:d(i.inner.height,i.k)},i.inner.ratio=i.inner.height/i.inner.width),this.prop.pageSize=i})},l.prototype.setProgress=function(i,d,c,f){return i!=null&&(this.progress.val=i),d!=null&&(this.progress.state=d),c!=null&&(this.progress.n=c),f!=null&&(this.progress.stack=f),this.progress.ratio=this.progress.val/this.progress.state,this},l.prototype.updateProgress=function(i,d,c,f){return this.setProgress(i?this.progress.val+i:null,d||null,c?this.progress.n+c:null,f?this.progress.stack.concat(f):null)},l.prototype.then=function(i,d){var c=this;return this.thenCore(i,d,function(f,h){return c.updateProgress(null,null,1,[f]),Promise.prototype.then.call(this,function(y){return c.updateProgress(null,f),y}).then(f,h).then(function(y){return c.updateProgress(1),y})})},l.prototype.thenCore=function(i,d,c){c=c||Promise.prototype.then;var f=this;i&&(i=i.bind(f)),d&&(d=d.bind(f));var h=Promise.toString().indexOf("[native code]")!==-1&&Promise.name==="Promise"?f:l.convert(Object.assign({},f),Promise.prototype),y=c.call(h,i,d);return l.convert(y,f.__proto__)},l.prototype.thenExternal=function(i,d){return Promise.prototype.then.call(this,i,d)},l.prototype.thenList=function(i){var d=this;return i.forEach(function(c){d=d.thenCore(c)}),d},l.prototype.catch=function(i){i&&(i=i.bind(this));var d=Promise.prototype.catch.call(this,i);return l.convert(d,this)},l.prototype.catchExternal=function(i){return Promise.prototype.catch.call(this,i)},l.prototype.error=function(i){return this.then(function(){throw new Error(i)})},l.prototype.using=l.prototype.set,l.prototype.saveAs=l.prototype.save,l.prototype.export=l.prototype.output,l.prototype.run=l.prototype.then,He.getPageSize=function(i,d,c){if(jt(i)==="object"){var f=i;i=f.orientation,d=f.unit||d,c=f.format||c}d=d||"mm",c=c||"a4",i=(""+(i||"P")).toLowerCase();var h,y=(""+c).toLowerCase(),p={a0:[2383.94,3370.39],a1:[1683.78,2383.94],a2:[1190.55,1683.78],a3:[841.89,1190.55],a4:[595.28,841.89],a5:[419.53,595.28],a6:[297.64,419.53],a7:[209.76,297.64],a8:[147.4,209.76],a9:[104.88,147.4],a10:[73.7,104.88],b0:[2834.65,4008.19],b1:[2004.09,2834.65],b2:[1417.32,2004.09],b3:[1000.63,1417.32],b4:[708.66,1000.63],b5:[498.9,708.66],b6:[354.33,498.9],b7:[249.45,354.33],b8:[175.75,249.45],b9:[124.72,175.75],b10:[87.87,124.72],c0:[2599.37,3676.54],c1:[1836.85,2599.37],c2:[1298.27,1836.85],c3:[918.43,1298.27],c4:[649.13,918.43],c5:[459.21,649.13],c6:[323.15,459.21],c7:[229.61,323.15],c8:[161.57,229.61],c9:[113.39,161.57],c10:[79.37,113.39],dl:[311.81,623.62],letter:[612,792],"government-letter":[576,756],legal:[612,1008],"junior-legal":[576,360],ledger:[1224,792],tabloid:[792,1224],"credit-card":[153,243]};switch(d){case"pt":h=1;break;case"mm":h=72/25.4;break;case"cm":h=72/2.54;break;case"in":h=72;break;case"px":h=.75;break;case"pc":case"em":h=12;break;case"ex":h=6;break;default:throw"Invalid unit: "+d}var w,b=0,_=0;if(p.hasOwnProperty(y))b=p[y][1]/h,_=p[y][0]/h;else try{b=c[1],_=c[0]}catch{throw new Error("Invalid format: "+c)}if(i==="p"||i==="portrait")i="p",_>b&&(w=_,_=b,b=w);else{if(i!=="l"&&i!=="landscape")throw"Invalid orientation: "+i;i="l",b>_&&(w=_,_=b,b=w)}return{width:_,height:b,unit:d,k:h,orientation:i}},e.html=function(i,d){(d=d||{}).callback=d.callback||function(){},d.html2canvas=d.html2canvas||{},d.html2canvas.canvas=d.html2canvas.canvas||this.canvas,d.jsPDF=d.jsPDF||this,d.fontFaces=d.fontFaces?d.fontFaces.map(md):null;var c=new l(d);return d.worker?c:c.from(i).doCallback()}}(He.API),He.API.addJS=function(e){return Ip=e,this.internal.events.subscribe("postPutResources",function(){qo=this.internal.newObject(),this.internal.out("<<"),this.internal.out("/Names [(EmbeddedJS) "+(qo+1)+" 0 R]"),this.internal.out(">>"),this.internal.out("endobj"),Mp=this.internal.newObject(),this.internal.out("<<"),this.internal.out("/S /JavaScript"),this.internal.out("/JS ("+Ip+")"),this.internal.out(">>"),this.internal.out("endobj")}),this.internal.events.subscribe("putCatalog",function(){qo!==void 0&&Mp!==void 0&&this.internal.out("/Names <</JavaScript "+qo+" 0 R>>")}),this},function(e){var t;e.events.push(["postPutResources",function(){var a=this,r=/^(\d+) 0 obj$/;if(this.outline.root.children.length>0)for(var n=a.outline.render().split(/\r\n/),s=0;s<n.length;s++){var l=n[s],i=r.exec(l);if(i!=null){var d=i[1];a.internal.newObjectDeferredBegin(d,!1)}a.internal.write(l)}if(this.outline.createNamedDestinations){var c=this.internal.pages.length,f=[];for(s=0;s<c;s++){var h=a.internal.newObject();f.push(h);var y=a.internal.getPageInfo(s+1);a.internal.write("<< /D["+y.objId+" 0 R /XYZ null null null]>> endobj")}var p=a.internal.newObject();for(a.internal.write("<< /Names [ "),s=0;s<f.length;s++)a.internal.write("(page_"+(s+1)+")"+f[s]+" 0 R");a.internal.write(" ] >>","endobj"),t=a.internal.newObject(),a.internal.write("<< /Dests "+p+" 0 R"),a.internal.write(">>","endobj")}}]),e.events.push(["putCatalog",function(){var a=this;a.outline.root.children.length>0&&(a.internal.write("/Outlines",this.outline.makeRef(this.outline.root)),this.outline.createNamedDestinations&&a.internal.write("/Names "+t+" 0 R"))}]),e.events.push(["initialized",function(){var a=this;a.outline={createNamedDestinations:!1,root:{children:[]}},a.outline.add=function(r,n,s){var l={title:n,options:s,children:[]};return r==null&&(r=this.root),r.children.push(l),l},a.outline.render=function(){return this.ctx={},this.ctx.val="",this.ctx.pdf=a,this.genIds_r(this.root),this.renderRoot(this.root),this.renderItems(this.root),this.ctx.val},a.outline.genIds_r=function(r){r.id=a.internal.newObjectDeferred();for(var n=0;n<r.children.length;n++)this.genIds_r(r.children[n])},a.outline.renderRoot=function(r){this.objStart(r),this.line("/Type /Outlines"),r.children.length>0&&(this.line("/First "+this.makeRef(r.children[0])),this.line("/Last "+this.makeRef(r.children[r.children.length-1]))),this.line("/Count "+this.count_r({count:0},r)),this.objEnd()},a.outline.renderItems=function(r){for(var n=this.ctx.pdf.internal.getVerticalCoordinateString,s=0;s<r.children.length;s++){var l=r.children[s];this.objStart(l),this.line("/Title "+this.makeString(l.title)),this.line("/Parent "+this.makeRef(r)),s>0&&this.line("/Prev "+this.makeRef(r.children[s-1])),s<r.children.length-1&&this.line("/Next "+this.makeRef(r.children[s+1])),l.children.length>0&&(this.line("/First "+this.makeRef(l.children[0])),this.line("/Last "+this.makeRef(l.children[l.children.length-1])));var i=this.count=this.count_r({count:0},l);if(i>0&&this.line("/Count "+i),l.options&&l.options.pageNumber){var d=a.internal.getPageInfo(l.options.pageNumber);this.line("/Dest ["+d.objId+" 0 R /XYZ 0 "+n(0)+" 0]")}this.objEnd()}for(var c=0;c<r.children.length;c++)this.renderItems(r.children[c])},a.outline.line=function(r){this.ctx.val+=r+`\r
`},a.outline.makeRef=function(r){return r.id+" 0 R"},a.outline.makeString=function(r){return"("+a.internal.pdfEscape(r)+")"},a.outline.objStart=function(r){this.ctx.val+=`\r
`+r.id+` 0 obj\r
<<\r
`},a.outline.objEnd=function(){this.ctx.val+=`>> \r
endobj\r
`},a.outline.count_r=function(r,n){for(var s=0;s<n.children.length;s++)r.count++,this.count_r(r,n.children[s]);return r.count}}])}(He.API),function(e){var t=[192,193,194,195,196,197,198,199];e.processJPEG=function(a,r,n,s,l,i){var d,c=this.decode.DCT_DECODE,f=null;if(typeof a=="string"||this.__addimage__.isArrayBuffer(a)||this.__addimage__.isArrayBufferView(a)){switch(a=l||a,a=this.__addimage__.isArrayBuffer(a)?new Uint8Array(a):a,d=function(h){for(var y,p=256*h.charCodeAt(4)+h.charCodeAt(5),w=h.length,b={width:0,height:0,numcomponents:1},_=4;_<w;_+=2){if(_+=p,t.indexOf(h.charCodeAt(_+1))!==-1){y=256*h.charCodeAt(_+5)+h.charCodeAt(_+6),b={width:256*h.charCodeAt(_+7)+h.charCodeAt(_+8),height:y,numcomponents:h.charCodeAt(_+9)};break}p=256*h.charCodeAt(_+2)+h.charCodeAt(_+3)}return b}(a=this.__addimage__.isArrayBufferView(a)?this.__addimage__.arrayBufferToBinaryString(a):a),d.numcomponents){case 1:i=this.color_spaces.DEVICE_GRAY;break;case 4:i=this.color_spaces.DEVICE_CMYK;break;case 3:i=this.color_spaces.DEVICE_RGB}f={data:a,width:d.width,height:d.height,colorSpace:i,bitsPerComponent:8,filter:c,index:r,alias:n}}return f}}(He.API),He.API.processPNG=function(e,t,a,r){if(this.__addimage__.isArrayBuffer(e)&&(e=new Uint8Array(e)),this.__addimage__.isArrayBufferView(e)){var n,s=Yy(e,{checkCrc:!0}),l=s.width,i=s.height,d=s.channels,c=s.palette,f=s.depth;n=c&&d===1?function(F){for(var q=F.width,J=F.height,P=F.data,C=F.palette,M=F.depth,D=!1,Q=[],le=[],se=void 0,X=!1,ce=0,me=0;me<C.length;me++){var re=Ou(C[me],4),v=re[0],O=re[1],V=re[2],Y=re[3];Q.push(v,O,V),Y!=null&&(Y===0?(ce++,le.length<1&&le.push(me)):Y<255&&(X=!0))}if(X||ce>1){D=!0,le=void 0;var U=q*J;se=new Uint8Array(U);for(var Z=new DataView(P.buffer),de=0;de<U;de++){var ie=gd(Z,de,M),he=Ou(C[ie],4)[3];se[de]=he}}else ce===0&&(le=void 0);return{colorSpace:"Indexed",colorsPerPixel:1,sMaskBitsPerComponent:D?8:void 0,colorBytes:P,alphaBytes:se,needSMask:D,palette:Q,mask:le}}(s):d===2||d===4?function(F){for(var q=F.data,J=F.width,P=F.height,C=F.channels,M=F.depth,D=C===2?"DeviceGray":"DeviceRGB",Q=C-1,le=J*P,se=Q,X=le*se,ce=1*le,me=Math.ceil(X*M/8),re=Math.ceil(ce*M/8),v=new Uint8Array(me),O=new Uint8Array(re),V=new DataView(q.buffer),Y=new DataView(v.buffer),U=new DataView(O.buffer),Z=!1,de=0;de<le;de++){for(var ie=de*C,he=0;he<se;he++)Gp(Y,gd(V,ie+he,M),de*se+he,M);var Se=gd(V,ie+se,M);Se<(1<<M)-1&&(Z=!0),Gp(U,Se,1*de,M)}return{colorSpace:D,colorsPerPixel:Q,sMaskBitsPerComponent:Z?M:void 0,colorBytes:v,alphaBytes:O,needSMask:Z}}(s):function(F){var q=F.data,J=F.channels===1?"DeviceGray":"DeviceRGB";return{colorSpace:J,colorsPerPixel:J==="DeviceGray"?1:3,colorBytes:q instanceof Uint16Array?function(P){for(var C=P.length,M=new Uint8Array(2*C),D=new DataView(M.buffer,M.byteOffset,M.byteLength),Q=0;Q<C;Q++)D.setUint16(2*Q,P[Q],!1);return M}(q):q,needSMask:!1}}(s);var h,y,p,w=n,b=w.colorSpace,_=w.colorsPerPixel,S=w.sMaskBitsPerComponent,A=w.colorBytes,L=w.alphaBytes,k=w.needSMask,I=w.palette,j=w.mask,W=null;return r!==He.API.image_compression.NONE&&typeof Cd=="function"?(W=function(F){var q;switch(F){case He.API.image_compression.FAST:q=11;break;case He.API.image_compression.MEDIUM:q=13;break;case He.API.image_compression.SLOW:q=14;break;default:q=12}return q}(r),h=this.decode.FLATE_DECODE,y="/Predictor ".concat(W," /Colors ").concat(_," /BitsPerComponent ").concat(f," /Columns ").concat(l),e=Op(A,Math.ceil(l*_*f/8),_,f,r),k&&(p=Op(L,Math.ceil(l*S/8),1,S,r))):(h=void 0,y=void 0,e=A,k&&(p=L)),(this.__addimage__.isArrayBuffer(e)||this.__addimage__.isArrayBufferView(e))&&(e=this.__addimage__.arrayBufferToBinaryString(e)),(p&&this.__addimage__.isArrayBuffer(p)||this.__addimage__.isArrayBufferView(p))&&(p=this.__addimage__.arrayBufferToBinaryString(p)),{alias:a,data:e,index:t,filter:h,decodeParameters:y,transparency:j,palette:I,sMask:p,predictor:W,width:l,height:i,bitsPerComponent:f,sMaskBitsPerComponent:S,colorSpace:b}}},function(e){e.processGIF89A=function(t,a,r,n){var s=new bv(t),l=s.width,i=s.height,d=[];s.decodeAndBlitFrameRGBA(0,d);var c={data:d,width:l,height:i},f=new bd(100).encode(c,100);return e.processJPEG.call(this,f,a,r,n)},e.processGIF87A=e.processGIF89A}(He.API),yr.prototype.parseHeader=function(){if(this.fileSize=this.datav.getUint32(this.pos,!0),this.pos+=4,this.reserved=this.datav.getUint32(this.pos,!0),this.pos+=4,this.offset=this.datav.getUint32(this.pos,!0),this.pos+=4,this.headerSize=this.datav.getUint32(this.pos,!0),this.pos+=4,this.width=this.datav.getUint32(this.pos,!0),this.pos+=4,this.height=this.datav.getInt32(this.pos,!0),this.pos+=4,this.planes=this.datav.getUint16(this.pos,!0),this.pos+=2,this.bitPP=this.datav.getUint16(this.pos,!0),this.pos+=2,this.compress=this.datav.getUint32(this.pos,!0),this.pos+=4,this.rawSize=this.datav.getUint32(this.pos,!0),this.pos+=4,this.hr=this.datav.getUint32(this.pos,!0),this.pos+=4,this.vr=this.datav.getUint32(this.pos,!0),this.pos+=4,this.colors=this.datav.getUint32(this.pos,!0),this.pos+=4,this.importantColors=this.datav.getUint32(this.pos,!0),this.pos+=4,this.bitPP===16&&this.is_with_alpha&&(this.bitPP=15),this.bitPP<15){var e=this.colors===0?1<<this.bitPP:this.colors;this.palette=new Array(e);for(var t=0;t<e;t++){var a=this.datav.getUint8(this.pos++,!0),r=this.datav.getUint8(this.pos++,!0),n=this.datav.getUint8(this.pos++,!0),s=this.datav.getUint8(this.pos++,!0);this.palette[t]={red:n,green:r,blue:a,quad:s}}}this.height<0&&(this.height*=-1,this.bottom_up=!1)},yr.prototype.parseBGR=function(){this.pos=this.offset;try{var e="bit"+this.bitPP,t=this.width*this.height*4;this.data=new Uint8Array(t),this[e]()}catch(a){Mt.log("bit decode error:"+a)}},yr.prototype.bit1=function(){var e,t=Math.ceil(this.width/8),a=t%4;for(e=this.height-1;e>=0;e--){for(var r=this.bottom_up?e:this.height-1-e,n=0;n<t;n++)for(var s=this.datav.getUint8(this.pos++,!0),l=r*this.width*4+8*n*4,i=0;i<8&&8*n+i<this.width;i++){var d=this.palette[s>>7-i&1];this.data[l+4*i]=d.blue,this.data[l+4*i+1]=d.green,this.data[l+4*i+2]=d.red,this.data[l+4*i+3]=255}a!==0&&(this.pos+=4-a)}},yr.prototype.bit4=function(){for(var e=Math.ceil(this.width/2),t=e%4,a=this.height-1;a>=0;a--){for(var r=this.bottom_up?a:this.height-1-a,n=0;n<e;n++){var s=this.datav.getUint8(this.pos++,!0),l=r*this.width*4+2*n*4,i=s>>4,d=15&s,c=this.palette[i];if(this.data[l]=c.blue,this.data[l+1]=c.green,this.data[l+2]=c.red,this.data[l+3]=255,2*n+1>=this.width)break;c=this.palette[d],this.data[l+4]=c.blue,this.data[l+4+1]=c.green,this.data[l+4+2]=c.red,this.data[l+4+3]=255}t!==0&&(this.pos+=4-t)}},yr.prototype.bit8=function(){for(var e=this.width%4,t=this.height-1;t>=0;t--){for(var a=this.bottom_up?t:this.height-1-t,r=0;r<this.width;r++){var n=this.datav.getUint8(this.pos++,!0),s=a*this.width*4+4*r;if(n<this.palette.length){var l=this.palette[n];this.data[s]=l.red,this.data[s+1]=l.green,this.data[s+2]=l.blue,this.data[s+3]=255}else this.data[s]=255,this.data[s+1]=255,this.data[s+2]=255,this.data[s+3]=255}e!==0&&(this.pos+=4-e)}},yr.prototype.bit15=function(){for(var e=this.width%3,t=parseInt("11111",2),a=this.height-1;a>=0;a--){for(var r=this.bottom_up?a:this.height-1-a,n=0;n<this.width;n++){var s=this.datav.getUint16(this.pos,!0);this.pos+=2;var l=(s&t)/t*255|0,i=(s>>5&t)/t*255|0,d=(s>>10&t)/t*255|0,c=s>>15?255:0,f=r*this.width*4+4*n;this.data[f]=d,this.data[f+1]=i,this.data[f+2]=l,this.data[f+3]=c}this.pos+=e}},yr.prototype.bit16=function(){for(var e=this.width%3,t=parseInt("11111",2),a=parseInt("111111",2),r=this.height-1;r>=0;r--){for(var n=this.bottom_up?r:this.height-1-r,s=0;s<this.width;s++){var l=this.datav.getUint16(this.pos,!0);this.pos+=2;var i=(l&t)/t*255|0,d=(l>>5&a)/a*255|0,c=(l>>11)/t*255|0,f=n*this.width*4+4*s;this.data[f]=c,this.data[f+1]=d,this.data[f+2]=i,this.data[f+3]=255}this.pos+=e}},yr.prototype.bit24=function(){for(var e=this.height-1;e>=0;e--){for(var t=this.bottom_up?e:this.height-1-e,a=0;a<this.width;a++){var r=this.datav.getUint8(this.pos++,!0),n=this.datav.getUint8(this.pos++,!0),s=this.datav.getUint8(this.pos++,!0),l=t*this.width*4+4*a;this.data[l]=s,this.data[l+1]=n,this.data[l+2]=r,this.data[l+3]=255}this.pos+=this.width%4}},yr.prototype.bit32=function(){for(var e=this.height-1;e>=0;e--)for(var t=this.bottom_up?e:this.height-1-e,a=0;a<this.width;a++){var r=this.datav.getUint8(this.pos++,!0),n=this.datav.getUint8(this.pos++,!0),s=this.datav.getUint8(this.pos++,!0),l=this.datav.getUint8(this.pos++,!0),i=t*this.width*4+4*a;this.data[i]=s,this.data[i+1]=n,this.data[i+2]=r,this.data[i+3]=l}},yr.prototype.getData=function(){return this.data},function(e){e.processBMP=function(t,a,r,n){var s=new yr(t,!1),l=s.width,i=s.height,d={data:s.getData(),width:l,height:i},c=new bd(100).encode(d,100);return e.processJPEG.call(this,c,a,r,n)}}(He.API),Wp.prototype.getData=function(){return this.data},function(e){e.processWEBP=function(t,a,r,n){var s=new Wp(t),l=s.width,i=s.height,d={data:s.getData(),width:l,height:i},c=new bd(100).encode(d,100);return e.processJPEG.call(this,c,a,r,n)}}(He.API),He.API.processRGBA=function(e,t,a){for(var r=e.data,n=r.length,s=new Uint8Array(n/4*3),l=new Uint8Array(n/4),i=0,d=0,c=0;c<n;c+=4){var f=r[c],h=r[c+1],y=r[c+2],p=r[c+3];s[i++]=f,s[i++]=h,s[i++]=y,l[d++]=p}var w=this.__addimage__.arrayBufferToBinaryString(s);return{alpha:this.__addimage__.arrayBufferToBinaryString(l),data:w,index:t,alias:a,colorSpace:"DeviceRGB",bitsPerComponent:8,width:e.width,height:e.height}},He.API.setLanguage=function(e){return this.internal.languageSettings===void 0&&(this.internal.languageSettings={},this.internal.languageSettings.isSubscribed=!1),{af:"Afrikaans",sq:"Albanian",ar:"Arabic (Standard)","ar-DZ":"Arabic (Algeria)","ar-BH":"Arabic (Bahrain)","ar-EG":"Arabic (Egypt)","ar-IQ":"Arabic (Iraq)","ar-JO":"Arabic (Jordan)","ar-KW":"Arabic (Kuwait)","ar-LB":"Arabic (Lebanon)","ar-LY":"Arabic (Libya)","ar-MA":"Arabic (Morocco)","ar-OM":"Arabic (Oman)","ar-QA":"Arabic (Qatar)","ar-SA":"Arabic (Saudi Arabia)","ar-SY":"Arabic (Syria)","ar-TN":"Arabic (Tunisia)","ar-AE":"Arabic (U.A.E.)","ar-YE":"Arabic (Yemen)",an:"Aragonese",hy:"Armenian",as:"Assamese",ast:"Asturian",az:"Azerbaijani",eu:"Basque",be:"Belarusian",bn:"Bengali",bs:"Bosnian",br:"Breton",bg:"Bulgarian",my:"Burmese",ca:"Catalan",ch:"Chamorro",ce:"Chechen",zh:"Chinese","zh-HK":"Chinese (Hong Kong)","zh-CN":"Chinese (PRC)","zh-SG":"Chinese (Singapore)","zh-TW":"Chinese (Taiwan)",cv:"Chuvash",co:"Corsican",cr:"Cree",hr:"Croatian",cs:"Czech",da:"Danish",nl:"Dutch (Standard)","nl-BE":"Dutch (Belgian)",en:"English","en-AU":"English (Australia)","en-BZ":"English (Belize)","en-CA":"English (Canada)","en-IE":"English (Ireland)","en-JM":"English (Jamaica)","en-NZ":"English (New Zealand)","en-PH":"English (Philippines)","en-ZA":"English (South Africa)","en-TT":"English (Trinidad & Tobago)","en-GB":"English (United Kingdom)","en-US":"English (United States)","en-ZW":"English (Zimbabwe)",eo:"Esperanto",et:"Estonian",fo:"Faeroese",fj:"Fijian",fi:"Finnish",fr:"French (Standard)","fr-BE":"French (Belgium)","fr-CA":"French (Canada)","fr-FR":"French (France)","fr-LU":"French (Luxembourg)","fr-MC":"French (Monaco)","fr-CH":"French (Switzerland)",fy:"Frisian",fur:"Friulian",gd:"Gaelic (Scots)","gd-IE":"Gaelic (Irish)",gl:"Galacian",ka:"Georgian",de:"German (Standard)","de-AT":"German (Austria)","de-DE":"German (Germany)","de-LI":"German (Liechtenstein)","de-LU":"German (Luxembourg)","de-CH":"German (Switzerland)",el:"Greek",gu:"Gujurati",ht:"Haitian",he:"Hebrew",hi:"Hindi",hu:"Hungarian",is:"Icelandic",id:"Indonesian",iu:"Inuktitut",ga:"Irish",it:"Italian (Standard)","it-CH":"Italian (Switzerland)",ja:"Japanese",kn:"Kannada",ks:"Kashmiri",kk:"Kazakh",km:"Khmer",ky:"Kirghiz",tlh:"Klingon",ko:"Korean","ko-KP":"Korean (North Korea)","ko-KR":"Korean (South Korea)",la:"Latin",lv:"Latvian",lt:"Lithuanian",lb:"Luxembourgish",mk:"North Macedonia",ms:"Malay",ml:"Malayalam",mt:"Maltese",mi:"Maori",mr:"Marathi",mo:"Moldavian",nv:"Navajo",ng:"Ndonga",ne:"Nepali",no:"Norwegian",nb:"Norwegian (Bokmal)",nn:"Norwegian (Nynorsk)",oc:"Occitan",or:"Oriya",om:"Oromo",fa:"Persian","fa-IR":"Persian/Iran",pl:"Polish",pt:"Portuguese","pt-BR":"Portuguese (Brazil)",pa:"Punjabi","pa-IN":"Punjabi (India)","pa-PK":"Punjabi (Pakistan)",qu:"Quechua",rm:"Rhaeto-Romanic",ro:"Romanian","ro-MO":"Romanian (Moldavia)",ru:"Russian","ru-MO":"Russian (Moldavia)",sz:"Sami (Lappish)",sg:"Sango",sa:"Sanskrit",sc:"Sardinian",sd:"Sindhi",si:"Singhalese",sr:"Serbian",sk:"Slovak",sl:"Slovenian",so:"Somani",sb:"Sorbian",es:"Spanish","es-AR":"Spanish (Argentina)","es-BO":"Spanish (Bolivia)","es-CL":"Spanish (Chile)","es-CO":"Spanish (Colombia)","es-CR":"Spanish (Costa Rica)","es-DO":"Spanish (Dominican Republic)","es-EC":"Spanish (Ecuador)","es-SV":"Spanish (El Salvador)","es-GT":"Spanish (Guatemala)","es-HN":"Spanish (Honduras)","es-MX":"Spanish (Mexico)","es-NI":"Spanish (Nicaragua)","es-PA":"Spanish (Panama)","es-PY":"Spanish (Paraguay)","es-PE":"Spanish (Peru)","es-PR":"Spanish (Puerto Rico)","es-ES":"Spanish (Spain)","es-UY":"Spanish (Uruguay)","es-VE":"Spanish (Venezuela)",sx:"Sutu",sw:"Swahili",sv:"Swedish","sv-FI":"Swedish (Finland)","sv-SV":"Swedish (Sweden)",ta:"Tamil",tt:"Tatar",te:"Teluga",th:"Thai",tig:"Tigre",ts:"Tsonga",tn:"Tswana",tr:"Turkish",tk:"Turkmen",uk:"Ukrainian",hsb:"Upper Sorbian",ur:"Urdu",ve:"Venda",vi:"Vietnamese",vo:"Volapuk",wa:"Walloon",cy:"Welsh",xh:"Xhosa",ji:"Yiddish",zu:"Zulu"}[e]!==void 0&&(this.internal.languageSettings.languageCode=e,this.internal.languageSettings.isSubscribed===!1&&(this.internal.events.subscribe("putCatalog",function(){this.internal.write("/Lang ("+this.internal.languageSettings.languageCode+")")}),this.internal.languageSettings.isSubscribed=!0)),this},Es=He.API,Mo=Es.getCharWidthsArray=function(e,t){var a,r,n=(t=t||{}).font||this.internal.getFont(),s=t.fontSize||this.internal.getFontSize(),l=t.charSpace||this.internal.getCharSpace(),i=t.widths?t.widths:n.metadata.Unicode.widths,d=i.fof?i.fof:1,c=t.kerning?t.kerning:n.metadata.Unicode.kerning,f=c.fof?c.fof:1,h=t.doKerning!==!1,y=0,p=e.length,w=0,b=i[0]||d,_=[];for(a=0;a<p;a++)r=e.charCodeAt(a),typeof n.metadata.widthOfString=="function"?_.push((n.metadata.widthOfGlyph(n.metadata.characterToGlyph(r))+l*(1e3/s)||0)/1e3):(y=h&&jt(c[r])==="object"&&!isNaN(parseInt(c[r][w],10))?c[r][w]/f:0,_.push((i[r]||b)/d+y)),w=r;return _},Dp=Es.getStringUnitWidth=function(e,t){var a=(t=t||{}).fontSize||this.internal.getFontSize(),r=t.font||this.internal.getFont(),n=t.charSpace||this.internal.getCharSpace();return Es.processArabic&&(e=Es.processArabic(e)),typeof r.metadata.widthOfString=="function"?r.metadata.widthOfString(e,a,n)/a:Mo.apply(this,arguments).reduce(function(s,l){return s+l},0)},Rp=function(e,t,a,r){for(var n=[],s=0,l=e.length,i=0;s!==l&&i+t[s]<a;)i+=t[s],s++;n.push(e.slice(0,s));var d=s;for(i=0;s!==l;)i+t[s]>r&&(n.push(e.slice(d,s)),i=0,d=s),i+=t[s],s++;return d!==s&&n.push(e.slice(d,s)),n},Fp=function(e,t,a){a||(a={});var r,n,s,l,i,d,c,f=[],h=[f],y=a.textIndent||0,p=0,w=0,b=e.split(" "),_=Mo.apply(this,[" ",a])[0];if(d=a.lineIndent===-1?b[0].length+2:a.lineIndent||0){var S=Array(d).join(" "),A=[];b.map(function(k){(k=k.split(/\s*\n/)).length>1?A=A.concat(k.map(function(I,j){return(j&&I.length?`
`:"")+I})):A.push(k[0])}),b=A,d=Dp.apply(this,[S,a])}for(s=0,l=b.length;s<l;s++){var L=0;if(r=b[s],d&&r[0]==`
`&&(r=r.substr(1),L=1),y+p+(w=(n=Mo.apply(this,[r,a])).reduce(function(k,I){return k+I},0))>t||L){if(w>t){for(i=Rp.apply(this,[r,n,t-(y+p),t]),f.push(i.shift()),f=[i.pop()];i.length;)h.push([i.shift()]);w=n.slice(r.length-(f[0]?f[0].length:0)).reduce(function(k,I){return k+I},0)}else f=[r];h.push(f),y=w+d,p=_}else f.push(r),y+=p+w,p=_}return c=d?function(k,I){return(I?S:"")+k.join(" ")}:function(k){return k.join(" ")},h.map(c)},Es.splitTextToSize=function(e,t,a){var r,n=(a=a||{}).fontSize||this.internal.getFontSize(),s=(function(f){if(f.widths&&f.kerning)return{widths:f.widths,kerning:f.kerning};var h=this.internal.getFont(f.fontName,f.fontStyle),y="Unicode";return h.metadata[y]?{widths:h.metadata[y].widths||{0:1},kerning:h.metadata[y].kerning||{}}:{font:h.metadata,fontSize:this.internal.getFontSize(),charSpace:this.internal.getCharSpace()}}).call(this,a);r=Array.isArray(e)?e:String(e).split(/\r?\n/);var l=1*this.internal.scaleFactor*t/n;s.textIndent=a.textIndent?1*a.textIndent*this.internal.scaleFactor/n:0,s.lineIndent=a.lineIndent;var i,d,c=[];for(i=0,d=r.length;i<d;i++)c=c.concat(Fp.apply(this,[r[i],l,s]));return c},function(e){e.__fontmetrics__=e.__fontmetrics__||{};for(var t="0123456789abcdef",a="klmnopqrstuvwxyz",r={},n={},s=0;s<16;s++)r[a[s]]=t[s],n[t[s]]=a[s];var l=function(y){return"0x"+parseInt(y,10).toString(16)},i=e.__fontmetrics__.compress=function(y){var p,w,b,_,S=["{"];for(var A in y){if(p=y[A],isNaN(parseInt(A,10))?w="'"+A+"'":(A=parseInt(A,10),w=(w=l(A).slice(2)).slice(0,-1)+n[w.slice(-1)]),typeof p=="number")p<0?(b=l(p).slice(3),_="-"):(b=l(p).slice(2),_=""),b=_+b.slice(0,-1)+n[b.slice(-1)];else{if(jt(p)!=="object")throw new Error("Don't know what to do with value type "+jt(p)+".");b=i(p)}S.push(w+b)}return S.push("}"),S.join("")},d=e.__fontmetrics__.uncompress=function(y){if(typeof y!="string")throw new Error("Invalid argument passed to uncompress.");for(var p,w,b,_,S={},A=1,L=S,k=[],I="",j="",W=y.length-1,F=1;F<W;F+=1)(_=y[F])=="'"?p?(b=p.join(""),p=void 0):p=[]:p?p.push(_):_=="{"?(k.push([L,b]),L={},b=void 0):_=="}"?((w=k.pop())[0][w[1]]=L,b=void 0,L=w[0]):_=="-"?A=-1:b===void 0?r.hasOwnProperty(_)?(I+=r[_],b=parseInt(I,16)*A,A=1,I=""):I+=_:r.hasOwnProperty(_)?(j+=r[_],L[b]=parseInt(j,16)*A,A=1,b=void 0,j=""):j+=_;return S},c={codePages:["WinAnsiEncoding"],WinAnsiEncoding:d("{19m8n201n9q201o9r201s9l201t9m201u8m201w9n201x9o201y8o202k8q202l8r202m9p202q8p20aw8k203k8t203t8v203u9v2cq8s212m9t15m8w15n9w2dw9s16k8u16l9u17s9z17x8y17y9y}")},f={Unicode:{Courier:c,"Courier-Bold":c,"Courier-BoldOblique":c,"Courier-Oblique":c,Helvetica:c,"Helvetica-Bold":c,"Helvetica-BoldOblique":c,"Helvetica-Oblique":c,"Times-Roman":c,"Times-Bold":c,"Times-BoldItalic":c,"Times-Italic":c}},h={Unicode:{"Courier-Oblique":d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Times-BoldItalic":d("{'widths'{k3o2q4ycx2r201n3m201o6o201s2l201t2l201u2l201w3m201x3m201y3m2k1t2l2r202m2n2n3m2o3m2p5n202q6o2r1w2s2l2t2l2u3m2v3t2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v2l3w3t3x3t3y3t3z3m4k5n4l4m4m4m4n4m4o4s4p4m4q4m4r4s4s4y4t2r4u3m4v4m4w3x4x5t4y4s4z4s5k3x5l4s5m4m5n3r5o3x5p4s5q4m5r5t5s4m5t3x5u3x5v2l5w1w5x2l5y3t5z3m6k2l6l3m6m3m6n2w6o3m6p2w6q2l6r3m6s3r6t1w6u1w6v3m6w1w6x4y6y3r6z3m7k3m7l3m7m2r7n2r7o1w7p3r7q2w7r4m7s3m7t2w7u2r7v2n7w1q7x2n7y3t202l3mcl4mal2ram3man3mao3map3mar3mas2lat4uau1uav3maw3way4uaz2lbk2sbl3t'fof'6obo2lbp3tbq3mbr1tbs2lbu1ybv3mbz3mck4m202k3mcm4mcn4mco4mcp4mcq5ycr4mcs4mct4mcu4mcv4mcw2r2m3rcy2rcz2rdl4sdm4sdn4sdo4sdp4sdq4sds4sdt4sdu4sdv4sdw4sdz3mek3mel3mem3men3meo3mep3meq4ser2wes2wet2weu2wev2wew1wex1wey1wez1wfl3rfm3mfn3mfo3mfp3mfq3mfr3tfs3mft3rfu3rfv3rfw3rfz2w203k6o212m6o2dw2l2cq2l3t3m3u2l17s3x19m3m}'kerning'{cl{4qu5kt5qt5rs17ss5ts}201s{201ss}201t{cks4lscmscnscoscpscls2wu2yu201ts}201x{2wu2yu}2k{201ts}2w{4qx5kx5ou5qx5rs17su5tu}2x{17su5tu5ou}2y{4qx5kx5ou5qx5rs17ss5ts}'fof'-6ofn{17sw5tw5ou5qw5rs}7t{cksclscmscnscoscps4ls}3u{17su5tu5os5qs}3v{17su5tu5os5qs}7p{17su5tu}ck{4qu5kt5qt5rs17ss5ts}4l{4qu5kt5qt5rs17ss5ts}cm{4qu5kt5qt5rs17ss5ts}cn{4qu5kt5qt5rs17ss5ts}co{4qu5kt5qt5rs17ss5ts}cp{4qu5kt5qt5rs17ss5ts}6l{4qu5ou5qw5rt17su5tu}5q{ckuclucmucnucoucpu4lu}5r{ckuclucmucnucoucpu4lu}7q{cksclscmscnscoscps4ls}6p{4qu5ou5qw5rt17sw5tw}ek{4qu5ou5qw5rt17su5tu}el{4qu5ou5qw5rt17su5tu}em{4qu5ou5qw5rt17su5tu}en{4qu5ou5qw5rt17su5tu}eo{4qu5ou5qw5rt17su5tu}ep{4qu5ou5qw5rt17su5tu}es{17ss5ts5qs4qu}et{4qu5ou5qw5rt17sw5tw}eu{4qu5ou5qw5rt17ss5ts}ev{17ss5ts5qs4qu}6z{17sw5tw5ou5qw5rs}fm{17sw5tw5ou5qw5rs}7n{201ts}fo{17sw5tw5ou5qw5rs}fp{17sw5tw5ou5qw5rs}fq{17sw5tw5ou5qw5rs}7r{cksclscmscnscoscps4ls}fs{17sw5tw5ou5qw5rs}ft{17su5tu}fu{17su5tu}fv{17su5tu}fw{17su5tu}fz{cksclscmscnscoscps4ls}}}"),"Helvetica-Bold":d("{'widths'{k3s2q4scx1w201n3r201o6o201s1w201t1w201u1w201w3m201x3m201y3m2k1w2l2l202m2n2n3r2o3r2p5t202q6o2r1s2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v2l3w3u3x3u3y3u3z3x4k6l4l4s4m4s4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3r4v4s4w3x4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v2l5w1w5x2l5y3u5z3r6k2l6l3r6m3x6n3r6o3x6p3r6q2l6r3x6s3x6t1w6u1w6v3r6w1w6x5t6y3x6z3x7k3x7l3x7m2r7n3r7o2l7p3x7q3r7r4y7s3r7t3r7u3m7v2r7w1w7x2r7y3u202l3rcl4sal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3xbq3rbr1wbs2lbu2obv3rbz3xck4s202k3rcm4scn4sco4scp4scq6ocr4scs4mct4mcu4mcv4mcw1w2m2zcy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3res3ret3reu3rev3rew1wex1wey1wez1wfl3xfm3xfn3xfo3xfp3xfq3xfr3ufs3xft3xfu3xfv3xfw3xfz3r203k6o212m6o2dw2l2cq2l3t3r3u2l17s4m19m3r}'kerning'{cl{4qs5ku5ot5qs17sv5tv}201t{2ww4wy2yw}201w{2ks}201x{2ww4wy2yw}2k{201ts201xs}2w{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}2x{5ow5qs}2y{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}'fof'-6o7p{17su5tu5ot}ck{4qs5ku5ot5qs17sv5tv}4l{4qs5ku5ot5qs17sv5tv}cm{4qs5ku5ot5qs17sv5tv}cn{4qs5ku5ot5qs17sv5tv}co{4qs5ku5ot5qs17sv5tv}cp{4qs5ku5ot5qs17sv5tv}6l{17st5tt5os}17s{2kwclvcmvcnvcovcpv4lv4wwckv}5o{2kucltcmtcntcotcpt4lt4wtckt}5q{2ksclscmscnscoscps4ls4wvcks}5r{2ks4ws}5t{2kwclvcmvcnvcovcpv4lv4wwckv}eo{17st5tt5os}fu{17su5tu5ot}6p{17ss5ts}ek{17st5tt5os}el{17st5tt5os}em{17st5tt5os}en{17st5tt5os}6o{201ts}ep{17st5tt5os}es{17ss5ts}et{17ss5ts}eu{17ss5ts}ev{17ss5ts}6z{17su5tu5os5qt}fm{17su5tu5os5qt}fn{17su5tu5os5qt}fo{17su5tu5os5qt}fp{17su5tu5os5qt}fq{17su5tu5os5qt}fs{17su5tu5os5qt}ft{17su5tu5ot}7m{5os}fv{17su5tu5ot}fw{17su5tu5ot}}}"),Courier:d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Courier-BoldOblique":d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Times-Bold":d("{'widths'{k3q2q5ncx2r201n3m201o6o201s2l201t2l201u2l201w3m201x3m201y3m2k1t2l2l202m2n2n3m2o3m2p6o202q6o2r1w2s2l2t2l2u3m2v3t2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v2l3w3t3x3t3y3t3z3m4k5x4l4s4m4m4n4s4o4s4p4m4q3x4r4y4s4y4t2r4u3m4v4y4w4m4x5y4y4s4z4y5k3x5l4y5m4s5n3r5o4m5p4s5q4s5r6o5s4s5t4s5u4m5v2l5w1w5x2l5y3u5z3m6k2l6l3m6m3r6n2w6o3r6p2w6q2l6r3m6s3r6t1w6u2l6v3r6w1w6x5n6y3r6z3m7k3r7l3r7m2w7n2r7o2l7p3r7q3m7r4s7s3m7t3m7u2w7v2r7w1q7x2r7y3o202l3mcl4sal2lam3man3mao3map3mar3mas2lat4uau1yav3maw3tay4uaz2lbk2sbl3t'fof'6obo2lbp3rbr1tbs2lbu2lbv3mbz3mck4s202k3mcm4scn4sco4scp4scq6ocr4scs4mct4mcu4mcv4mcw2r2m3rcy2rcz2rdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3rek3mel3mem3men3meo3mep3meq4ser2wes2wet2weu2wev2wew1wex1wey1wez1wfl3rfm3mfn3mfo3mfp3mfq3mfr3tfs3mft3rfu3rfv3rfw3rfz3m203k6o212m6o2dw2l2cq2l3t3m3u2l17s4s19m3m}'kerning'{cl{4qt5ks5ot5qy5rw17sv5tv}201t{cks4lscmscnscoscpscls4wv}2k{201ts}2w{4qu5ku7mu5os5qx5ru17su5tu}2x{17su5tu5ou5qs}2y{4qv5kv7mu5ot5qz5ru17su5tu}'fof'-6o7t{cksclscmscnscoscps4ls}3u{17su5tu5os5qu}3v{17su5tu5os5qu}fu{17su5tu5ou5qu}7p{17su5tu5ou5qu}ck{4qt5ks5ot5qy5rw17sv5tv}4l{4qt5ks5ot5qy5rw17sv5tv}cm{4qt5ks5ot5qy5rw17sv5tv}cn{4qt5ks5ot5qy5rw17sv5tv}co{4qt5ks5ot5qy5rw17sv5tv}cp{4qt5ks5ot5qy5rw17sv5tv}6l{17st5tt5ou5qu}17s{ckuclucmucnucoucpu4lu4wu}5o{ckuclucmucnucoucpu4lu4wu}5q{ckzclzcmzcnzcozcpz4lz4wu}5r{ckxclxcmxcnxcoxcpx4lx4wu}5t{ckuclucmucnucoucpu4lu4wu}7q{ckuclucmucnucoucpu4lu}6p{17sw5tw5ou5qu}ek{17st5tt5qu}el{17st5tt5ou5qu}em{17st5tt5qu}en{17st5tt5qu}eo{17st5tt5qu}ep{17st5tt5ou5qu}es{17ss5ts5qu}et{17sw5tw5ou5qu}eu{17sw5tw5ou5qu}ev{17ss5ts5qu}6z{17sw5tw5ou5qu5rs}fm{17sw5tw5ou5qu5rs}fn{17sw5tw5ou5qu5rs}fo{17sw5tw5ou5qu5rs}fp{17sw5tw5ou5qu5rs}fq{17sw5tw5ou5qu5rs}7r{cktcltcmtcntcotcpt4lt5os}fs{17sw5tw5ou5qu5rs}ft{17su5tu5ou5qu}7m{5os}fv{17su5tu5ou5qu}fw{17su5tu5ou5qu}fz{cksclscmscnscoscps4ls}}}"),Symbol:d("{'widths'{k3uaw4r19m3m2k1t2l2l202m2y2n3m2p5n202q6o3k3m2s2l2t2l2v3r2w1t3m3m2y1t2z1wbk2sbl3r'fof'6o3n3m3o3m3p3m3q3m3r3m3s3m3t3m3u1w3v1w3w3r3x3r3y3r3z2wbp3t3l3m5v2l5x2l5z3m2q4yfr3r7v3k7w1o7x3k}'kerning'{'fof'-6o}}"),Helvetica:d("{'widths'{k3p2q4mcx1w201n3r201o6o201s1q201t1q201u1q201w2l201x2l201y2l2k1w2l1w202m2n2n3r2o3r2p5t202q6o2r1n2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v1w3w3u3x3u3y3u3z3r4k6p4l4m4m4m4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3m4v4m4w3r4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v1w5w1w5x1w5y2z5z3r6k2l6l3r6m3r6n3m6o3r6p3r6q1w6r3r6s3r6t1q6u1q6v3m6w1q6x5n6y3r6z3r7k3r7l3r7m2l7n3m7o1w7p3r7q3m7r4s7s3m7t3m7u3m7v2l7w1u7x2l7y3u202l3rcl4mal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3rbr1wbs2lbu2obv3rbz3xck4m202k3rcm4mcn4mco4mcp4mcq6ocr4scs4mct4mcu4mcv4mcw1w2m2ncy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3mes3ret3reu3rev3rew1wex1wey1wez1wfl3rfm3rfn3rfo3rfp3rfq3rfr3ufs3xft3rfu3rfv3rfw3rfz3m203k6o212m6o2dw2l2cq2l3t3r3u1w17s4m19m3r}'kerning'{5q{4wv}cl{4qs5kw5ow5qs17sv5tv}201t{2wu4w1k2yu}201x{2wu4wy2yu}17s{2ktclucmucnu4otcpu4lu4wycoucku}2w{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}2x{17sy5ty5oy5qs}2y{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}'fof'-6o7p{17sv5tv5ow}ck{4qs5kw5ow5qs17sv5tv}4l{4qs5kw5ow5qs17sv5tv}cm{4qs5kw5ow5qs17sv5tv}cn{4qs5kw5ow5qs17sv5tv}co{4qs5kw5ow5qs17sv5tv}cp{4qs5kw5ow5qs17sv5tv}6l{17sy5ty5ow}do{17st5tt}4z{17st5tt}7s{fst}dm{17st5tt}dn{17st5tt}5o{ckwclwcmwcnwcowcpw4lw4wv}dp{17st5tt}dq{17st5tt}7t{5ow}ds{17st5tt}5t{2ktclucmucnu4otcpu4lu4wycoucku}fu{17sv5tv5ow}6p{17sy5ty5ow5qs}ek{17sy5ty5ow}el{17sy5ty5ow}em{17sy5ty5ow}en{5ty}eo{17sy5ty5ow}ep{17sy5ty5ow}es{17sy5ty5qs}et{17sy5ty5ow5qs}eu{17sy5ty5ow5qs}ev{17sy5ty5ow5qs}6z{17sy5ty5ow5qs}fm{17sy5ty5ow5qs}fn{17sy5ty5ow5qs}fo{17sy5ty5ow5qs}fp{17sy5ty5qs}fq{17sy5ty5ow5qs}7r{5ow}fs{17sy5ty5ow5qs}ft{17sv5tv5ow}7m{5ow}fv{17sv5tv5ow}fw{17sv5tv5ow}}}"),"Helvetica-BoldOblique":d("{'widths'{k3s2q4scx1w201n3r201o6o201s1w201t1w201u1w201w3m201x3m201y3m2k1w2l2l202m2n2n3r2o3r2p5t202q6o2r1s2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v2l3w3u3x3u3y3u3z3x4k6l4l4s4m4s4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3r4v4s4w3x4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v2l5w1w5x2l5y3u5z3r6k2l6l3r6m3x6n3r6o3x6p3r6q2l6r3x6s3x6t1w6u1w6v3r6w1w6x5t6y3x6z3x7k3x7l3x7m2r7n3r7o2l7p3x7q3r7r4y7s3r7t3r7u3m7v2r7w1w7x2r7y3u202l3rcl4sal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3xbq3rbr1wbs2lbu2obv3rbz3xck4s202k3rcm4scn4sco4scp4scq6ocr4scs4mct4mcu4mcv4mcw1w2m2zcy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3res3ret3reu3rev3rew1wex1wey1wez1wfl3xfm3xfn3xfo3xfp3xfq3xfr3ufs3xft3xfu3xfv3xfw3xfz3r203k6o212m6o2dw2l2cq2l3t3r3u2l17s4m19m3r}'kerning'{cl{4qs5ku5ot5qs17sv5tv}201t{2ww4wy2yw}201w{2ks}201x{2ww4wy2yw}2k{201ts201xs}2w{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}2x{5ow5qs}2y{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}'fof'-6o7p{17su5tu5ot}ck{4qs5ku5ot5qs17sv5tv}4l{4qs5ku5ot5qs17sv5tv}cm{4qs5ku5ot5qs17sv5tv}cn{4qs5ku5ot5qs17sv5tv}co{4qs5ku5ot5qs17sv5tv}cp{4qs5ku5ot5qs17sv5tv}6l{17st5tt5os}17s{2kwclvcmvcnvcovcpv4lv4wwckv}5o{2kucltcmtcntcotcpt4lt4wtckt}5q{2ksclscmscnscoscps4ls4wvcks}5r{2ks4ws}5t{2kwclvcmvcnvcovcpv4lv4wwckv}eo{17st5tt5os}fu{17su5tu5ot}6p{17ss5ts}ek{17st5tt5os}el{17st5tt5os}em{17st5tt5os}en{17st5tt5os}6o{201ts}ep{17st5tt5os}es{17ss5ts}et{17ss5ts}eu{17ss5ts}ev{17ss5ts}6z{17su5tu5os5qt}fm{17su5tu5os5qt}fn{17su5tu5os5qt}fo{17su5tu5os5qt}fp{17su5tu5os5qt}fq{17su5tu5os5qt}fs{17su5tu5os5qt}ft{17su5tu5ot}7m{5os}fv{17su5tu5ot}fw{17su5tu5ot}}}"),ZapfDingbats:d("{'widths'{k4u2k1w'fof'6o}'kerning'{'fof'-6o}}"),"Courier-Bold":d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Times-Italic":d("{'widths'{k3n2q4ycx2l201n3m201o5t201s2l201t2l201u2l201w3r201x3r201y3r2k1t2l2l202m2n2n3m2o3m2p5n202q5t2r1p2s2l2t2l2u3m2v4n2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v2l3w4n3x4n3y4n3z3m4k5w4l3x4m3x4n4m4o4s4p3x4q3x4r4s4s4s4t2l4u2w4v4m4w3r4x5n4y4m4z4s5k3x5l4s5m3x5n3m5o3r5p4s5q3x5r5n5s3x5t3r5u3r5v2r5w1w5x2r5y2u5z3m6k2l6l3m6m3m6n2w6o3m6p2w6q1w6r3m6s3m6t1w6u1w6v2w6w1w6x4s6y3m6z3m7k3m7l3m7m2r7n2r7o1w7p3m7q2w7r4m7s2w7t2w7u2r7v2s7w1v7x2s7y3q202l3mcl3xal2ram3man3mao3map3mar3mas2lat4wau1vav3maw4nay4waz2lbk2sbl4n'fof'6obo2lbp3mbq3obr1tbs2lbu1zbv3mbz3mck3x202k3mcm3xcn3xco3xcp3xcq5tcr4mcs3xct3xcu3xcv3xcw2l2m2ucy2lcz2ldl4mdm4sdn4sdo4sdp4sdq4sds4sdt4sdu4sdv4sdw4sdz3mek3mel3mem3men3meo3mep3meq4mer2wes2wet2weu2wev2wew1wex1wey1wez1wfl3mfm3mfn3mfo3mfp3mfq3mfr4nfs3mft3mfu3mfv3mfw3mfz2w203k6o212m6m2dw2l2cq2l3t3m3u2l17s3r19m3m}'kerning'{cl{5kt4qw}201s{201sw}201t{201tw2wy2yy6q-t}201x{2wy2yy}2k{201tw}2w{7qs4qy7rs5ky7mw5os5qx5ru17su5tu}2x{17ss5ts5os}2y{7qs4qy7rs5ky7mw5os5qx5ru17su5tu}'fof'-6o6t{17ss5ts5qs}7t{5os}3v{5qs}7p{17su5tu5qs}ck{5kt4qw}4l{5kt4qw}cm{5kt4qw}cn{5kt4qw}co{5kt4qw}cp{5kt4qw}6l{4qs5ks5ou5qw5ru17su5tu}17s{2ks}5q{ckvclvcmvcnvcovcpv4lv}5r{ckuclucmucnucoucpu4lu}5t{2ks}6p{4qs5ks5ou5qw5ru17su5tu}ek{4qs5ks5ou5qw5ru17su5tu}el{4qs5ks5ou5qw5ru17su5tu}em{4qs5ks5ou5qw5ru17su5tu}en{4qs5ks5ou5qw5ru17su5tu}eo{4qs5ks5ou5qw5ru17su5tu}ep{4qs5ks5ou5qw5ru17su5tu}es{5ks5qs4qs}et{4qs5ks5ou5qw5ru17su5tu}eu{4qs5ks5qw5ru17su5tu}ev{5ks5qs4qs}ex{17ss5ts5qs}6z{4qv5ks5ou5qw5ru17su5tu}fm{4qv5ks5ou5qw5ru17su5tu}fn{4qv5ks5ou5qw5ru17su5tu}fo{4qv5ks5ou5qw5ru17su5tu}fp{4qv5ks5ou5qw5ru17su5tu}fq{4qv5ks5ou5qw5ru17su5tu}7r{5os}fs{4qv5ks5ou5qw5ru17su5tu}ft{17su5tu5qs}fu{17su5tu5qs}fv{17su5tu5qs}fw{17su5tu5qs}}}"),"Times-Roman":d("{'widths'{k3n2q4ycx2l201n3m201o6o201s2l201t2l201u2l201w2w201x2w201y2w2k1t2l2l202m2n2n3m2o3m2p5n202q6o2r1m2s2l2t2l2u3m2v3s2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v1w3w3s3x3s3y3s3z2w4k5w4l4s4m4m4n4m4o4s4p3x4q3r4r4s4s4s4t2l4u2r4v4s4w3x4x5t4y4s4z4s5k3r5l4s5m4m5n3r5o3x5p4s5q4s5r5y5s4s5t4s5u3x5v2l5w1w5x2l5y2z5z3m6k2l6l2w6m3m6n2w6o3m6p2w6q2l6r3m6s3m6t1w6u1w6v3m6w1w6x4y6y3m6z3m7k3m7l3m7m2l7n2r7o1w7p3m7q3m7r4s7s3m7t3m7u2w7v3k7w1o7x3k7y3q202l3mcl4sal2lam3man3mao3map3mar3mas2lat4wau1vav3maw3say4waz2lbk2sbl3s'fof'6obo2lbp3mbq2xbr1tbs2lbu1zbv3mbz2wck4s202k3mcm4scn4sco4scp4scq5tcr4mcs3xct3xcu3xcv3xcw2l2m2tcy2lcz2ldl4sdm4sdn4sdo4sdp4sdq4sds4sdt4sdu4sdv4sdw4sdz3mek2wel2wem2wen2weo2wep2weq4mer2wes2wet2weu2wev2wew1wex1wey1wez1wfl3mfm3mfn3mfo3mfp3mfq3mfr3sfs3mft3mfu3mfv3mfw3mfz3m203k6o212m6m2dw2l2cq2l3t3m3u1w17s4s19m3m}'kerning'{cl{4qs5ku17sw5ou5qy5rw201ss5tw201ws}201s{201ss}201t{ckw4lwcmwcnwcowcpwclw4wu201ts}2k{201ts}2w{4qs5kw5os5qx5ru17sx5tx}2x{17sw5tw5ou5qu}2y{4qs5kw5os5qx5ru17sx5tx}'fof'-6o7t{ckuclucmucnucoucpu4lu5os5rs}3u{17su5tu5qs}3v{17su5tu5qs}7p{17sw5tw5qs}ck{4qs5ku17sw5ou5qy5rw201ss5tw201ws}4l{4qs5ku17sw5ou5qy5rw201ss5tw201ws}cm{4qs5ku17sw5ou5qy5rw201ss5tw201ws}cn{4qs5ku17sw5ou5qy5rw201ss5tw201ws}co{4qs5ku17sw5ou5qy5rw201ss5tw201ws}cp{4qs5ku17sw5ou5qy5rw201ss5tw201ws}6l{17su5tu5os5qw5rs}17s{2ktclvcmvcnvcovcpv4lv4wuckv}5o{ckwclwcmwcnwcowcpw4lw4wu}5q{ckyclycmycnycoycpy4ly4wu5ms}5r{cktcltcmtcntcotcpt4lt4ws}5t{2ktclvcmvcnvcovcpv4lv4wuckv}7q{cksclscmscnscoscps4ls}6p{17su5tu5qw5rs}ek{5qs5rs}el{17su5tu5os5qw5rs}em{17su5tu5os5qs5rs}en{17su5qs5rs}eo{5qs5rs}ep{17su5tu5os5qw5rs}es{5qs}et{17su5tu5qw5rs}eu{17su5tu5qs5rs}ev{5qs}6z{17sv5tv5os5qx5rs}fm{5os5qt5rs}fn{17sv5tv5os5qx5rs}fo{17sv5tv5os5qx5rs}fp{5os5qt5rs}fq{5os5qt5rs}7r{ckuclucmucnucoucpu4lu5os}fs{17sv5tv5os5qx5rs}ft{17ss5ts5qs}fu{17sw5tw5qs}fv{17sw5tw5qs}fw{17ss5ts5qs}fz{ckuclucmucnucoucpu4lu5os5rs}}}"),"Helvetica-Oblique":d("{'widths'{k3p2q4mcx1w201n3r201o6o201s1q201t1q201u1q201w2l201x2l201y2l2k1w2l1w202m2n2n3r2o3r2p5t202q6o2r1n2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v1w3w3u3x3u3y3u3z3r4k6p4l4m4m4m4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3m4v4m4w3r4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v1w5w1w5x1w5y2z5z3r6k2l6l3r6m3r6n3m6o3r6p3r6q1w6r3r6s3r6t1q6u1q6v3m6w1q6x5n6y3r6z3r7k3r7l3r7m2l7n3m7o1w7p3r7q3m7r4s7s3m7t3m7u3m7v2l7w1u7x2l7y3u202l3rcl4mal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3rbr1wbs2lbu2obv3rbz3xck4m202k3rcm4mcn4mco4mcp4mcq6ocr4scs4mct4mcu4mcv4mcw1w2m2ncy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3mes3ret3reu3rev3rew1wex1wey1wez1wfl3rfm3rfn3rfo3rfp3rfq3rfr3ufs3xft3rfu3rfv3rfw3rfz3m203k6o212m6o2dw2l2cq2l3t3r3u1w17s4m19m3r}'kerning'{5q{4wv}cl{4qs5kw5ow5qs17sv5tv}201t{2wu4w1k2yu}201x{2wu4wy2yu}17s{2ktclucmucnu4otcpu4lu4wycoucku}2w{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}2x{17sy5ty5oy5qs}2y{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}'fof'-6o7p{17sv5tv5ow}ck{4qs5kw5ow5qs17sv5tv}4l{4qs5kw5ow5qs17sv5tv}cm{4qs5kw5ow5qs17sv5tv}cn{4qs5kw5ow5qs17sv5tv}co{4qs5kw5ow5qs17sv5tv}cp{4qs5kw5ow5qs17sv5tv}6l{17sy5ty5ow}do{17st5tt}4z{17st5tt}7s{fst}dm{17st5tt}dn{17st5tt}5o{ckwclwcmwcnwcowcpw4lw4wv}dp{17st5tt}dq{17st5tt}7t{5ow}ds{17st5tt}5t{2ktclucmucnu4otcpu4lu4wycoucku}fu{17sv5tv5ow}6p{17sy5ty5ow5qs}ek{17sy5ty5ow}el{17sy5ty5ow}em{17sy5ty5ow}en{5ty}eo{17sy5ty5ow}ep{17sy5ty5ow}es{17sy5ty5qs}et{17sy5ty5ow5qs}eu{17sy5ty5ow5qs}ev{17sy5ty5ow5qs}6z{17sy5ty5ow5qs}fm{17sy5ty5ow5qs}fn{17sy5ty5ow5qs}fo{17sy5ty5ow5qs}fp{17sy5ty5qs}fq{17sy5ty5ow5qs}7r{5ow}fs{17sy5ty5ow5qs}ft{17sv5tv5ow}7m{5ow}fv{17sv5tv5ow}fw{17sv5tv5ow}}}")}};e.events.push(["addFont",function(y){var p=y.font,w=h.Unicode[p.postScriptName];w&&(p.metadata.Unicode={},p.metadata.Unicode.widths=w.widths,p.metadata.Unicode.kerning=w.kerning);var b=f.Unicode[p.postScriptName];b&&(p.metadata.Unicode.encoding=b,p.encoding=b.codePages[0])}])}(He.API),function(e){var t=function(a){for(var r=a.length,n=new Uint8Array(r),s=0;s<r;s++)n[s]=a.charCodeAt(s);return n};e.API.events.push(["addFont",function(a){var r=void 0,n=a.font,s=a.instance;if(!n.isStandardFont){if(s===void 0)throw new Error("Font does not exist in vFS, import fonts or remove declaration doc.addFont('"+n.postScriptName+"').");if(typeof(r=s.existsFileInVFS(n.postScriptName)===!1?s.loadFile(n.postScriptName):s.getFileFromVFS(n.postScriptName))!="string")throw new Error("Font is not stored as string-data in vFS, import fonts or remove declaration doc.addFont('"+n.postScriptName+"').");(function(l,i){i=/^\x00\x01\x00\x00/.test(i)?t(i):t(Fo(i)),l.metadata=e.API.TTFFont.open(i),l.metadata.Unicode=l.metadata.Unicode||{encoding:{},kerning:{},widths:[]},l.metadata.glyIdsUsed=[0]})(n,r)}}])}(He),He.API.addSvgAsImage=function(e,t,a,r,n,s,l,i){if(isNaN(t)||isNaN(a))throw Mt.error("jsPDF.addSvgAsImage: Invalid coordinates",arguments),new Error("Invalid coordinates passed to jsPDF.addSvgAsImage");if(isNaN(r)||isNaN(n))throw Mt.error("jsPDF.addSvgAsImage: Invalid measurements",arguments),new Error("Invalid measurements (width and/or height) passed to jsPDF.addSvgAsImage");var d=document.createElement("canvas");d.width=r,d.height=n;var c=d.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,d.width,d.height);var f={ignoreMouse:!0,ignoreAnimation:!0,ignoreDimensions:!0},h=this;return(Qe.canvg?Promise.resolve(Qe.canvg):Yl(()=>import("./index.es-BLRb_NaV.js"),[])).catch(function(y){return Promise.reject(new Error("Could not load canvg: "+y))}).then(function(y){return y.default?y.default:y}).then(function(y){return y.fromString(c,e,f)},function(){return Promise.reject(new Error("Could not load canvg."))}).then(function(y){return y.render(f)}).then(function(){h.addImage(d.toDataURL("image/jpeg",1),t,a,r,n,l,i)})},He.API.putTotalPages=function(e){var t,a=0;parseInt(this.internal.getFont().id.substr(1),10)<15?(t=new RegExp(e,"g"),a=this.internal.getNumberOfPages()):(t=new RegExp(this.pdfEscape16(e,this.internal.getFont()),"g"),a=this.pdfEscape16(this.internal.getNumberOfPages()+"",this.internal.getFont()));for(var r=1;r<=this.internal.getNumberOfPages();r++)for(var n=0;n<this.internal.pages[r].length;n++)this.internal.pages[r][n]=this.internal.pages[r][n].replace(t,a);return this},He.API.viewerPreferences=function(e,t){var a;e=e||{},t=t||!1;var r,n,s,l={HideToolbar:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},HideMenubar:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},HideWindowUI:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},FitWindow:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},CenterWindow:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},DisplayDocTitle:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.4},NonFullScreenPageMode:{defaultValue:"UseNone",value:"UseNone",type:"name",explicitSet:!1,valueSet:["UseNone","UseOutlines","UseThumbs","UseOC"],pdfVersion:1.3},Direction:{defaultValue:"L2R",value:"L2R",type:"name",explicitSet:!1,valueSet:["L2R","R2L"],pdfVersion:1.3},ViewArea:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},ViewClip:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},PrintArea:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},PrintClip:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},PrintScaling:{defaultValue:"AppDefault",value:"AppDefault",type:"name",explicitSet:!1,valueSet:["AppDefault","None"],pdfVersion:1.6},Duplex:{defaultValue:"",value:"none",type:"name",explicitSet:!1,valueSet:["Simplex","DuplexFlipShortEdge","DuplexFlipLongEdge","none"],pdfVersion:1.7},PickTrayByPDFSize:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.7},PrintPageRange:{defaultValue:"",value:"",type:"array",explicitSet:!1,valueSet:null,pdfVersion:1.7},NumCopies:{defaultValue:1,value:1,type:"integer",explicitSet:!1,valueSet:null,pdfVersion:1.7}},i=Object.keys(l),d=[],c=0,f=0,h=0;function y(w,b){var _,S=!1;for(_=0;_<w.length;_+=1)w[_]===b&&(S=!0);return S}if(this.internal.viewerpreferences===void 0&&(this.internal.viewerpreferences={},this.internal.viewerpreferences.configuration=JSON.parse(JSON.stringify(l)),this.internal.viewerpreferences.isSubscribed=!1),a=this.internal.viewerpreferences.configuration,e==="reset"||t===!0){var p=i.length;for(h=0;h<p;h+=1)a[i[h]].value=a[i[h]].defaultValue,a[i[h]].explicitSet=!1}if(jt(e)==="object"){for(n in e)if(s=e[n],y(i,n)&&s!==void 0){if(a[n].type==="boolean"&&typeof s=="boolean")a[n].value=s;else if(a[n].type==="name"&&y(a[n].valueSet,s))a[n].value=s;else if(a[n].type==="integer"&&Number.isInteger(s))a[n].value=s;else if(a[n].type==="array"){for(c=0;c<s.length;c+=1)if(r=!0,s[c].length===1&&typeof s[c][0]=="number")d.push(String(s[c]-1));else if(s[c].length>1){for(f=0;f<s[c].length;f+=1)typeof s[c][f]!="number"&&(r=!1);r===!0&&d.push([s[c][0]-1,s[c][1]-1].join(" "))}a[n].value="["+d.join(" ")+"]"}else a[n].value=a[n].defaultValue;a[n].explicitSet=!0}}return this.internal.viewerpreferences.isSubscribed===!1&&(this.internal.events.subscribe("putCatalog",function(){var w,b=[];for(w in a)a[w].explicitSet===!0&&(a[w].type==="name"?b.push("/"+w+" /"+a[w].value):b.push("/"+w+" "+a[w].value));b.length!==0&&this.internal.write(`/ViewerPreferences
<<
`+b.join(`
`)+`
>>`)}),this.internal.viewerpreferences.isSubscribed=!0),this.internal.viewerpreferences.configuration=a,this},function(e){var t=function(){var r='<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:jspdf="'+this.internal.__metadata__.namespaceuri+'"><jspdf:metadata>',n=unescape(encodeURIComponent('<x:xmpmeta xmlns:x="adobe:ns:meta/">')),s=unescape(encodeURIComponent(r)),l=unescape(encodeURIComponent(this.internal.__metadata__.metadata)),i=unescape(encodeURIComponent("</jspdf:metadata></rdf:Description></rdf:RDF>")),d=unescape(encodeURIComponent("</x:xmpmeta>")),c=s.length+l.length+i.length+n.length+d.length;this.internal.__metadata__.metadata_object_number=this.internal.newObject(),this.internal.write("<< /Type /Metadata /Subtype /XML /Length "+c+" >>"),this.internal.write("stream"),this.internal.write(n+s+l+i+d),this.internal.write("endstream"),this.internal.write("endobj")},a=function(){this.internal.__metadata__.metadata_object_number&&this.internal.write("/Metadata "+this.internal.__metadata__.metadata_object_number+" 0 R")};e.addMetadata=function(r,n){return this.internal.__metadata__===void 0&&(this.internal.__metadata__={metadata:r,namespaceuri:n||"http://jspdf.default.namespaceuri/"},this.internal.events.subscribe("putCatalog",a),this.internal.events.subscribe("postPutResources",t)),this}}(He.API),function(e){var t=e.API,a=t.pdfEscape16=function(s,l){for(var i,d=l.metadata.Unicode.widths,c=["","0","00","000","0000"],f=[""],h=0,y=s.length;h<y;++h){if(i=l.metadata.characterToGlyph(s.charCodeAt(h)),l.metadata.glyIdsUsed.push(i),l.metadata.toUnicode[i]=s.charCodeAt(h),d.indexOf(i)==-1&&(d.push(i),d.push([parseInt(l.metadata.widthOfGlyph(i),10)])),i=="0")return f.join("");i=i.toString(16),f.push(c[4-i.length],i)}return f.join("")},r=function(s){var l,i,d,c,f,h,y;for(f=`/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo <<
  /Registry (Adobe)
  /Ordering (UCS)
  /Supplement 0
>> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000><ffff>
endcodespacerange`,d=[],h=0,y=(i=Object.keys(s).sort(function(p,w){return p-w})).length;h<y;h++)l=i[h],d.length>=100&&(f+=`
`+d.length+` beginbfchar
`+d.join(`
`)+`
endbfchar`,d=[]),s[l]!==void 0&&s[l]!==null&&typeof s[l].toString=="function"&&(c=("0000"+s[l].toString(16)).slice(-4),l=("0000"+(+l).toString(16)).slice(-4),d.push("<"+l+"><"+c+">"));return d.length&&(f+=`
`+d.length+` beginbfchar
`+d.join(`
`)+`
endbfchar
`),f+`endcmap
CMapName currentdict /CMap defineresource pop
end
end`};t.events.push(["putFont",function(s){(function(l){var i=l.font,d=l.out,c=l.newObject,f=l.putStream;if(i.metadata instanceof e.API.TTFFont&&i.encoding==="Identity-H"){for(var h=i.metadata.Unicode.widths,y=i.metadata.subset.encode(i.metadata.glyIdsUsed,1),p="",w=0;w<y.length;w++)p+=String.fromCharCode(y[w]);var b=c();f({data:p,addLength1:!0,objectId:b}),d("endobj");var _=c();f({data:r(i.metadata.toUnicode),addLength1:!0,objectId:_}),d("endobj");var S=c();d("<<"),d("/Type /FontDescriptor"),d("/FontName /"+qs(i.fontName)),d("/FontFile2 "+b+" 0 R"),d("/FontBBox "+e.API.PDFObject.convert(i.metadata.bbox)),d("/Flags "+i.metadata.flags),d("/StemV "+i.metadata.stemV),d("/ItalicAngle "+i.metadata.italicAngle),d("/Ascent "+i.metadata.ascender),d("/Descent "+i.metadata.decender),d("/CapHeight "+i.metadata.capHeight),d(">>"),d("endobj");var A=c();d("<<"),d("/Type /Font"),d("/BaseFont /"+qs(i.fontName)),d("/FontDescriptor "+S+" 0 R"),d("/W "+e.API.PDFObject.convert(h)),d("/CIDToGIDMap /Identity"),d("/DW 1000"),d("/Subtype /CIDFontType2"),d("/CIDSystemInfo"),d("<<"),d("/Supplement 0"),d("/Registry (Adobe)"),d("/Ordering ("+i.encoding+")"),d(">>"),d(">>"),d("endobj"),i.objectNumber=c(),d("<<"),d("/Type /Font"),d("/Subtype /Type0"),d("/ToUnicode "+_+" 0 R"),d("/BaseFont /"+qs(i.fontName)),d("/Encoding /"+i.encoding),d("/DescendantFonts ["+A+" 0 R]"),d(">>"),d("endobj"),i.isAlreadyPutted=!0}})(s)}]),t.events.push(["putFont",function(s){(function(l){var i=l.font,d=l.out,c=l.newObject,f=l.putStream;if(i.metadata instanceof e.API.TTFFont&&i.encoding==="WinAnsiEncoding"){for(var h=i.metadata.rawData,y="",p=0;p<h.length;p++)y+=String.fromCharCode(h[p]);var w=c();f({data:y,addLength1:!0,objectId:w}),d("endobj");var b=c();f({data:r(i.metadata.toUnicode),addLength1:!0,objectId:b}),d("endobj");var _=c();d("<<"),d("/Descent "+i.metadata.decender),d("/CapHeight "+i.metadata.capHeight),d("/StemV "+i.metadata.stemV),d("/Type /FontDescriptor"),d("/FontFile2 "+w+" 0 R"),d("/Flags 96"),d("/FontBBox "+e.API.PDFObject.convert(i.metadata.bbox)),d("/FontName /"+qs(i.fontName)),d("/ItalicAngle "+i.metadata.italicAngle),d("/Ascent "+i.metadata.ascender),d(">>"),d("endobj"),i.objectNumber=c();for(var S=0;S<i.metadata.hmtx.widths.length;S++)i.metadata.hmtx.widths[S]=parseInt(i.metadata.hmtx.widths[S]*(1e3/i.metadata.head.unitsPerEm));d("<</Subtype/TrueType/Type/Font/ToUnicode "+b+" 0 R/BaseFont/"+qs(i.fontName)+"/FontDescriptor "+_+" 0 R/Encoding/"+i.encoding+" /FirstChar 29 /LastChar 255 /Widths "+e.API.PDFObject.convert(i.metadata.hmtx.widths)+">>"),d("endobj"),i.isAlreadyPutted=!0}})(s)}]);var n=function(s){var l,i=s.text||"",d=s.x,c=s.y,f=s.options||{},h=s.mutex||{},y=h.pdfEscape,p=h.activeFontKey,w=h.fonts,b=p,_="",S=0,A="",L=w[b].encoding;if(w[b].encoding!=="Identity-H")return{text:i,x:d,y:c,options:f,mutex:h};for(A=i,b=p,Array.isArray(i)&&(A=i[0]),S=0;S<A.length;S+=1)w[b].metadata.hasOwnProperty("cmap")&&(l=w[b].metadata.cmap.unicode.codeMap[A[S].charCodeAt(0)]),l||A[S].charCodeAt(0)<256&&w[b].metadata.hasOwnProperty("Unicode")?_+=A[S]:_+="";var k="";return parseInt(b.slice(1))<14||L==="WinAnsiEncoding"?k=y(_,b).split("").map(function(I){return I.charCodeAt(0).toString(16)}).join(""):L==="Identity-H"&&(k=a(_,w[b])),h.isHex=!0,{text:k,x:d,y:c,options:f,mutex:h}};t.events.push(["postProcessText",function(s){var l=s.text||"",i=[],d={text:l,x:s.x,y:s.y,options:s.options,mutex:s.mutex};if(Array.isArray(l)){var c=0;for(c=0;c<l.length;c+=1)Array.isArray(l[c])&&l[c].length===3?i.push([n(Object.assign({},d,{text:l[c][0]})).text,l[c][1],l[c][2]]):i.push(n(Object.assign({},d,{text:l[c]})).text);s.text=i}else s.text=n(Object.assign({},d,{text:l})).text}])}(He),function(e){var t=function(){return this.internal.vFS===void 0&&(this.internal.vFS={}),!0};e.existsFileInVFS=function(a){return t.call(this),this.internal.vFS[a]!==void 0},e.addFileToVFS=function(a,r){return t.call(this),this.internal.vFS[a]=r,this},e.getFileFromVFS=function(a){return t.call(this),this.internal.vFS[a]!==void 0?this.internal.vFS[a]:null}}(He.API),function(e){e.__bidiEngine__=e.prototype.__bidiEngine__=function(r){var n,s,l,i,d,c,f,h=t,y=[[0,3,0,1,0,0,0],[0,3,0,1,2,2,0],[0,3,0,17,2,0,1],[0,3,5,5,4,1,0],[0,3,21,21,4,0,1],[0,3,5,5,4,2,0]],p=[[2,0,1,1,0,1,0],[2,0,1,1,0,2,0],[2,0,2,1,3,2,0],[2,0,2,33,3,1,1]],w={L:0,R:1,EN:2,AN:3,N:4,B:5,S:6},b={0:0,5:1,6:2,7:3,32:4,251:5,254:6,255:7},_=["(",")","(","<",">","<","[","]","[","{","}","{","«","»","«","‹","›","‹","⁅","⁆","⁅","⁽","⁾","⁽","₍","₎","₍","≤","≥","≤","〈","〉","〈","﹙","﹚","﹙","﹛","﹜","﹛","﹝","﹞","﹝","﹤","﹥","﹤"],S=new RegExp(/^([1-4|9]|1[0-9]|2[0-9]|3[0168]|4[04589]|5[012]|7[78]|159|16[0-9]|17[0-2]|21[569]|22[03489]|250)$/),A=!1,L=0;this.__bidiEngine__={};var k=function(P){var C=P.charCodeAt(),M=C>>8,D=b[M];return D!==void 0?h[256*D+(255&C)]:M===252||M===253?"AL":S.test(M)?"L":M===8?"R":"N"},I=function(P){for(var C,M=0;M<P.length;M++){if((C=k(P.charAt(M)))==="L")return!1;if(C==="R")return!0}return!1},j=function(P,C,M,D){var Q,le,se,X,ce=C[D];switch(ce){case"L":case"R":case"LRE":case"RLE":case"LRO":case"RLO":case"PDF":A=!1;break;case"N":case"AN":break;case"EN":A&&(ce="AN");break;case"AL":A=!0,ce="R";break;case"WS":case"BN":ce="N";break;case"CS":D<1||D+1>=C.length||(Q=M[D-1])!=="EN"&&Q!=="AN"||(le=C[D+1])!=="EN"&&le!=="AN"?ce="N":A&&(le="AN"),ce=le===Q?le:"N";break;case"ES":ce=(Q=D>0?M[D-1]:"B")==="EN"&&D+1<C.length&&C[D+1]==="EN"?"EN":"N";break;case"ET":if(D>0&&M[D-1]==="EN"){ce="EN";break}if(A){ce="N";break}for(se=D+1,X=C.length;se<X&&C[se]==="ET";)se++;ce=se<X&&C[se]==="EN"?"EN":"N";break;case"NSM":if(l&&!i){for(X=C.length,se=D+1;se<X&&C[se]==="NSM";)se++;if(se<X){var me=P[D],re=me>=1425&&me<=2303||me===64286;if(Q=C[se],re&&(Q==="R"||Q==="AL")){ce="R";break}}}ce=D<1||(Q=C[D-1])==="B"?"N":M[D-1];break;case"B":A=!1,n=!0,ce=L;break;case"S":s=!0,ce="N"}return ce},W=function(P,C,M){var D=P.split("");return M&&F(D,M,{hiLevel:L}),D.reverse(),C&&C.reverse(),D.join("")},F=function(P,C,M){var D,Q,le,se,X,ce=-1,me=P.length,re=0,v=[],O=L?p:y,V=[];for(A=!1,n=!1,s=!1,Q=0;Q<me;Q++)V[Q]=k(P[Q]);for(le=0;le<me;le++){if(X=re,v[le]=j(P,V,v,le),D=240&(re=O[X][w[v[le]]]),re&=15,C[le]=se=O[re][5],D>0)if(D===16){for(Q=ce;Q<le;Q++)C[Q]=1;ce=-1}else ce=-1;if(O[re][6])ce===-1&&(ce=le);else if(ce>-1){for(Q=ce;Q<le;Q++)C[Q]=se;ce=-1}V[le]==="B"&&(C[le]=0),M.hiLevel|=se}s&&function(Y,U,Z){for(var de=0;de<Z;de++)if(Y[de]==="S"){U[de]=L;for(var ie=de-1;ie>=0&&Y[ie]==="WS";ie--)U[ie]=L}}(V,C,me)},q=function(P,C,M,D,Q){if(!(Q.hiLevel<P)){if(P===1&&L===1&&!n)return C.reverse(),void(M&&M.reverse());for(var le,se,X,ce,me=C.length,re=0;re<me;){if(D[re]>=P){for(X=re+1;X<me&&D[X]>=P;)X++;for(ce=re,se=X-1;ce<se;ce++,se--)le=C[ce],C[ce]=C[se],C[se]=le,M&&(le=M[ce],M[ce]=M[se],M[se]=le);re=X}re++}}},J=function(P,C,M){var D=P.split(""),Q={hiLevel:L};return M||(M=[]),F(D,M,Q),function(le,se,X){if(X.hiLevel!==0&&f)for(var ce,me=0;me<le.length;me++)se[me]===1&&(ce=_.indexOf(le[me]))>=0&&(le[me]=_[ce+1])}(D,M,Q),q(2,D,C,M,Q),q(1,D,C,M,Q),D.join("")};return this.__bidiEngine__.doBidiReorder=function(P,C,M){if(function(Q,le){if(le)for(var se=0;se<Q.length;se++)le[se]=se;i===void 0&&(i=I(Q)),c===void 0&&(c=I(Q))}(P,C),l||!d||c)if(l&&d&&i^c)L=i?1:0,P=W(P,C,M);else if(!l&&d&&c)L=i?1:0,P=J(P,C,M),P=W(P,C);else if(!l||i||d||c){if(l&&!d&&i^c)P=W(P,C),i?(L=0,P=J(P,C,M)):(L=1,P=J(P,C,M),P=W(P,C));else if(l&&i&&!d&&c)L=1,P=J(P,C,M),P=W(P,C);else if(!l&&!d&&i^c){var D=f;i?(L=1,P=J(P,C,M),L=0,f=!1,P=J(P,C,M),f=D):(L=0,P=J(P,C,M),P=W(P,C),L=1,f=!1,P=J(P,C,M),f=D,P=W(P,C))}}else L=0,P=J(P,C,M);else L=i?1:0,P=J(P,C,M);return P},this.__bidiEngine__.setOptions=function(P){P&&(l=P.isInputVisual,d=P.isOutputVisual,i=P.isInputRtl,c=P.isOutputRtl,f=P.isSymmetricSwapping)},this.__bidiEngine__.setOptions(r),this.__bidiEngine__};var t=["BN","BN","BN","BN","BN","BN","BN","BN","BN","S","B","S","WS","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","B","B","B","S","WS","N","N","ET","ET","ET","N","N","N","N","N","ES","CS","ES","CS","CS","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","CS","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","BN","BN","BN","BN","BN","BN","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","CS","N","ET","ET","ET","ET","N","N","N","N","L","N","N","BN","N","N","ET","ET","EN","EN","N","L","N","N","N","EN","L","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","N","N","N","N","N","ET","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","R","NSM","R","NSM","NSM","R","NSM","NSM","R","NSM","N","N","N","N","N","N","N","N","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","N","N","N","N","N","R","R","R","R","R","N","N","N","N","N","N","N","N","N","N","N","AN","AN","AN","AN","AN","AN","N","N","AL","ET","ET","AL","CS","AL","N","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AL","AL","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AN","AN","AN","AN","AN","AN","AN","AN","AN","AN","ET","AN","AN","AL","AL","AL","NSM","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AN","N","NSM","NSM","NSM","NSM","NSM","NSM","AL","AL","NSM","NSM","N","NSM","NSM","NSM","NSM","AL","AL","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","N","AL","AL","NSM","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AL","N","N","N","N","N","N","N","N","N","N","N","N","N","N","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","R","R","N","N","N","N","R","N","N","N","N","N","WS","WS","WS","WS","WS","WS","WS","WS","WS","WS","WS","BN","BN","BN","L","R","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","WS","B","LRE","RLE","PDF","LRO","RLO","CS","ET","ET","ET","ET","ET","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","CS","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","WS","BN","BN","BN","BN","BN","N","LRI","RLI","FSI","PDI","BN","BN","BN","BN","BN","BN","EN","L","N","N","EN","EN","EN","EN","EN","EN","ES","ES","N","N","N","L","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","ES","ES","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","L","L","L","L","L","L","L","N","N","N","N","N","N","N","N","N","N","N","N","L","L","L","L","L","N","N","N","N","N","R","NSM","R","R","R","R","R","R","R","R","R","R","ES","R","R","R","R","R","R","R","R","R","R","R","R","R","N","R","R","R","R","R","N","R","N","R","R","N","R","R","N","R","R","R","R","R","R","R","R","R","R","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","CS","N","CS","N","N","CS","N","N","N","N","N","N","N","N","N","ET","N","N","ES","ES","N","N","N","N","N","ET","ET","N","N","N","N","N","AL","AL","AL","AL","AL","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","N","N","BN","N","N","N","ET","ET","ET","N","N","N","N","N","ES","CS","ES","CS","CS","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","CS","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","N","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","L","L","L","L","L","L","N","N","L","L","L","L","L","L","N","N","L","L","L","L","L","L","N","N","L","L","L","N","N","N","ET","ET","N","N","N","ET","ET","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N"],a=new e.__bidiEngine__({isInputVisual:!0});e.API.events.push(["postProcessText",function(r){var n=r.text;r.x,r.y;var s=r.options||{};r.mutex,s.lang;var l=[];if(s.isInputVisual=typeof s.isInputVisual!="boolean"||s.isInputVisual,a.setOptions(s),Object.prototype.toString.call(n)==="[object Array]"){var i=0;for(l=[],i=0;i<n.length;i+=1)Object.prototype.toString.call(n[i])==="[object Array]"?l.push([a.doBidiReorder(n[i][0]),n[i][1],n[i][2]]):l.push([a.doBidiReorder(n[i])]);r.text=l}else r.text=a.doBidiReorder(n);a.setOptions({isInputVisual:!0})}])}(He),He.API.TTFFont=function(){function e(t){var a;if(this.rawData=t,a=this.contents=new Cn(t),this.contents.pos=4,a.readString(4)==="ttcf")throw new Error("TTCF not supported.");a.pos=0,this.parse(),this.subset=new jv(this),this.registerTTF()}return e.open=function(t){return new e(t)},e.prototype.parse=function(){return this.directory=new xv(this.contents),this.head=new vv(this),this.name=new _v(this),this.cmap=new Hm(this),this.toUnicode={},this.hhea=new wv(this),this.maxp=new Av(this),this.hmtx=new Pv(this),this.post=new Sv(this),this.os2=new kv(this),this.loca=new Ev(this),this.glyf=new Nv(this),this.ascender=this.os2.exists&&this.os2.ascender||this.hhea.ascender,this.decender=this.os2.exists&&this.os2.decender||this.hhea.decender,this.lineGap=this.os2.exists&&this.os2.lineGap||this.hhea.lineGap,this.bbox=[this.head.xMin,this.head.yMin,this.head.xMax,this.head.yMax]},e.prototype.registerTTF=function(){var t,a,r,n,s;if(this.scaleFactor=1e3/this.head.unitsPerEm,this.bbox=(function(){var l,i,d,c;for(c=[],l=0,i=(d=this.bbox).length;l<i;l++)t=d[l],c.push(Math.round(t*this.scaleFactor));return c}).call(this),this.stemV=0,this.post.exists?(r=255&(n=this.post.italic_angle),32768&(a=n>>16)&&(a=-(1+(65535^a))),this.italicAngle=+(a+"."+r)):this.italicAngle=0,this.ascender=Math.round(this.ascender*this.scaleFactor),this.decender=Math.round(this.decender*this.scaleFactor),this.lineGap=Math.round(this.lineGap*this.scaleFactor),this.capHeight=this.os2.exists&&this.os2.capHeight||this.ascender,this.xHeight=this.os2.exists&&this.os2.xHeight||0,this.familyClass=(this.os2.exists&&this.os2.familyClass||0)>>8,this.isSerif=(s=this.familyClass)===1||s===2||s===3||s===4||s===5||s===7,this.isScript=this.familyClass===10,this.flags=0,this.post.isFixedPitch&&(this.flags|=1),this.isSerif&&(this.flags|=2),this.isScript&&(this.flags|=8),this.italicAngle!==0&&(this.flags|=64),this.flags|=32,!this.cmap.unicode)throw new Error("No unicode cmap for font")},e.prototype.characterToGlyph=function(t){var a;return((a=this.cmap.unicode)!=null?a.codeMap[t]:void 0)||0},e.prototype.widthOfGlyph=function(t){var a;return a=1e3/this.head.unitsPerEm,this.hmtx.forGlyph(t).advance*a},e.prototype.widthOfString=function(t,a,r){var n,s,l,i;for(l=0,s=0,i=(t=""+t).length;0<=i?s<i:s>i;s=0<=i?++s:--s)n=t.charCodeAt(s),l+=this.widthOfGlyph(this.characterToGlyph(n))+r*(1e3/a)||0;return l*(a/1e3)},e.prototype.lineHeight=function(t,a){var r;return a==null&&(a=!1),r=a?this.lineGap:0,(this.ascender+r-this.decender)/1e3*t},e}();var Lr,Cn=function(){function e(t){this.data=t??[],this.pos=0,this.length=this.data.length}return e.prototype.readByte=function(){return this.data[this.pos++]},e.prototype.writeByte=function(t){return this.data[this.pos++]=t},e.prototype.readUInt32=function(){return 16777216*this.readByte()+(this.readByte()<<16)+(this.readByte()<<8)+this.readByte()},e.prototype.writeUInt32=function(t){return this.writeByte(t>>>24&255),this.writeByte(t>>16&255),this.writeByte(t>>8&255),this.writeByte(255&t)},e.prototype.readInt32=function(){var t;return(t=this.readUInt32())>=2147483648?t-4294967296:t},e.prototype.writeInt32=function(t){return t<0&&(t+=4294967296),this.writeUInt32(t)},e.prototype.readUInt16=function(){return this.readByte()<<8|this.readByte()},e.prototype.writeUInt16=function(t){return this.writeByte(t>>8&255),this.writeByte(255&t)},e.prototype.readInt16=function(){var t;return(t=this.readUInt16())>=32768?t-65536:t},e.prototype.writeInt16=function(t){return t<0&&(t+=65536),this.writeUInt16(t)},e.prototype.readString=function(t){var a,r;for(r=[],a=0;0<=t?a<t:a>t;a=0<=t?++a:--a)r[a]=String.fromCharCode(this.readByte());return r.join("")},e.prototype.writeString=function(t){var a,r,n;for(n=[],a=0,r=t.length;0<=r?a<r:a>r;a=0<=r?++a:--a)n.push(this.writeByte(t.charCodeAt(a)));return n},e.prototype.readShort=function(){return this.readInt16()},e.prototype.writeShort=function(t){return this.writeInt16(t)},e.prototype.readLongLong=function(){var t,a,r,n,s,l,i,d;return t=this.readByte(),a=this.readByte(),r=this.readByte(),n=this.readByte(),s=this.readByte(),l=this.readByte(),i=this.readByte(),d=this.readByte(),128&t?-1*(72057594037927940*(255^t)+281474976710656*(255^a)+1099511627776*(255^r)+4294967296*(255^n)+16777216*(255^s)+65536*(255^l)+256*(255^i)+(255^d)+1):72057594037927940*t+281474976710656*a+1099511627776*r+4294967296*n+16777216*s+65536*l+256*i+d},e.prototype.writeLongLong=function(t){var a,r;return a=Math.floor(t/4294967296),r=4294967295&t,this.writeByte(a>>24&255),this.writeByte(a>>16&255),this.writeByte(a>>8&255),this.writeByte(255&a),this.writeByte(r>>24&255),this.writeByte(r>>16&255),this.writeByte(r>>8&255),this.writeByte(255&r)},e.prototype.readInt=function(){return this.readInt32()},e.prototype.writeInt=function(t){return this.writeInt32(t)},e.prototype.read=function(t){var a,r;for(a=[],r=0;0<=t?r<t:r>t;r=0<=t?++r:--r)a.push(this.readByte());return a},e.prototype.write=function(t){var a,r,n,s;for(s=[],r=0,n=t.length;r<n;r++)a=t[r],s.push(this.writeByte(a));return s},e}(),xv=function(){var e;function t(a){var r,n,s;for(this.scalarType=a.readInt(),this.tableCount=a.readShort(),this.searchRange=a.readShort(),this.entrySelector=a.readShort(),this.rangeShift=a.readShort(),this.tables={},n=0,s=this.tableCount;0<=s?n<s:n>s;n=0<=s?++n:--n)r={tag:a.readString(4),checksum:a.readInt(),offset:a.readInt(),length:a.readInt()},this.tables[r.tag]=r}return t.prototype.encode=function(a){var r,n,s,l,i,d,c,f,h,y,p,w,b;for(b in p=Object.keys(a).length,d=Math.log(2),h=16*Math.floor(Math.log(p)/d),l=Math.floor(h/d),f=16*p-h,(n=new Cn).writeInt(this.scalarType),n.writeShort(p),n.writeShort(h),n.writeShort(l),n.writeShort(f),s=16*p,c=n.pos+s,i=null,w=[],a)for(y=a[b],n.writeString(b),n.writeInt(e(y)),n.writeInt(c),n.writeInt(y.length),w=w.concat(y),b==="head"&&(i=c),c+=y.length;c%4;)w.push(0),c++;return n.write(w),r=2981146554-e(n.data),n.pos=i+8,n.writeUInt32(r),n.data},e=function(a){var r,n,s,l;for(a=Km.call(a);a.length%4;)a.push(0);for(s=new Cn(a),n=0,r=0,l=a.length;r<l;r=r+=4)n+=s.readUInt32();return 4294967295&n},t}(),yv={}.hasOwnProperty,Or=function(e,t){for(var a in t)yv.call(t,a)&&(e[a]=t[a]);function r(){this.constructor=e}return r.prototype=t.prototype,e.prototype=new r,e.__super__=t.prototype,e};Lr=function(){function e(t){var a;this.file=t,a=this.file.directory.tables[this.tag],this.exists=!!a,a&&(this.offset=a.offset,this.length=a.length,this.parse(this.file.contents))}return e.prototype.parse=function(){},e.prototype.encode=function(){},e.prototype.raw=function(){return this.exists?(this.file.contents.pos=this.offset,this.file.contents.read(this.length)):null},e}();var vv=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="head",e.prototype.parse=function(t){return t.pos=this.offset,this.version=t.readInt(),this.revision=t.readInt(),this.checkSumAdjustment=t.readInt(),this.magicNumber=t.readInt(),this.flags=t.readShort(),this.unitsPerEm=t.readShort(),this.created=t.readLongLong(),this.modified=t.readLongLong(),this.xMin=t.readShort(),this.yMin=t.readShort(),this.xMax=t.readShort(),this.yMax=t.readShort(),this.macStyle=t.readShort(),this.lowestRecPPEM=t.readShort(),this.fontDirectionHint=t.readShort(),this.indexToLocFormat=t.readShort(),this.glyphDataFormat=t.readShort()},e.prototype.encode=function(t){var a;return(a=new Cn).writeInt(this.version),a.writeInt(this.revision),a.writeInt(this.checkSumAdjustment),a.writeInt(this.magicNumber),a.writeShort(this.flags),a.writeShort(this.unitsPerEm),a.writeLongLong(this.created),a.writeLongLong(this.modified),a.writeShort(this.xMin),a.writeShort(this.yMin),a.writeShort(this.xMax),a.writeShort(this.yMax),a.writeShort(this.macStyle),a.writeShort(this.lowestRecPPEM),a.writeShort(this.fontDirectionHint),a.writeShort(t),a.writeShort(this.glyphDataFormat),a.data},e}(),Vp=function(){function e(t,a){var r,n,s,l,i,d,c,f,h,y,p,w,b,_,S,A,L;switch(this.platformID=t.readUInt16(),this.encodingID=t.readShort(),this.offset=a+t.readInt(),h=t.pos,t.pos=this.offset,this.format=t.readUInt16(),this.length=t.readUInt16(),this.language=t.readUInt16(),this.isUnicode=this.platformID===3&&this.encodingID===1&&this.format===4||this.platformID===0&&this.format===4,this.codeMap={},this.format){case 0:for(d=0;d<256;++d)this.codeMap[d]=t.readByte();break;case 4:for(p=t.readUInt16(),y=p/2,t.pos+=6,s=function(){var k,I;for(I=[],d=k=0;0<=y?k<y:k>y;d=0<=y?++k:--k)I.push(t.readUInt16());return I}(),t.pos+=2,b=function(){var k,I;for(I=[],d=k=0;0<=y?k<y:k>y;d=0<=y?++k:--k)I.push(t.readUInt16());return I}(),c=function(){var k,I;for(I=[],d=k=0;0<=y?k<y:k>y;d=0<=y?++k:--k)I.push(t.readUInt16());return I}(),f=function(){var k,I;for(I=[],d=k=0;0<=y?k<y:k>y;d=0<=y?++k:--k)I.push(t.readUInt16());return I}(),n=(this.length-t.pos+this.offset)/2,i=function(){var k,I;for(I=[],d=k=0;0<=n?k<n:k>n;d=0<=n?++k:--k)I.push(t.readUInt16());return I}(),d=S=0,L=s.length;S<L;d=++S)for(_=s[d],r=A=w=b[d];w<=_?A<=_:A>=_;r=w<=_?++A:--A)f[d]===0?l=r+c[d]:(l=i[f[d]/2+(r-w)-(y-d)]||0)!==0&&(l+=c[d]),this.codeMap[r]=65535&l}t.pos=h}return e.encode=function(t,a){var r,n,s,l,i,d,c,f,h,y,p,w,b,_,S,A,L,k,I,j,W,F,q,J,P,C,M,D,Q,le,se,X,ce,me,re,v,O,V,Y,U,Z,de,ie,he,Se,Pe;switch(D=new Cn,l=Object.keys(t).sort(function(Ne,Be){return Ne-Be}),a){case"macroman":for(b=0,_=function(){var Ne=[];for(w=0;w<256;++w)Ne.push(0);return Ne}(),A={0:0},s={},Q=0,ce=l.length;Q<ce;Q++)A[ie=t[n=l[Q]]]==null&&(A[ie]=++b),s[n]={old:t[n],new:A[t[n]]},_[n]=A[t[n]];return D.writeUInt16(1),D.writeUInt16(0),D.writeUInt32(12),D.writeUInt16(0),D.writeUInt16(262),D.writeUInt16(0),D.write(_),{charMap:s,subtable:D.data,maxGlyphID:b+1};case"unicode":for(C=[],h=[],L=0,A={},r={},S=c=null,le=0,me=l.length;le<me;le++)A[I=t[n=l[le]]]==null&&(A[I]=++L),r[n]={old:I,new:A[I]},i=A[I]-n,S!=null&&i===c||(S&&h.push(S),C.push(n),c=i),S=n;for(S&&h.push(S),h.push(65535),C.push(65535),J=2*(q=C.length),F=2*Math.pow(Math.log(q)/Math.LN2,2),y=Math.log(F/2)/Math.LN2,W=2*q-F,d=[],j=[],p=[],w=se=0,re=C.length;se<re;w=++se){if(P=C[w],f=h[w],P===65535){d.push(0),j.push(0);break}if(P-(M=r[P].new)>=32768)for(d.push(0),j.push(2*(p.length+q-w)),n=X=P;P<=f?X<=f:X>=f;n=P<=f?++X:--X)p.push(r[n].new);else d.push(M-P),j.push(0)}for(D.writeUInt16(3),D.writeUInt16(1),D.writeUInt32(12),D.writeUInt16(4),D.writeUInt16(16+8*q+2*p.length),D.writeUInt16(0),D.writeUInt16(J),D.writeUInt16(F),D.writeUInt16(y),D.writeUInt16(W),Z=0,v=h.length;Z<v;Z++)n=h[Z],D.writeUInt16(n);for(D.writeUInt16(0),de=0,O=C.length;de<O;de++)n=C[de],D.writeUInt16(n);for(he=0,V=d.length;he<V;he++)i=d[he],D.writeUInt16(i);for(Se=0,Y=j.length;Se<Y;Se++)k=j[Se],D.writeUInt16(k);for(Pe=0,U=p.length;Pe<U;Pe++)b=p[Pe],D.writeUInt16(b);return{charMap:r,subtable:D.data,maxGlyphID:L+1}}},e}(),Hm=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="cmap",e.prototype.parse=function(t){var a,r,n;for(t.pos=this.offset,this.version=t.readUInt16(),n=t.readUInt16(),this.tables=[],this.unicode=null,r=0;0<=n?r<n:r>n;r=0<=n?++r:--r)a=new Vp(t,this.offset),this.tables.push(a),a.isUnicode&&this.unicode==null&&(this.unicode=a);return!0},e.encode=function(t,a){var r,n;return a==null&&(a="macroman"),r=Vp.encode(t,a),(n=new Cn).writeUInt16(0),n.writeUInt16(1),r.table=n.data.concat(r.subtable),r},e}(),wv=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="hhea",e.prototype.parse=function(t){return t.pos=this.offset,this.version=t.readInt(),this.ascender=t.readShort(),this.decender=t.readShort(),this.lineGap=t.readShort(),this.advanceWidthMax=t.readShort(),this.minLeftSideBearing=t.readShort(),this.minRightSideBearing=t.readShort(),this.xMaxExtent=t.readShort(),this.caretSlopeRise=t.readShort(),this.caretSlopeRun=t.readShort(),this.caretOffset=t.readShort(),t.pos+=8,this.metricDataFormat=t.readShort(),this.numberOfMetrics=t.readUInt16()},e}(),kv=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="OS/2",e.prototype.parse=function(t){if(t.pos=this.offset,this.version=t.readUInt16(),this.averageCharWidth=t.readShort(),this.weightClass=t.readUInt16(),this.widthClass=t.readUInt16(),this.type=t.readShort(),this.ySubscriptXSize=t.readShort(),this.ySubscriptYSize=t.readShort(),this.ySubscriptXOffset=t.readShort(),this.ySubscriptYOffset=t.readShort(),this.ySuperscriptXSize=t.readShort(),this.ySuperscriptYSize=t.readShort(),this.ySuperscriptXOffset=t.readShort(),this.ySuperscriptYOffset=t.readShort(),this.yStrikeoutSize=t.readShort(),this.yStrikeoutPosition=t.readShort(),this.familyClass=t.readShort(),this.panose=function(){var a,r;for(r=[],a=0;a<10;++a)r.push(t.readByte());return r}(),this.charRange=function(){var a,r;for(r=[],a=0;a<4;++a)r.push(t.readInt());return r}(),this.vendorID=t.readString(4),this.selection=t.readShort(),this.firstCharIndex=t.readShort(),this.lastCharIndex=t.readShort(),this.version>0&&(this.ascent=t.readShort(),this.descent=t.readShort(),this.lineGap=t.readShort(),this.winAscent=t.readShort(),this.winDescent=t.readShort(),this.codePageRange=function(){var a,r;for(r=[],a=0;a<2;a=++a)r.push(t.readInt());return r}(),this.version>1))return this.xHeight=t.readShort(),this.capHeight=t.readShort(),this.defaultChar=t.readShort(),this.breakChar=t.readShort(),this.maxContext=t.readShort()},e}(),Sv=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="post",e.prototype.parse=function(t){var a,r,n;switch(t.pos=this.offset,this.format=t.readInt(),this.italicAngle=t.readInt(),this.underlinePosition=t.readShort(),this.underlineThickness=t.readShort(),this.isFixedPitch=t.readInt(),this.minMemType42=t.readInt(),this.maxMemType42=t.readInt(),this.minMemType1=t.readInt(),this.maxMemType1=t.readInt(),this.format){case 65536:case 196608:break;case 131072:var s;for(r=t.readUInt16(),this.glyphNameIndex=[],s=0;0<=r?s<r:s>r;s=0<=r?++s:--s)this.glyphNameIndex.push(t.readUInt16());for(this.names=[],n=[];t.pos<this.offset+this.length;)a=t.readByte(),n.push(this.names.push(t.readString(a)));return n;case 151552:return r=t.readUInt16(),this.offsets=t.read(r);case 262144:return this.map=(function(){var l,i,d;for(d=[],s=l=0,i=this.file.maxp.numGlyphs;0<=i?l<i:l>i;s=0<=i?++l:--l)d.push(t.readUInt32());return d}).call(this)}},e}(),Lv=function(e,t){this.raw=e,this.length=e.length,this.platformID=t.platformID,this.encodingID=t.encodingID,this.languageID=t.languageID},_v=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="name",e.prototype.parse=function(t){var a,r,n,s,l,i,d,c,f,h,y;for(t.pos=this.offset,t.readShort(),a=t.readShort(),i=t.readShort(),r=[],s=0;0<=a?s<a:s>a;s=0<=a?++s:--s)r.push({platformID:t.readShort(),encodingID:t.readShort(),languageID:t.readShort(),nameID:t.readShort(),length:t.readShort(),offset:this.offset+i+t.readShort()});for(d={},s=f=0,h=r.length;f<h;s=++f)n=r[s],t.pos=n.offset,c=t.readString(n.length),l=new Lv(c,n),d[y=n.nameID]==null&&(d[y]=[]),d[n.nameID].push(l);this.strings=d,this.copyright=d[0],this.fontFamily=d[1],this.fontSubfamily=d[2],this.uniqueSubfamily=d[3],this.fontName=d[4],this.version=d[5];try{this.postscriptName=d[6][0].raw.replace(/[\x00-\x19\x80-\xff]/g,"")}catch{this.postscriptName=d[4][0].raw.replace(/[\x00-\x19\x80-\xff]/g,"")}return this.trademark=d[7],this.manufacturer=d[8],this.designer=d[9],this.description=d[10],this.vendorUrl=d[11],this.designerUrl=d[12],this.license=d[13],this.licenseUrl=d[14],this.preferredFamily=d[15],this.preferredSubfamily=d[17],this.compatibleFull=d[18],this.sampleText=d[19]},e}(),Av=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="maxp",e.prototype.parse=function(t){return t.pos=this.offset,this.version=t.readInt(),this.numGlyphs=t.readUInt16(),this.maxPoints=t.readUInt16(),this.maxContours=t.readUInt16(),this.maxCompositePoints=t.readUInt16(),this.maxComponentContours=t.readUInt16(),this.maxZones=t.readUInt16(),this.maxTwilightPoints=t.readUInt16(),this.maxStorage=t.readUInt16(),this.maxFunctionDefs=t.readUInt16(),this.maxInstructionDefs=t.readUInt16(),this.maxStackElements=t.readUInt16(),this.maxSizeOfInstructions=t.readUInt16(),this.maxComponentElements=t.readUInt16(),this.maxComponentDepth=t.readUInt16()},e}(),Pv=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="hmtx",e.prototype.parse=function(t){var a,r,n,s,l,i,d;for(t.pos=this.offset,this.metrics=[],a=0,i=this.file.hhea.numberOfMetrics;0<=i?a<i:a>i;a=0<=i?++a:--a)this.metrics.push({advance:t.readUInt16(),lsb:t.readInt16()});for(n=this.file.maxp.numGlyphs-this.file.hhea.numberOfMetrics,this.leftSideBearings=function(){var c,f;for(f=[],a=c=0;0<=n?c<n:c>n;a=0<=n?++c:--c)f.push(t.readInt16());return f}(),this.widths=(function(){var c,f,h,y;for(y=[],c=0,f=(h=this.metrics).length;c<f;c++)s=h[c],y.push(s.advance);return y}).call(this),r=this.widths[this.widths.length-1],d=[],a=l=0;0<=n?l<n:l>n;a=0<=n?++l:--l)d.push(this.widths.push(r));return d},e.prototype.forGlyph=function(t){return t in this.metrics?this.metrics[t]:{advance:this.metrics[this.metrics.length-1].advance,lsb:this.leftSideBearings[t-this.metrics.length]}},e}(),Km=[].slice,Nv=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="glyf",e.prototype.parse=function(){return this.cache={}},e.prototype.glyphFor=function(t){var a,r,n,s,l,i,d,c,f,h;return t in this.cache?this.cache[t]:(s=this.file.loca,a=this.file.contents,r=s.indexOf(t),(n=s.lengthOf(t))===0?this.cache[t]=null:(a.pos=this.offset+r,l=(i=new Cn(a.read(n))).readShort(),c=i.readShort(),h=i.readShort(),d=i.readShort(),f=i.readShort(),this.cache[t]=l===-1?new Tv(i,c,h,d,f):new $v(i,l,c,h,d,f),this.cache[t]))},e.prototype.encode=function(t,a,r){var n,s,l,i,d;for(l=[],s=[],i=0,d=a.length;i<d;i++)n=t[a[i]],s.push(l.length),n&&(l=l.concat(n.encode(r)));return s.push(l.length),{table:l,offsets:s}},e}(),$v=function(){function e(t,a,r,n,s,l){this.raw=t,this.numberOfContours=a,this.xMin=r,this.yMin=n,this.xMax=s,this.yMax=l,this.compound=!1}return e.prototype.encode=function(){return this.raw.data},e}(),Tv=function(){function e(t,a,r,n,s){var l,i;for(this.raw=t,this.xMin=a,this.yMin=r,this.xMax=n,this.yMax=s,this.compound=!0,this.glyphIDs=[],this.glyphOffsets=[],l=this.raw;i=l.readShort(),this.glyphOffsets.push(l.pos),this.glyphIDs.push(l.readUInt16()),32&i;)l.pos+=1&i?4:2,128&i?l.pos+=8:64&i?l.pos+=4:8&i&&(l.pos+=2)}return e.prototype.encode=function(){var t,a,r;for(a=new Cn(Km.call(this.raw.data)),t=0,r=this.glyphIDs.length;t<r;++t)a.pos=this.glyphOffsets[t];return a.data},e}(),Ev=function(){function e(){return e.__super__.constructor.apply(this,arguments)}return Or(e,Lr),e.prototype.tag="loca",e.prototype.parse=function(t){var a,r;return t.pos=this.offset,a=this.file.head.indexToLocFormat,this.offsets=a===0?(function(){var n,s;for(s=[],r=0,n=this.length;r<n;r+=2)s.push(2*t.readUInt16());return s}).call(this):(function(){var n,s;for(s=[],r=0,n=this.length;r<n;r+=4)s.push(t.readUInt32());return s}).call(this)},e.prototype.indexOf=function(t){return this.offsets[t]},e.prototype.lengthOf=function(t){return this.offsets[t+1]-this.offsets[t]},e.prototype.encode=function(t,a){for(var r=new Uint32Array(this.offsets.length),n=0,s=0,l=0;l<r.length;++l)if(r[l]=n,s<a.length&&a[s]==l){++s,r[l]=n;var i=this.offsets[l],d=this.offsets[l+1]-i;d>0&&(n+=d)}for(var c=new Array(4*r.length),f=0;f<r.length;++f)c[4*f+3]=255&r[f],c[4*f+2]=(65280&r[f])>>8,c[4*f+1]=(16711680&r[f])>>16,c[4*f]=(4278190080&r[f])>>24;return c},e}(),jv=function(){function e(t){this.font=t,this.subset={},this.unicodes={},this.next=33}return e.prototype.generateCmap=function(){var t,a,r,n,s;for(a in n=this.font.cmap.tables[0].codeMap,t={},s=this.subset)r=s[a],t[a]=n[r];return t},e.prototype.glyphsFor=function(t){var a,r,n,s,l,i,d;for(n={},l=0,i=t.length;l<i;l++)n[s=t[l]]=this.font.glyf.glyphFor(s);for(s in a=[],n)(r=n[s])!=null&&r.compound&&a.push.apply(a,r.glyphIDs);if(a.length>0)for(s in d=this.glyphsFor(a))r=d[s],n[s]=r;return n},e.prototype.encode=function(t,a){var r,n,s,l,i,d,c,f,h,y,p,w,b,_,S;for(n in r=Hm.encode(this.generateCmap(),"unicode"),l=this.glyphsFor(t),p={0:0},S=r.charMap)p[(d=S[n]).old]=d.new;for(w in y=r.maxGlyphID,l)w in p||(p[w]=y++);return f=function(A){var L,k;for(L in k={},A)k[A[L]]=L;return k}(p),h=Object.keys(f).sort(function(A,L){return A-L}),b=function(){var A,L,k;for(k=[],A=0,L=h.length;A<L;A++)i=h[A],k.push(f[i]);return k}(),s=this.font.glyf.encode(l,b,p),c=this.font.loca.encode(s.offsets,b),_={cmap:this.font.cmap.raw(),glyf:s.table,loca:c,hmtx:this.font.hmtx.raw(),hhea:this.font.hhea.raw(),maxp:this.font.maxp.raw(),post:this.font.post.raw(),name:this.font.name.raw(),head:this.font.head.encode(a)},this.font.os2.exists&&(_["OS/2"]=this.font.os2.raw()),this.font.directory.encode(_)},e}();He.API.PDFObject=function(){var e;function t(){}return e=function(a,r){return(Array(r+1).join("0")+a).slice(-r)},t.convert=function(a){var r,n,s,l;if(Array.isArray(a))return"["+function(){var i,d,c;for(c=[],i=0,d=a.length;i<d;i++)r=a[i],c.push(t.convert(r));return c}().join(" ")+"]";if(typeof a=="string")return"/"+a;if(a!=null&&a.isString)return"("+a+")";if(a instanceof Date)return"(D:"+e(a.getUTCFullYear(),4)+e(a.getUTCMonth(),2)+e(a.getUTCDate(),2)+e(a.getUTCHours(),2)+e(a.getUTCMinutes(),2)+e(a.getUTCSeconds(),2)+"Z)";if({}.toString.call(a)==="[object Object]"){for(n in s=["<<"],a)l=a[n],s.push("/"+n+" "+t.convert(l));return s.push(">>"),s.join(`
`)}return""+a},t}();const ns=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function Cv(e={}){return{html:`
      <section class="space-y-6" data-invoice-shell>
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <div data-invoice-header>
            ${Rv()}
          </div>
          <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div class="space-y-6" data-invoice-body>
              ${Fv()}
            </div>
            <aside data-invoice-summary>
              ${Ov()}
            </aside>
          </div>
        </div>
      </section>
    `,afterRender:async({params:t})=>{var i;const a=((i=e==null?void 0:e.params)==null?void 0:i.id)??(t==null?void 0:t.id),r=document.querySelector("[data-invoice-shell]"),n=document.querySelector("[data-invoice-header]"),s=document.querySelector("[data-invoice-body]"),l=document.querySelector("[data-invoice-summary]");if(!a){r.innerHTML=xd("Invoice tidak ditemukan.");return}try{const d=await Wo(a);if(!d){r.innerHTML=xd("Invoice tidak tersedia atau sudah kedaluwarsa.");return}n.innerHTML=qv(d),s.innerHTML=Mv(d),l.innerHTML=await Iv(d);const c=l.querySelector('[data-action="download-invoice"]');c==null||c.addEventListener("click",()=>{mt(c,async()=>{Hv(d),await new Promise(f=>setTimeout(f,300)),ge({title:"Unduh invoice",message:"File PDF sedang diunduh.",type:"success"})})})}catch(d){console.error("Gagal memuat invoice",d),r.innerHTML=xd("Terjadi kesalahan saat memuat invoice.")}}}}function qv(e){return`
    <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Invoice</p>
        <h1 class="text-2xl font-semibold text-slate-900">${e.number??e.id}</h1>
        <p class="text-xs text-slate-500">Diterbitkan pada ${zm(e.createdAt)}</p>
      </div>
      <div class="text-right text-sm text-slate-500">
        <p>Status Pesanan: <span class="font-semibold text-slate-900">${e.statusLabel??"-"}</span></p>
        <p>Status Pembayaran: <span class="font-semibold text-primary-600">${e.paymentStatusLabel??"-"}</span></p>
      </div>
    </header>
  `}function Mv(e){const t=e.shippingAddress;return`
    <section class="space-y-6">
      <article class="rounded-3xl border border-slate-200 p-5">
        <h2 class="text-base font-semibold text-slate-900">Penerima</h2>
        <div class="mt-3 text-sm text-slate-600">
          <p class="font-semibold text-slate-800">${(t==null?void 0:t.recipient)??"-"}</p>
          <p>${Dv(t)}</p>
          <p class="text-xs text-slate-500">${(t==null?void 0:t.phone)??""}</p>
        </div>
      </article>

      <article class="rounded-3xl border border-slate-200 p-5 overflow-hidden">
        <h2 class="text-base font-semibold text-slate-900">Rincian Item</h2>
        <div class="mt-3 overflow-x-auto">
          <table class="min-w-full divide-y divide-slate-200 text-sm text-slate-600">
            <thead class="text-left">
              <tr class="text-xs uppercase tracking-wide text-slate-400">
                <th class="pb-3 pr-4 font-medium">Produk</th>
                <th class="pb-3 pr-4 font-medium">Qty</th>
                <th class="pb-3 pr-4 font-medium">Harga</th>
                <th class="pb-3 font-medium text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${(e.items??[]).map(a=>`
                    <tr>
                      <td class="py-3 pr-4">
                        <p class="font-semibold text-slate-800">${a.name}</p>
                      </td>
                      <td class="py-3 pr-4">${a.quantity}</td>
                      <td class="py-3 pr-4">${ns.format(a.price)}</td>
                      <td class="py-3 text-right font-semibold text-slate-700">${ns.format(a.price*a.quantity)}</td>
                    </tr>
                  `).join("")}
            </tbody>
          </table>
        </div>
      </article>

      ${e.notes?`
            <article class="rounded-3xl border border-slate-200 p-5">
              <h2 class="text-base font-semibold text-slate-900">Catatan</h2>
              <p class="mt-2 text-sm text-slate-600">${e.notes}</p>
            </article>
          `:""}
    </section>
  `}async function Iv(e){const t=await Bv(e);return`
    <div class="flex flex-col gap-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Total Pembayaran</p>
      <h2 class="text-xl font-semibold text-slate-900">${ns.format(e.total??0)}</h2>
    </div>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      <div class="flex items-center justify-between">
        <dt>Subtotal</dt>
        <dd class="font-medium text-slate-700">${ns.format(e.subtotal??0)}</dd>
      </div>
      <div class="flex items-center justify-between">
        <dt>Metode Pembayaran</dt>
        <dd class="font-medium text-slate-700">${e.paymentMethod??"-"}</dd>
      </div>
    </dl>
    ${t?`<div class="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">${t}</div>`:""}
      <div class="mt-6 flex flex-col gap-2">
      <button
        type="button"
        class="hidden inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-500"
        data-action="download-invoice"
      >
        Unduh Invoice (PDF)
        <i class="ri-download-2-line text-base"></i>
      </button>
      <a
        href="/dashboard/orders"
        data-link
        class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
      >
        Kembali ke pesanan
        <i class="ri-arrow-left-line text-base"></i>
      </a>
    </div>
  `}function Dv(e){return e?[e.detail,e.city,e.province,e.postalCode].filter(Boolean).join(", "):"-"}function Rv(){return`
    <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div class="space-y-2">
        <div class="skeleton h-4 w-24"></div>
        <div class="skeleton h-6 w-48"></div>
        <div class="skeleton h-3 w-32"></div>
      </div>
      <div class="space-y-2">
        <div class="skeleton h-3 w-32"></div>
        <div class="skeleton h-3 w-40"></div>
      </div>
    </div>
  `}function Fv(){return`
    <div class="skeleton h-32 rounded-3xl"></div>
    <div class="skeleton h-48 rounded-3xl"></div>
    <div class="skeleton h-24 rounded-3xl"></div>
  `}function Ov(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-4 w-24"></div>
      <div class="skeleton h-6 w-36"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-12 rounded-full"></div>
    </div>
  `}function xd(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-10 text-center text-sm text-red-600">
      ${e}
    </div>
  `}async function Bv(e){var l;if(!((e.paymentStatus??"").toUpperCase()==="BT"))return"";const a=e.kwardaId??e.kwarda_id??null,r=[],n=(e.type??"").toLowerCase();if(n==="umum"||n==="mitra"){const i=await Uv();i&&r.push(`Rekening KGA: <span class="font-semibold">${i}</span>`)}if(a)try{const{response:i,payload:d}=await Te(`/kwarda/${a}`,{method:"GET"});if(i.ok){const c=Gm(((l=d==null?void 0:d.data)==null?void 0:l.rekening)??""),f=typeof c=="string"?c:[c.bank_name,c.bank_account,c.bank_holder].filter(Boolean).join(" | ");f&&r.push(`Rekening Kwarda: <span class="font-semibold">${f}</span>`)}}catch(i){console.error("[invoice] rekening kwarda fetch failed",i)}return r.length?r.join("<br />"):""}async function Uv(){try{const{response:e,payload:t}=await Te("/settings/organization",{method:"GET"});if(!e.ok)return"";const a=(t==null?void 0:t.data)??t??{},r=Gm(a);return typeof r=="string"?r:[r.bank_name,r.bank_account,r.bank_holder].filter(Boolean).join(" | ")}catch(e){return console.error("[invoice] rekening organization fetch failed",e),""}}function Gm(e){if(!e)return"";if(typeof e=="string"){const t=e.trim();if(!t)return"";try{const a=JSON.parse(t);if(a&&typeof a=="object")return{bank_name:(a.bank_name??"").toString().trim(),bank_account:(a.bank_account??"").toString().trim(),bank_holder:(a.bank_holder??"").toString().trim()}}catch{}return t}return typeof e=="object"?{bank_name:(e.bank_name??"").toString().trim(),bank_account:(e.bank_account??"").toString().trim(),bank_holder:(e.bank_holder??"").toString().trim()}:""}function zm(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(e))}catch{return"-"}}function Hv(e){const t=new He({unit:"pt",format:"a4"}),a=40;let r=50;t.setFontSize(16),t.text(`INVOICE ${e.number??e.id}`,a,r),r+=24,t.setFontSize(10),t.text(`Tanggal: ${zm(e.createdAt)}`,a,r),r+=16,t.text(`Status Pesanan: ${e.statusLabel??"-"}`,a,r),r+=14,t.text(`Status Pembayaran: ${e.paymentStatusLabel??"-"}`,a,r),r+=26,t.text("Daftar Item:",a,r),r+=14,(Array.isArray(e.items)?e.items:[]).forEach(l=>{r>760&&(t.addPage(),r=50),t.text(`${l.quantity} x ${l.name} @ ${ns.format(l.price)} = ${ns.format(l.price*l.quantity)}`,a,r),r+=14}),r+=10;const s=`Total: ${ns.format(e.total??0)}`;t.setFontSize(12),t.text(s,a,r),t.save(`invoice-${e.number??e.id}.pdf`)}const Bd=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function Kv(e={}){return{html:`
      <section class="space-y-6" data-order-shell>
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <div data-order-header>
            ${Xv()}
          </div>
          <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div class="space-y-6" data-order-main>
              ${Zv()}
            </div>
            <aside data-order-summary>
              ${Qv()}
            </aside>
          </div>
        </div>
      </section>
    `,afterRender:async({params:t,navigate:a})=>{var d;const r=((d=e==null?void 0:e.params)==null?void 0:d.id)??(t==null?void 0:t.id),n=document.querySelector("[data-order-shell]"),s=document.querySelector("[data-order-header]"),l=document.querySelector("[data-order-main]"),i=document.querySelector("[data-order-summary]");if(!r){n.innerHTML=yd("ID pesanan tidak ditemukan di URL.");return}try{const c=await Wo(r);if(!c){n.innerHTML=yd("Pesanan tidak ditemukan atau sudah tidak berlaku.");return}s.innerHTML=Gv(c),l.innerHTML=zv(c),i.innerHTML=Wv(c);const f=i.querySelector('[data-action="view-invoice"]'),h=i.querySelector('[data-action="confirm-payment"]');f==null||f.addEventListener("click",y=>{y.preventDefault();const p=f.dataset.invoiceId;p&&a(`/account/invoice/${p}`)}),h==null||h.addEventListener("click",()=>{mt(h,async()=>{await new Promise(y=>setTimeout(y,400)),ge({title:"Konfirmasi dikirim",message:"Admin akan memverifikasi pembayaran secepatnya.",type:"success"})})})}catch(c){console.error("Gagal memuat detail pesanan",c),n.innerHTML=yd("Terjadi kesalahan saat memuat detail pesanan.")}}}}function Gv(e){return`
    <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Detail Pesanan</p>
        <h1 class="text-2xl font-semibold text-slate-900">${e.number??e.id}</h1>
        <p class="text-xs text-slate-500">Dibuat pada ${e5(e.createdAt)}</p>
        ${e.rejectionNote?`<p class="mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">Catatan penolakan: ${e.rejectionNote}</p>`:""}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold text-primary-600">
          ${e.statusLabel??"-"}
        </span>
        <span class="rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-600">
          ${e.paymentStatusLabel??"-"}
        </span>
      </div>
    </header>
  `}function zv(e){const t=e.shippingAddress;return`
    <section class="space-y-6">
      <article class="rounded-3xl border border-slate-200 p-5">
        <h2 class="text-base font-semibold text-slate-900">Alamat Pengiriman</h2>
        ${t?`
              <div class="mt-3 space-y-1 text-sm text-slate-600">
                <p class="font-semibold text-slate-800">${t.recipient??"-"}</p>
                <p>${Yv(t)}</p>
                <p class="text-xs text-slate-500">${t.phone??""}</p>
                ${t.notes?`<p class="text-xs text-slate-500">${t.notes}</p>`:""}
              </div>
            `:'<p class="mt-3 text-sm text-slate-500">Alamat tidak tersedia.</p>'}
      </article>

      <article class="rounded-3xl border border-slate-200 p-5">
        <h2 class="text-base font-semibold text-slate-900">Daftar Produk</h2>
        <div class="mt-4 space-y-4">
          ${(e.items??[]).map(a=>Jv(a)).join("")}
        </div>
      </article>
    </section>
  `}function Wv(e){const t=Vv(e);return`
    <div class="flex flex-col gap-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Ringkasan Pembayaran</p>
      <h2 class="text-xl font-semibold text-slate-900">Jumlah Akhir</h2>
    </div>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      <div class="flex items-center justify-between">
        <dt>Subtotal</dt>
        <dd class="font-medium text-slate-700">${Bd.format(e.subtotal??0)}</dd>
      </div>
      <div class="flex items-center justify-between">
        <dt>Pengiriman</dt>
        <dd class="font-medium text-slate-700">-</dd>
      </div>
      <div class="h-px bg-slate-100"></div>
      <div class="flex items-center justify-between text-base font-semibold text-slate-900">
        <dt>Total</dt>
        <dd>${Bd.format(e.total??0)}</dd>
      </div>
    </dl>
    <div class="mt-6 flex flex-col gap-2">
      ${t?`
            <button
              type="button"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              data-action="view-invoice"
              data-invoice-id="${t}"
            >
              Lihat Invoice
              <i class="ri-arrow-right-line text-base"></i>
            </button>
          `:'<p class="text-xs text-slate-500">Invoice akan dibuat setelah disetujui admin.</p>'}
      ${(e.paymentStatus??"").toLowerCase().includes("menunggu")?`
            <button
              type="button"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50"
              data-action="confirm-payment"
            >
              Konfirmasi Pembayaran
              <i class="ri-shield-check-line text-base"></i>
            </button>
          `:""}
      <button
        type="button"
        class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        data-action="contact-support"
      >
        Hubungi Bantuan
        <i class="ri-customer-service-2-line text-base"></i>
      </button>
    </div>
  `}function Vv(e={}){return e.invoiceId??e.transactionId??e.transaction_id??null}function Jv(e){return`
    <div class="flex items-start gap-4 rounded-2xl border border-slate-200 p-4">
      <div class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
        ${e.image?`<img src="${e.image}" alt="${e.name}" class="h-full w-full object-cover" loading="lazy" />`:""}
      </div>
      <div class="flex-1">
        <p class="text-sm font-semibold text-slate-900">${e.name}</p>
        <p class="text-xs text-slate-500">${e.variant??"Varian default"}</p>
        <p class="text-xs text-slate-400">Qty: ${e.quantity}</p>
      </div>
      <div class="text-right text-sm font-semibold text-slate-700">
        ${Bd.format(e.price*e.quantity)}
      </div>
    </div>
  `}function Yv(e){return e?[e.detail,e.city,e.province,e.postalCode].filter(Boolean).join(", "):"-"}function Xv(){return`
    <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div class="space-y-2">
        <div class="skeleton h-4 w-24"></div>
        <div class="skeleton h-6 w-48"></div>
        <div class="skeleton h-3 w-32"></div>
      </div>
      <div class="flex gap-2">
        <div class="skeleton h-8 w-28 rounded-full"></div>
        <div class="skeleton h-8 w-28 rounded-full"></div>
      </div>
    </div>
  `}function Zv(){return`
    <div class="skeleton h-32 rounded-3xl"></div>
    <div class="skeleton h-36 rounded-3xl"></div>
    <div class="skeleton h-44 rounded-3xl"></div>
  `}function Qv(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-4 w-24"></div>
      <div class="skeleton h-6 w-36"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-10 rounded-full"></div>
      <div class="skeleton h-10 rounded-full"></div>
    </div>
  `}function yd(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-10 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function e5(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return"-"}}function vd(){return{html:`
      <section class="space-y-6">
        <header class="space-y-4 rounded-3xl bg-white p-6 shadow-xl">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Manage Orders</p>
            <h1 class="text-2xl font-semibold text-slate-900" data-order-heading>Kontrol Pesanan</h1>
          </div>
          <form class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" data-order-filter-form>
            <input
              type="text"
              placeholder="Cari nomor pesanan..."
              class="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-order-search
            />
            <select
              class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-order-status-filter
            >
              ${a5()}
            </select>
            <select
              class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-order-payment-filter
            >
              ${r5()}
            </select>
            <button
              type="submit"
              class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              Cari
            </button>
          </form>
        </header>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-order-table>
            <div class="skeleton h-40 rounded-3xl"></div>
          </div>
          <div class="mt-4 flex items-center justify-between" data-order-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-order-table]"),t=document.querySelector("[data-order-pagination]"),a=document.querySelector("[data-order-search]"),r=document.querySelector("[data-order-status-filter]"),n=document.querySelector("[data-order-payment-filter]"),s=document.querySelector("[data-order-filter-form]"),l=document.querySelector("[data-order-heading]"),i=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"").toLowerCase(),d=i==="admin_kwarda"?["MK","MA","PA"]:i==="admin_kga"?["MG"]:[],c=typeof window<"u"?window.location.pathname:"",f=c.includes("/dashboard/orders/mitra")?"mitra":c.includes("/dashboard/orders/umum")?"umum":"anggota";l&&(l.textContent=f==="mitra"?"Kontrol Pesanan Mitra":f==="umum"?"Kontrol Pesanan Umum":"Kontrol Pesanan Anggota");const h={orders:[],meta:null,group:"all",page:1,perPage:8,search:"",statusCodes:d,paymentStatus:"all",type:f};async function y(){e&&(e.innerHTML='<div class="skeleton h-40 rounded-3xl"></div>');try{const A=await zo({page:h.page,per_page:h.perPage,group:h.group,search:h.search,statusCodes:h.statusCodes,payment_status:h.paymentStatus==="all"?void 0:h.paymentStatus,type:h.type});console.log("[manage-orders] response",A),h.orders=Array.isArray(A.items)?A.items:[],h.meta=A.meta??null,p(),b()}catch(A){console.error("Gagal memuat pesanan admin",A),e&&(e.innerHTML=S("Gagal memuat daftar pesanan."))}}function p(){if(e){if(!h.orders.length){e.innerHTML=_();return}e.innerHTML=`
          <div class="hidden lg:grid grid-cols-[4fr,3fr,3fr,1fr] gap-4 border-b border-slate-200 pb-3 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama</span>
            <span>Nomor & Tanggal</span>
            <span>Status</span>
            <span></span>
          </div>
        <div class="space-y-3">
          ${h.orders.map(A=>w(A)).join("")}
        </div>
      `}}function w(A){return`
          <div class="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200 p-4 text-sm text-slate-600 lg:grid-cols-[4fr,3fr,3fr,1fr] lg:items-center lg:border-0">
            <div>
              <p class="text-sm font-semibold text-slate-900">${A.customerName??"Unknown"}</p>
            </div>
            <div>
              <p class="text-xs text-slate-500">
                <a
                  href="/dashboard/orders/manage/${A.id}"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-1 text-primary-600 hover:text-primary-500"
                  title="Buka detail pesanan di tab baru"
                >
                  #${A.number??A.id}
                  <i class="ri-external-link-line text-[13px]"></i>
                </a>
              </p>
              <p class="text-xs text-slate-500">${t5(A.createdAt)}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50">
                ${Ci(A.status??A.statusLabel)}
              </span>
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-slate-600 bg-slate-100">
                ${Xd(A.paymentStatus??A.paymentStatusLabel)}
              </span>
            </div>
            <div class="flex items-center justify-end">
              <a
                href="/dashboard/orders/manage/${A.id}"
                data-link
                class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Detail
                <i class="ri-arrow-right-line text-base"></i>
              </a>
            </div>
          </div>
        `}function b(){if(!t||!h.meta)return;const A=h.meta.total??0,L=h.meta.per_page??h.perPage,k=h.meta.page??h.page,I=h.meta.total_pages??Math.max(1,Math.ceil((A||0)/(L||1)));t.innerHTML=`
          <div class="flex items-center justify-between text-xs text-slate-600">
            <p>${A} pesanan • Halaman ${k} dari ${I}</p>
            <div class="flex items-center gap-2">
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="prev" ${k<=1?"disabled":""}>Sebelumnya</button>
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="next" ${k>=I?"disabled":""}>Berikutnya</button>
            </div>
          </div>
        `}t==null||t.addEventListener("click",A=>{const L=A.target.closest("[data-pagination-action]");if(!L||L.disabled)return;const k=L.dataset.paginationAction;if(k==="prev"&&h.page>1&&(h.page-=1,y()),k==="next"&&h.meta){const I=h.meta.total_pages??Math.max(1,Math.ceil((h.meta.total??0)/(h.meta.per_page??1)));h.page<I&&(h.page+=1,y())}}),s==null||s.addEventListener("submit",A=>{A.preventDefault(),h.search=(a==null?void 0:a.value.trim())??"";const L=r==null?void 0:r.value;L==="all"?(h.statusCodes=[],h.group="all"):L==="active"||L==="cancelled"||L==="completed"?(h.group=L,h.statusCodes=[]):(h.group="all",h.statusCodes=L?L.split(","):[]);const k=(n==null?void 0:n.value)??"all";h.paymentStatus=k,h.page=1,y()});function _(){return`
          <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">
            Tidak ada pesanan sesuai filter saat ini.
          </div>
        `}function S(A){return`
          <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">
            ${A}
          </div>
        `}y()}}}function t5(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return"-"}}function a5(){const e=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"").toLowerCase(),t=e==="admin_kwarda"?["MK","MA","PA"]:e==="admin_kga"?["MG"]:[],a=["MK","MG","PG","PP","PD","DA","DK","MA","PA","PS","CB"],r=[{value:t.join(","),label:"Default"},{value:"all",label:"Semua"},{value:"active",label:"Aktif"},{value:"completed",label:"Selesai"},{value:"cancelled",label:"Dibatalkan"}],n=a.map(s=>({value:s,label:Ci(s)}));return[...r,...n].map(s=>`<option value="${s.value}">${s.label}</option>`).join("")}function r5(){return[{value:"all",label:"Semua Pembayaran"},{value:"BT",label:"BT (Belum Terbayar)"},{value:"PA",label:"PA (Pembayaran Anggota Selesai)"}].map(t=>`<option value="${t.value}">${t.label}</option>`).join("")}function n5(e,t){const a=(e==null?void 0:e.ok)===!0,r=(t==null?void 0:t.status)==="success"||(t==null?void 0:t.status)==="ok"||(t==null?void 0:t.success)===!0||a&&(t==null?void 0:t.status)===void 0;if(!a||!r){console.error("[admin-order-workflow] request failed",{status:e==null?void 0:e.status,payload:t});const n=(t==null?void 0:t.message)??"Gagal memperbarui status pesanan.";throw new Error(n)}return(t==null?void 0:t.data)??{}}async function s5(e,t){const a=await Te(`/admin/orders/${e}/status`,{method:"POST",body:JSON.stringify(t)});return n5(a.response,a.payload)}const Ko=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function i5(e={}){return{html:`
      <section class="space-y-6" data-manage-order-shell>
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Detail Transaksi</p>
              <h1 class="text-2xl font-semibold text-slate-900" data-order-number>-</h1>
              <p class="text-xs text-slate-500" data-order-date>-</p>
            </div>
            <div class="flex flex-wrap gap-3" data-status-actions></div>
          </div>
          <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div data-order-body>
              ${Jp()}
            </div>
            <aside data-order-sidebar>
              ${Yp()}
            </aside>
          </div>
          <div class="mt-4" data-proof-wrapper></div>
        </div>
      </section>
    `,afterRender:async({params:t})=>{var S;const a=((S=e==null?void 0:e.params)==null?void 0:S.id)??(t==null?void 0:t.id),r=document.querySelector("[data-manage-order-shell]"),n=document.querySelector("[data-order-number]"),s=document.querySelector("[data-order-date]"),l=document.querySelector("[data-order-body]"),i=document.querySelector("[data-order-sidebar]"),d=document.querySelector("[data-status-actions]"),c=document.querySelector("[data-proof-wrapper]");if(!a){r.innerHTML=Xp("ID transaksi tidak terlihat.");return}const f=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member").toLowerCase(),h={order:null};async function y(){const A=await Wo(a);h.order=A,p(A)}async function p(A){if(!A)return;n.textContent=A.number?`#${A.number}`:`#${A.id??""}`,s.textContent=A.createdAt?g5(A.createdAt):"-",l.innerHTML=o5(A);const L=Ci(A.status??A.statusLabel),k=Xd(A.paymentStatus??A.paymentStatusLabel);i.innerHTML=u5({...A,statusLabel:L,paymentStatusLabel:k},f),d.innerHTML=p5(A,f),_(),c&&(c.innerHTML=f5(),await b5(A,c))}async function w(){try{l.innerHTML=Jp(),i.innerHTML=Yp();const A=await Wo(a);console.log("[manage-order-detail] order payload",A),h.order=A,await p(A)}catch(A){console.error("Gagal memuat detail transaksi",A),r.innerHTML=Xp("Data transaksi tidak dapat dimuat.")}}async function b(A,L){try{console.log("[manage-order-detail] status update payload",A),await s5(a,A),await y(),ge({title:"Berhasil",message:L,type:"success"})}catch(k){console.error("Gagal memperbarui status",k),ge({title:"Gagal",message:(k==null?void 0:k.message)??"Tidak dapat memperbarui status.",type:"error"})}}function _(A){const L=d.querySelector('[data-action="accept-kwarda"]'),k=d.querySelector('[data-action="accept-kga"]'),I=d.querySelector('[data-action="accept-mitra"]'),j=d.querySelector('[data-action="ship-mitra"]'),W=d.querySelector('[data-action="complete-mitra"]'),F=d.querySelector('[data-action="pickup"]'),q=d.querySelector('[data-action="pickup-paid"]'),J=document.querySelector('[data-action="mark-paid"]'),P=document.querySelector('[data-action="mark-paid-mitra"]'),C=d.querySelector('[data-action="reject"]');L==null||L.addEventListener("click",()=>{Oe({title:"Terima Pesanan",message:'<p class="text-sm text-slate-600">Pesanan akan dikirimkan kepada KGA untuk diproses lebih lanjut.</p>',confirmLabel:"Diterima",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const M=document.querySelector("#modal-root"),D=M==null?void 0:M.querySelector("[data-modal-confirm]");await mt(D,async()=>{await b({action:"accept_kwarda"},"Pesanan diteruskan ke KGA.")})}})}),k==null||k.addEventListener("click",()=>{Oe({title:"Terima Pesanan",message:'<p class="text-sm text-slate-600">Pesanan akan diproses tanpa membuat bidding.</p>',confirmLabel:"Diterima",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const M=document.querySelector("#modal-root"),D=M==null?void 0:M.querySelector("[data-modal-confirm]");await mt(D,async()=>{await b({action:"accept_mitra"},"Status pesanan diperbarui.")})}})}),I==null||I.addEventListener("click",()=>{Oe({title:"Terima Pesanan",message:'<p class="text-sm text-slate-600">Status pesanan akan dilanjutkan ke pengiriman mitra.</p>',confirmLabel:"Diterima",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const M=document.querySelector("#modal-root"),D=M==null?void 0:M.querySelector("[data-modal-confirm]");await mt(D,async()=>{await b({action:"accept_mitra"},"Status pesanan diperbarui ke dalam antrian.")})}})}),j==null||j.addEventListener("click",async M=>{const D=M.currentTarget;await mt(D,async()=>{await b({action:"ship_mitra"},"Status pesanan diperbarui ke dikirim.")})}),W==null||W.addEventListener("click",async M=>{const D=M.currentTarget;await mt(D,async()=>{await b({action:"complete_mitra"},"Status pesanan diperbarui ke selesai.")})}),F==null||F.addEventListener("click",()=>{Oe({title:"Konfirmasi Pengambilan",message:'<p class="text-sm text-slate-600">Pesanan akan ditandai sudah diambil anggota.</p>',confirmLabel:"Ya, sudah diambil",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const M=document.querySelector("#modal-root"),D=M==null?void 0:M.querySelector("[data-modal-confirm]");await mt(D,async()=>{await b({action:"pickup"},"Status diperbarui ke selesai.")})}})}),q==null||q.addEventListener("click",()=>{Oe({title:"Konfirmasi Pembayaran",message:'<p class="text-sm text-slate-600">Pesanan akan ditandai sudah diambil dan dibayar anggota.</p>',confirmLabel:"Ya, sudah dibayar",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const M=document.querySelector("#modal-root"),D=M==null?void 0:M.querySelector("[data-modal-confirm]");await mt(D,async()=>{await b({action:"pickup_paid"},"Status diperbarui ke selesai & pembayaran tercatat.")})}})}),J==null||J.addEventListener("click",()=>{Oe({title:"Tandai Pembayaran Lunas",message:'<p class="text-sm text-slate-600">Pembayaran akan ditandai telah diterima.</p>',confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const M=document.querySelector("#modal-root"),D=M==null?void 0:M.querySelector("[data-modal-confirm]");await mt(D,async()=>{await b({action:"mark_paid"},"Pembayaran ditandai lunas.")})}})}),P==null||P.addEventListener("click",async M=>{const D=M.currentTarget;await mt(D,async()=>{await b({action:"mark_paid_mitra"},"Pembayaran mitra ditandai lunas.")})}),C==null||C.addEventListener("click",()=>{Oe({title:"Batalkan Pesanan",message:`
            <div class="space-y-3 text-sm text-slate-600">
              <p>Beri alasan penolakan agar tercatat di pesanan.</p>
              <textarea
                name="modal-reject-note"
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                placeholder="Alasan penolakan..."
                rows="3"
              ></textarea>
            </div>
          `,confirmLabel:"Batalkan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{var se;const D=document.querySelector("#modal-root"),Q=(((se=D==null?void 0:D.querySelector('[name="modal-reject-note"]'))==null?void 0:se.value)??"").trim();if(!Q){ge({title:"Perhatian",message:"Alasan penolakan wajib diisi.",type:"warning"});return}const le=D==null?void 0:D.querySelector("[data-modal-confirm]");await mt(le,async()=>{await b({action:"reject",note:Q},"Status pesanan diperbarui menjadi dibatalkan.")})}})})}await w()}}}function o5(e,t){return`
    <div class="space-y-5">
      ${l5(e)}
      ${e.notes?d5(e):""}
      ${c5(e.items??[])}
    </div>
  `}function l5(e){const t=e.shippingAddress;return`
    <article class="rounded-3xl border border-slate-200 p-5">
      <header class="flex items-center justify-between">
        <div>
          <p class="text-xs uppercase tracking-wide text-slate-400">Pengiriman</p>
          <p class="text-sm font-semibold text-slate-900">${e.customerName??"Pemesan tidak diketahui"}</p>
        </div>
        <span class="text-xs uppercase text-slate-500">${(t==null?void 0:t.label)??"Pengambilan di kwarda"}</span>
      </header>
      <div class="mt-4 space-y-2 text-sm text-slate-600">
        ${t?`
          <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Penerima</p>
          <p class="text-sm font-semibold text-slate-900">${t.recipient??"-"}</p>
          <p>${h5(t)}</p>
          <p class="text-xs text-slate-500">${t.phone??"-"}</p>
          ${t.notes?`<p class="text-xs text-primary-600">${t.notes}</p>`:""}
        `:'<p class="text-sm text-slate-500">Alamat pengiriman belum tersedia.</p>'}
      </div>
      <div class="mt-4 text-xs uppercase text-slate-400">Email</div>
      <p class="text-sm font-semibold text-slate-900">${e.customerEmail??"-"}</p>
    </article>
  `}function d5(e){return`
    <article class="rounded-3xl border border-slate-200 p-5 text-sm text-slate-700">
      <p class="text-xs uppercase tracking-wide text-slate-400">Catatan Order</p>
      <p class="mt-2 font-semibold text-slate-900">${e.notes}</p>
    </article>
  `}function c5(e,t){const a=e.map(n=>{const s=Number(n.harga_kwarda??n.price??0),l=s*Number(n.quantity??0);return`
        <tr class="text-xs text-slate-600">
          <td class="py-3 pr-4">
            <p class="font-semibold text-slate-800">${n.name}</p>
          </td>
          <td class="py-3 pr-4">${n.quantity??0}</td>
          <td class="py-3 pr-4">${Ko.format(s)}</td>
          <td class="py-3 text-right font-semibold text-slate-700">${Ko.format(l)}</td>
        </tr>
      `}).join(""),r=e.map(n=>{const s=Number(n.harga_kwarda??0);return`
        <div class="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
          <p class="text-sm font-semibold text-slate-900">${n.name}</p>
          <p class="text-[11px] text-slate-500">Qty: ${n.quantity??0}</p>
          <p class="text-[11px] text-slate-500">Harga: ${Ko.format(s)}</p>
        </div>
      `}).join("");return`
    <article class="rounded-3xl border border-slate-200 p-5">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-semibold text-slate-900">Daftar Item</h2>
        <span class="text-xs uppercase tracking-wide text-slate-400">${e.length} item</span>
      </div>
      <div class="mt-4 hidden md:block overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm text-slate-600">
          <thead class="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th class="pb-3 pr-4 font-medium">Produk</th>
              <th class="pb-3 pr-4 font-medium">Qty</th>
              <th class="pb-3 pr-4 font-medium">Harga</th>
              <th class="pb-3 font-medium text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${a}
          </tbody>
        </table>
      </div>
      <div class="mt-3 space-y-3 md:hidden">
        ${r}
      </div>
    </article>
  `}function u5(e,t){const a=["admin_kga","super_admin"].includes(t),r=(e.type??"").toLowerCase()==="mitra",n=(e.type??"").toLowerCase()==="umum",s=t==="admin_kwarda"&&(e.paymentStatus??"")==="BT",l=a&&(r||n)&&(e.paymentStatus??"")==="BT";return`
    <div class="space-y-5 text-sm text-slate-500">
      <div>
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Status</p>
        <p class="text-base font-semibold text-slate-900">${e.statusLabel??"-"}</p>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Pembayaran</p>
        <p class="text-base font-semibold text-primary-600">${e.paymentStatusLabel??"-"}</p>
        ${s?'<button type="button" data-action="mark-paid" class="mt-2 inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-500">Sudah Dibayar</button>':""}
        ${l?'<button type="button" data-action="mark-paid-mitra" class="mt-2 inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-500">Sudah Dibayar</button>':""}
        <div class="mt-3" data-proof-button-slot></div>
      </div>
      <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-5">
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Total</p>
        <p class="text-xl font-semibold text-primary-700">${Ko.format(e.total_amount??e.total??0)}</p>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Metode Pembayaran</p>
        <p class="text-sm font-semibold text-slate-900">${e.paymentMethod??"-"}</p>
      </div>
    </div>
  `}function p5(e,t){const a=[],r=t==="admin_kwarda",n=["admin_kga","super_admin"].includes(t),s=e.status,l=(e.type??"").toLowerCase(),i=l==="mitra",d=l==="umum",c=e.paymentStatus;return r&&s===xi.ORDER_PENDING_KWARDA?(a.push('<button type="button" data-action="accept-kwarda" class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">Diterima</button>'),a.push('<button type="button" data-action="reject" class="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Ditolak</button>')):r&&s===xi.ORDER_AWAITING_PICKUP?(a.push('<button type="button" data-action="pickup" class="inline-flex items-center justify-center rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600">Sudah Diambil</button>'),c!=="PA"&&a.push('<button type="button" data-action="pickup-paid" class="inline-flex items-center justify-center rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-50">Sudah Ambil + Bayar</button>')):n&&s===xi.ORDER_PENDING_KGA?(a.push(`<button type="button" data-action="${i||d?"accept-mitra":"accept-kga"}" class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500">Diterima</button>`),a.push('<button type="button" data-action="reject" class="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Ditolak</button>')):n&&(i||d)&&s===xi.ORDER_IN_QUEUE?a.push('<button type="button" data-action="ship-mitra" class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500">Dikirim</button>'):n&&(i||d)&&s===xi.ORDER_IN_TRANSIT?a.push('<button type="button" data-action="complete-mitra" class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">Sudah Diterima</button>'):a.push('<p class="text-sm text-slate-500">Tidak ada aksi tersedia untuk status saat ini.</p>'),`<div class="flex flex-wrap items-center gap-3">${a.join("")}</div>`}function Jp(){return`
    <div class="space-y-5">
      <div class="skeleton h-40 rounded-3xl"></div>
      <div class="skeleton h-32 rounded-3xl"></div>
      <div class="skeleton h-48 rounded-3xl"></div>
    </div>
  `}function Yp(){return`
    <div class="space-y-3">
      <div class="skeleton h-6 rounded-full"></div>
      <div class="skeleton h-6 rounded-full"></div>
      <div class="skeleton h-24 rounded-3xl"></div>
    </div>
  `}function Xp(e){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-10 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function f5(){return""}function m5(e=[]){return`
    <div class="relative">
      <div class="hidden fixed inset-0 z-[260] items-center justify-center bg-slate-900/60 backdrop-blur-sm" data-proof-modal>
        <div class="absolute inset-0" data-proof-overlay></div>
        <div class="relative z-10 w-full max-w-3xl space-y-4 rounded-3xl bg-white p-6 shadow-2xl">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-semibold text-slate-900">Bukti transfer</p>
              <p class="text-xs text-slate-500">File yang telah diunggah oleh pembayar.</p>
            </div>
            <button type="button" class="rounded-full p-2 text-slate-500 hover:bg-slate-100" data-action="close-proof">
              <i class="ri-close-line text-lg"></i>
            </button>
          </div>
          <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            ${e.map(a=>{var s;const r=((s=a.media)==null?void 0:s.file_path)??"",n=a.note??"";return`
        <div class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          ${r?`<img src="${r}" alt="Bukti transfer" class="h-48 w-full object-cover" loading="lazy" />`:""}
          ${n?`<p class="px-3 py-2 text-xs text-slate-600">${n}</p>`:""}
        </div>
      `}).join("")}
          </div>
        </div>
      </div>
    </div>
  `}function h5(e){return e?[e.detail,e.city,e.province,e.postalCode].filter(Boolean).join(", "):"-"}function g5(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return"-"}}async function b5(e,t){try{const a=(e.type??"").toLowerCase(),r=a==="mitra"?"mitra_to_kga":a==="umum"?"umum_to_kga":"anggota_to_kwarda",n=await T0(e.id,r),s=(n==null?void 0:n.proofs)??[],l=document.querySelector("[data-proof-button-slot]");if(!s.length){t.innerHTML="";return}t.innerHTML=m5(s),l&&(l.innerHTML=`
              <button type="button" data-action="open-proof" class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                Lihat Bukti Transfer
                <i class="ri-external-link-line text-sm"></i>
              </button>
            `);const i=t.querySelector("[data-proof-modal]"),d=document.querySelector('[data-action="open-proof"]'),c=t.querySelector('[data-action="close-proof"]'),f=t.querySelector("[data-proof-overlay]"),h=y=>{i==null||i.classList.toggle("hidden",!y)};d==null||d.addEventListener("click",()=>h(!0)),c==null||c.addEventListener("click",()=>h(!1)),f==null||f.addEventListener("click",()=>h(!1))}catch(a){console.warn("[manage-order-detail] tidak ada invoice/proof",a),t.innerHTML="",document.querySelector("[data-proof-button-slot]")}}function x5(){return{html:`
      <section class="space-y-6">
        <header class="space-y-4 rounded-3xl bg-white p-6 shadow-xl">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Manage Orders</p>
            <h1 class="text-2xl font-semibold text-slate-900">Pembayaran Pesanan</h1>
          </div>
          <form class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" data-order-filter-form>
            <input
              type="text"
              placeholder="Cari nomor pesanan..."
              class="w-full rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-order-search
            />
            <select
              class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-order-payment-filter
            >
              ${v5()}
            </select>
            <button
              type="submit"
              class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              Cari
            </button>
          </form>
        </header>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-order-table>
            <div class="skeleton h-40 rounded-3xl"></div>
          </div>
          <div class="mt-4 flex items-center justify-between" data-order-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-order-table]"),t=document.querySelector("[data-order-pagination]"),a=document.querySelector("[data-order-search]"),r=document.querySelector("[data-order-payment-filter]"),n=document.querySelector("[data-order-filter-form]");if((typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"").toLowerCase()!=="admin_kwarda"){const b=document.querySelector("section");b.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Akses ditolak. Hanya admin Kwarda.</div>';return}const l=typeof fe.getKwarda=="function"?fe.getKwarda():null,i=(l==null?void 0:l.id)??null;if(!i){const b=document.querySelector("section");b.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Akun tidak terhubung ke Kwarda.</div>';return}const d={orders:[],meta:null,page:1,perPage:8,search:"",paymentStatus:"BT"};async function c(){e&&(e.innerHTML='<div class="skeleton h-40 rounded-3xl"></div>');try{const b=await zo({page:d.page,per_page:d.perPage,search:d.search,payment_status:d.paymentStatus,kwarda_id:i});d.orders=Array.isArray(b.items)?b.items:[],d.meta=b.meta??null,f(),y()}catch(b){console.error("Gagal memuat pesanan pembayaran",b),e&&(e.innerHTML=w("Gagal memuat daftar pesanan."))}}function f(){if(e){if(!d.orders.length){e.innerHTML=p();return}e.innerHTML=`
          <div class="hidden lg:grid grid-cols-[4fr,3fr,3fr,1fr] gap-4 border-b border-slate-200 pb-3 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama</span>
            <span>Nomor & Tanggal</span>
            <span>Status</span>
            <span></span>
          </div>
        <div class="space-y-3">
          ${d.orders.map(b=>h(b)).join("")}
        </div>
      `}}function h(b){return`
          <div class="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200 p-4 text-sm text-slate-600 lg:grid-cols-[4fr,3fr,3fr,1fr] lg:items-center lg:border-0">
            <div>
              <p class="text-sm font-semibold text-slate-900">${b.customerName??"Unknown"}</p>
            </div>
            <div>
              <p class="text-xs text-slate-500">#${b.number??b.id}</p>
              <p class="text-xs text-slate-500">${y5(b.createdAt)}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50">
                ${b.statusLabel??"-"}
              </span>
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-slate-600 bg-slate-100">
                ${b.paymentStatusLabel??"-"}
              </span>
            </div>
            <div class="flex items-center justify-end">
              <a
                href="/dashboard/orders/manage/${b.id}"
                data-link
                class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Detail
                <i class="ri-arrow-right-line text-base"></i>
              </a>
            </div>
          </div>
        `}function y(){if(!t||!d.meta)return;const b=d.meta.total??0,_=d.meta.per_page??d.perPage,S=d.meta.page??d.page,A=d.meta.total_pages??Math.max(1,Math.ceil((b||0)/(_||1)));t.innerHTML=`
          <div class="flex items-center justify-between text-xs text-slate-600">
            <p>${b} pesanan · Halaman ${S} dari ${A}</p>
            <div class="flex items-center gap-2">
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="prev" ${S<=1?"disabled":""}>Sebelumnya</button>
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="next" ${S>=A?"disabled":""}>Berikutnya</button>
            </div>
          </div>
        `}t==null||t.addEventListener("click",b=>{const _=b.target.closest("[data-pagination-action]");if(!_||_.disabled)return;const S=_.dataset.paginationAction;if(S==="prev"&&d.page>1&&(d.page-=1,c()),S==="next"&&d.meta){const A=d.meta.total_pages??Math.max(1,Math.ceil((d.meta.total??0)/(d.meta.per_page??1)));d.page<A&&(d.page+=1,c())}}),n==null||n.addEventListener("submit",b=>{b.preventDefault(),d.search=(a==null?void 0:a.value.trim())??"",d.paymentStatus=(r==null?void 0:r.value)??"BT",d.page=1,c()});function p(){return`
          <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">
            Tidak ada pesanan sesuai filter saat ini.
          </div>
        `}function w(b){return`
          <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">
            ${b}
          </div>
        `}c()}}}function y5(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return"-"}}function v5(){return[{value:"BT",label:"Belum Terbayar"},{value:"PA",label:"Pembayaran Anggota Selesai"},{value:"all",label:"Semua Pembayaran"}].map(t=>`<option value="${t.value}">${t.label}</option>`).join("")}function dc(e,t,a="Gagal memuat project."){if(!e.ok)throw new Error((t==null?void 0:t.message)??a);return t&&typeof t=="object"?t.data??t:{}}async function Wm(e={}){const t=new URLSearchParams;t.set("page",e.page??1),t.set("per_page",e.per_page??10),e.status&&t.set("status",e.status);const a=await Te(`/project?${t.toString()}`);return dc(a.response,a.payload,"Gagal memuat project.")}async function Vm(e){if(!e)throw new Error("ID project tidak valid.");const t=await Te(`/project/${e}`);return dc(t.response,t.payload,"Gagal memuat detail project.")}async function w5(e,t,a){if(!e||!t)throw new Error("ID tidak valid.");const r=await Te(`/project/${e}/detail/${t}/status`,{method:"POST",body:JSON.stringify({status:a})});return dc(r.response,r.payload,"Gagal mengubah status.")}const Ud=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function k5(){return{html:`
      <section class="space-y-6" data-laporan-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Laporan</p>
          <h1 class="text-2xl font-semibold text-slate-900">Laporan Penjualan Mitra</h1>
          <p class="text-sm text-slate-500">Ringkasan project mitra yang dibayar melalui KGA.</p>
        </header>
        <div data-laporan-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${Zp()}
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-laporan-shell]"),t=document.querySelector("[data-laporan-table]");if((typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"").toLowerCase()!=="mitra"){e&&(e.innerHTML=Qp("Akses ditolak. Halaman khusus mitra."));return}async function r(){t&&(t.innerHTML=Zp());try{const l=await Wm({status:"done",page:1,per_page:50});console.log("[laporan-penjualan] data",l);const i=l.items??[];if(!i.length){t.innerHTML='<p class="text-sm text-slate-500">Belum ada data penjualan.</p>';return}t.innerHTML=S5(i),n()}catch(l){console.error("[laporan-penjualan] load failed",l),t.innerHTML=Qp(l.message||"Tidak dapat memuat laporan."),ge({title:"Gagal",message:l.message||"Tidak dapat memuat laporan.",type:"error"})}}function n(){t.querySelectorAll('[data-action="detail"]').forEach(i=>{i.addEventListener("click",async()=>{const d=i.getAttribute("data-id");if(d)try{const c=await Vm(d);s(c)}catch(c){console.error("[laporan-penjualan] detail failed",c),ge({title:"Gagal",message:c.message||"Tidak dapat memuat detail.",type:"error"})}})})}function s(l){const d=(Array.isArray(l.details)?l.details:[]).map(f=>`
          <tr class="text-xs text-slate-600">
            <td class="py-2 pr-4">${f.product_name??"-"}</td>
            <td class="py-2 pr-4 text-right">${f.qty??0}</td>
            <td class="py-2 pr-4 text-right">${Ud.format(f.nominal??0)}</td>
            <td class="py-2 text-right font-semibold text-slate-800">${Ud.format(f.subtotal??0)}</td>
          </tr>
        `).join(""),c=d?`
            <div class="overflow-y-auto max-h-80 rounded-2xl border border-slate-100">
              <table class="min-w-full divide-y divide-slate-200 text-sm">
                <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th class="px-4 py-2 text-left font-semibold">Produk</th>
                    <th class="px-4 py-2 text-right font-semibold">Qty</th>
                    <th class="px-4 py-2 text-right font-semibold">Harga</th>
                    <th class="px-4 py-2 text-right font-semibold">Subtotal</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${d}
                </tbody>
              </table>
            </div>
          `:'<p class="text-sm text-slate-500">Tidak ada detail.</p>';Oe({title:`Detail Project #${l.id??""}`,message:c,showIcon:!1,confirmLabel:"Tutup"})}r()}}}function S5(e=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,1fr,1fr,120px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Tanggal</span>
      <span class="mb-1">Nominal</span>
      <span class="mb-1">Status Pembayaran</span>
      <span class="mb-1 text-right">Aksi</span>
    </div>
    <div class="space-y-3">
      ${e.map(t=>{const a=L5(t.created_at??t.createdAt),r=Ud.format(t.total_nominal??t.total??t.nominal??0),n=(t.payment_status??t.paymentStatus??"").toUpperCase()||"Belum Terbayar";return`
            <div class="grid grid-cols-1 gap-3 border-b border-slate-200 pb-4 text-sm text-slate-600 md:grid-cols-[1fr,1fr,1fr,120px] md:items-center">
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Tanggal</p>
                <p class="font-semibold text-slate-900">${a}</p>
              </div>
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Nominal</p>
                <p class="font-semibold text-primary-700">${r}</p>
              </div>
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Status</p>
                <p class="font-semibold text-slate-800">${n}</p>
              </div>
              <div class="flex justify-start md:justify-end">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  data-action="detail"
                  data-id="${t.id??t.project_mitra_id??""}"
                >
                  Detail
                  <i class="ri-arrow-right-line text-sm"></i>
                </button>
              </div>
            </div>
          `}).join("")}
    </div>
  `}function Zp(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function Qp(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function L5(e){if(!e)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(e))}catch{return"-"}}function _5(){return{html:`
      <section class="space-y-6" data-laporan-stok-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Laporan</p>
          <h1 class="text-2xl font-semibold text-slate-900">Laporan Stok Mitra</h1>
          <p class="text-sm text-slate-500">Daftar stok produk mitra yang masih tersedia.</p>
        </header>

        <div data-laporan-stok-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${ef()}
        </div>
      </section>
    `,afterRender:async()=>{document.querySelector("[data-laporan-stok-shell]");const e=document.querySelector("[data-laporan-stok-table]"),t=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"").toLowerCase();t!=="mitra"&&console.warn("[laporan-stok-mitra] role bukan mitra",{role:t});async function a(){e.innerHTML=ef();try{const n=((await Yd({page:1,per_page:200,filter:"has_stock"})).items??[]).filter(s=>Number(s.stock??s.stok??0)>0);if(!n.length){e.innerHTML='<p class="text-sm text-slate-500">Tidak ada stok tersedia.</p>';return}e.innerHTML=A5(n)}catch(r){console.error("[laporan-stok-mitra] load failed",r),e.innerHTML=P5(r.message||"Tidak dapat memuat laporan stok."),ge({title:"Gagal",message:r.message||"Tidak dapat memuat laporan stok.",type:"error"})}}a()}}}function A5(e=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,120px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Produk</span>
      <span class="mb-1 text-right">Stok</span>
    </div>
    <div class="space-y-3">
      ${e.map(t=>{const a=Number(t.stock??t.stok??0);return`
            <div class="grid grid-cols-1 gap-3 border-b border-slate-200 pb-4 text-sm text-slate-600 md:grid-cols-[1fr,120px] md:items-center">
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Produk</p>
                <p class="font-semibold text-slate-900">${t.name??t.product_name??"-"}</p>
              </div>
              <div class="text-left md:text-right">
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Stok</p>
                <p class="font-semibold text-slate-800">${a}</p>
              </div>
            </div>
          `}).join("")}
    </div>
  `}function ef(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function P5(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}const N5=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});async function $5(){const e=new URLSearchParams({type:"kwarda_to_kga",status:"unpaid",page:1,per_page:50}),{response:t,payload:a}=await Te(`/admin/invoice?${e.toString()}`);if(!t.ok)throw new Error((a==null?void 0:a.message)??"Gagal memuat transaksi.");return(a==null?void 0:a.data)??{items:[]}}async function T5(e){const{response:t,payload:a}=await Te(`/admin/invoice/${e}/status`,{method:"POST",body:JSON.stringify({status:"paid"})});if(!t.ok)throw new Error((a==null?void 0:a.message)??"Gagal memperbarui status.");return(a==null?void 0:a.data)??{}}function E5(){return{html:`
      <section class="space-y-6" data-kwarda-pay-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Pembayaran</p>
          <h1 class="text-2xl font-semibold text-slate-900">Konfirmasi Pembayaran Kwarda</h1>
          <p class="text-sm text-slate-500">Daftar transaksi kwarda &rarr; KGA yang menunggu konfirmasi.</p>
        </header>

        <div data-kwarda-pay-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${tf()}
        </div>
      </section>
    `,afterRender:async()=>{const e=typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member";if(!["admin_kga","super_admin"].includes(e)){const n=document.querySelector("[data-kwarda-pay-shell]");n&&(n.innerHTML=af("Akses ditolak."));return}document.querySelector("[data-kwarda-pay-shell]");const t=document.querySelector("[data-kwarda-pay-table]");async function a(){t.innerHTML=tf();try{const s=(await $5()).items??[];if(!s.length){t.innerHTML='<p class="text-sm text-slate-500">Tidak ada transaksi menunggu pembayaran.</p>';return}t.innerHTML=j5(s),r()}catch(n){console.error("[konfirmasi-pembayaran-kwarda] load failed",n),t.innerHTML=af(n.message||"Tidak dapat memuat data."),ge({title:"Gagal",message:n.message||"Tidak dapat memuat data.",type:"error"})}}function r(){t.querySelectorAll('[data-action="mark-paid"]').forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-id"),l=n.getAttribute("data-code");Oe({title:"Konfirmasi Pembayaran",message:`<p class="text-sm text-slate-600">Tandai transaksi ${l?`<strong>${l}</strong>`:""} sudah dibayar?</p>`,confirmLabel:"Tandai Lunas",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const i=document.querySelector("#modal-root"),d=i==null?void 0:i.querySelector("[data-modal-confirm]");d==null||d.setAttribute("disabled","disabled");try{await T5(s),ge({title:"Berhasil",message:"Transaksi ditandai lunas.",type:"success"}),await a()}catch(c){console.error("[konfirmasi-pembayaran-kwarda] mark paid failed",c),ge({title:"Gagal",message:c.message||"Tidak dapat memperbarui status.",type:"error"})}finally{d==null||d.removeAttribute("disabled")}}})})})}a()}}}function j5(e=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,1fr,1fr,140px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Kode Transaksi</span>
      <span class="mb-1">Kwarda</span>
      <span class="mb-1 text-right">Total</span>
      <span class="mb-1 text-right">Aksi</span>
    </div>
    <div class="space-y-3">
      ${e.map(t=>{const a=N5.format(t.total??0),r=t.code??t.number??`#${t.id??""}`,n=t.nama_kwarda??t.kwarda_name??t.kwarda??"-",s=t.order_id??"";return`
            <div class="grid grid-cols-1 gap-3 border-b border-slate-200 pb-4 text-sm text-slate-600 md:grid-cols-[1fr,1fr,1fr,140px] md:items-center">
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Kode Transaksi</p>
                <p class="font-semibold text-slate-900">${r}</p>
              </div>
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Kwarda</p>
                <p class="font-semibold text-slate-800">${n}</p>
              </div>
              <div class="text-left md:text-right">
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Total</p>
                <p class="font-semibold text-primary-700">${a}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 md:justify-end">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
                  data-action="mark-paid"
                  data-id="${t.id??""}"
                  data-code="${r}"
                >
                  Terbayar
                </button>
                ${s?`<a href="/dashboard/orders/manage/${s}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">Lihat detail</a>`:""}
              </div>
            </div>
          `}).join("")}
    </div>
  `}function tf(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function af(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}const C5=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});async function q5(){const e=new URLSearchParams({type:"kga_to_mitra",status:"unpaid",page:1,per_page:50}),{response:t,payload:a}=await Te(`/admin/invoice?${e.toString()}`);if(!t.ok)throw new Error((a==null?void 0:a.message)??"Gagal memuat transaksi.");return(a==null?void 0:a.data)??{items:[]}}async function M5(e){const{response:t,payload:a}=await Te(`/admin/invoice/${e}/status`,{method:"POST",body:JSON.stringify({status:"paid"})});if(!t.ok)throw new Error((a==null?void 0:a.message)??"Gagal memperbarui status.");return(a==null?void 0:a.data)??{}}function I5(){return{html:`
      <section class="space-y-6" data-mitra-invoice-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Pembayaran</p>
          <h1 class="text-2xl font-semibold text-slate-900">Konfirmasi Tagihan Mitra</h1>
          <p class="text-sm text-slate-500">Daftar transaksi KGA → Mitra yang menunggu konfirmasi.</p>
        </header>

        <div data-mitra-invoice-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${rf()}
        </div>
      </section>
    `,afterRender:async()=>{const e=typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member";if(!["admin_kga","super_admin"].includes(e)){const n=document.querySelector("[data-mitra-invoice-shell]");n&&(n.innerHTML=nf("Akses ditolak."));return}const t=document.querySelector("[data-mitra-invoice-table]");async function a(){t.innerHTML=rf();try{const s=(await q5()).items??[];if(!s.length){t.innerHTML='<p class="text-sm text-slate-500">Tidak ada transaksi menunggu pembayaran.</p>';return}t.innerHTML=D5(s),r()}catch(n){console.error("[konfirmasi-tagihan-mitra] load failed",n),t.innerHTML=nf(n.message||"Tidak dapat memuat data."),ge({title:"Gagal",message:n.message||"Tidak dapat memuat data.",type:"error"})}}function r(){t.querySelectorAll('[data-action="mark-paid"]').forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-id"),l=n.getAttribute("data-code");Oe({title:"Konfirmasi Pembayaran",message:`<p class="text-sm text-slate-600">Tandai transaksi ${l?`<strong>${l}</strong>`:""} sudah dibayar?</p>`,confirmLabel:"Tandai Lunas",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const i=document.querySelector("#modal-root"),d=i==null?void 0:i.querySelector("[data-modal-confirm]");d==null||d.setAttribute("disabled","disabled");try{await M5(s),ge({title:"Berhasil",message:"Transaksi ditandai lunas.",type:"success"}),await a()}catch(c){console.error("[konfirmasi-tagihan-mitra] mark paid failed",c),ge({title:"Gagal",message:c.message||"Tidak dapat memperbarui status.",type:"error"})}finally{d==null||d.removeAttribute("disabled")}}})})})}a()}}}function D5(e=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,1fr,1fr,160px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Kode Transaksi</span>
      <span class="mb-1">Nama Mitra</span>
      <span class="mb-1 text-right">Total</span>
      <span class="mb-1 text-right">Aksi</span>
    </div>
    <div class="space-y-3">
      ${e.map(t=>{const a=C5.format(t.total??0),r=t.code??t.number??`#${t.id??""}`,n=t.mitra_name??t.mitra??t.user_name??"-",s=t.project_id??"";return`
            <div class="grid grid-cols-1 gap-3 border-b border-slate-200 pb-4 text-sm text-slate-600 md:grid-cols-[1fr,1fr,1fr,160px] md:items-center">
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Kode Transaksi</p>
                <p class="font-semibold text-slate-900">${r}</p>
              </div>
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Nama Mitra</p>
                <p class="font-semibold text-slate-800">${n}</p>
              </div>
              <div class="text-left md:text-right">
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Total</p>
                <p class="font-semibold text-primary-700">${a}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 md:justify-end">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
                  data-action="mark-paid"
                  data-id="${t.id??""}"
                  data-code="${r}"
                >
                  Terbayar
                </button>
                ${s?`<a href="/dashboard/pesanan/${s}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">Lihat detail</a>`:""}
              </div>
            </div>
          `}).join("")}
    </div>
  `}function rf(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function nf(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}const sf=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),R5=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];function wi(){return{html:`
      <section class="space-y-6" data-kga-penjualan-shell>
        <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <header class="space-y-1">
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Laporan Penjualan</p>
              <h1 class="text-2xl font-semibold text-slate-900" data-report-title>Penjualan Anggota ke KGA</h1>
            </header>
            <div class="flex flex-col gap-3 md:flex-row md:items-end md:gap-3">
              <div class="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
                <div>
                  <p class="text-[11px] uppercase tracking-wide text-slate-400">Bulan</p>
                  <select data-filter-month class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 md:pr-10">
                  </select>
                </div>
                <div>
                  <p class="text-[11px] uppercase tracking-wide text-slate-400">Tahun</p>
                  <select data-filter-year class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 md:pr-10">
                  </select>
                </div>
              </div>
              <button
                type="button"
                data-action="apply-filter"
                class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-report-table>
            ${of()}
          </div>
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-report-table]"),t=document.querySelector("[data-filter-month]"),a=document.querySelector("[data-filter-year]"),r=document.querySelector('[data-action="apply-filter"]'),n=document.querySelector("[data-report-title]"),s=typeof window<"u"?window.location.pathname:"",l=s.includes("/dashboard/laporan/kga-penjualan-mitra")||s.includes("/dashboard/laporan/pembelian-mitra")||s.includes("/dashboard/laporan/penjualan-mitra"),i=s.includes("/dashboard/laporan/pembelian-mitra")||s.includes("/dashboard/laporan/penjualan-mitra"),d=s.includes("/dashboard/laporan/pembelian-kga"),c=d||s.includes("/dashboard/laporan/penjualan-mitra")?"kga_to_mitra":l?"mitra_to_kga":"kwarda_to_kga",f=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member").toLowerCase();if(!(c==="kwarda_to_kga"&&["admin_kga","super_admin"].includes(f)||c==="mitra_to_kga"&&!i&&["admin_kga","super_admin"].includes(f)||i&&f==="mitra"||c==="kga_to_mitra"&&d&&["admin_kga","super_admin"].includes(f))){const k=document.querySelector("[data-kga-penjualan-shell]");k&&(k.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}n&&(d?n.textContent="Pembelian KGA":c==="kga_to_mitra"&&i?n.textContent="Penjualan Mitra":i?n.textContent="Pembelian Mitra":n.textContent=l?"Penjualan Mitra ke KGA":"Penjualan Anggota ke KGA");const y=new Date,p=y.getMonth()+1,w=y.getFullYear(),b={items:[],months:new Set,years:new Set,selectedMonth:p,selectedYear:w};function _(){const k=Array.from(b.months).sort((j,W)=>j-W),I=Array.from(b.years).sort((j,W)=>W-j);if(t){const j=k.map(W=>`<option value="${W}" ${String(b.selectedMonth)===String(W)?"selected":""}>${R5[W-1]??W}</option>`);t.innerHTML=j.join("")}if(a){const j=I.map(W=>`<option value="${W}" ${String(b.selectedYear)===String(W)?"selected":""}>${W}</option>`);a.innerHTML=j.join("")}}function S(k=[]){b.months.add(p),b.years.add(w),k.forEach(I=>{const j=I.created_at??I.createdAt,W=j?new Date(j):null;W&&!Number.isNaN(W.getTime())&&(b.months.add(W.getMonth()+1),b.years.add(W.getFullYear()))})}function A(){if(!e)return;if(!b.items.length){e.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada data transaksi.</div>';return}const k=b.items.reduce((F,q)=>F+Number(q.total??0),0),I=`
          <div class="hidden md:grid grid-cols-[1fr,2fr,1fr,1fr] gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
            <span>Tanggal</span>
            <span>Transaksi</span>
            <span class="text-right">Total</span>
            <span>Keterangan</span>
          </div>
        `,j=b.items.map(F=>{const q=F5(F.created_at??F.createdAt),J=F.order_id??F.orderId,P=F.project_id??F.projectId??null,C=F.project_code??P??"",M=c==="kga_to_mitra"&&C?C:F.order_code??F.code??J??"",D=F.user_name??F.user??"-",Q=F.nama_kwarda??F.kwarda??"",se=(F.status??"").toLowerCase()==="unpaid"?"Belum Terbayar":"",X=sf.format(Number(F.total??0)),ce=c==="kwarda_to_kga",me=c!=="kga_to_mitra"&&!l;let re="#";return c==="kga_to_mitra"&&P?re=`/dashboard/pesanan/${P}`:c==="mitra_to_kga"&&i&&J?re=`/dashboard/order/${J}`:J&&(re=`/dashboard/orders/manage/${J}`),`
              <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[1fr,2fr,1fr,1fr] md:items-center">
                <div>
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Tanggal</p>
                  <p class="font-semibold text-slate-900">${q}</p>
                </div>
                <div>
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Transaksi</p>
                  <a href="${re}" data-link class="font-semibold text-primary-700 hover:underline">
                    ${M||"-"}
                  </a>
                  ${c==="kga_to_mitra"?d?`<p class="text-[11px] text-slate-600">Vendor: ${D}</p>`:"":me?`<p class="text-[11px] text-slate-600">a/n ${D}</p>`:""}
                  ${ce&&Q?`<p class="text-[11px] text-slate-500"><strong>${Q}</strong></p>`:""}
                </div>
                <div class="text-left md:text-right">
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Total</p>
                  <p class="font-semibold text-primary-700">${X}</p>
                </div>
                <div>
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Keterangan</p>
                  ${se?'<p class="text-sm font-semibold text-red-600">Belum Terbayar</p>':""}
                </div>
              </div>
            `}).join(""),W=`
          <div class="mt-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-3 text-sm font-semibold text-slate-800 md:grid md:grid-cols-[1fr,2fr,1fr,1fr] md:items-center">
            <span class="hidden md:block"></span>
            <span>Total</span>
            <span class="text-left md:text-right text-primary-700">${sf.format(k)}</span>
            <span></span>
          </div>
        `;e.innerHTML=I+'<div class="space-y-3">'+j+"</div>"+W}async function L({month:k,year:I,updateOptions:j=!1}={}){e&&(e.innerHTML=of());try{let W;i?W=await as({type:c,status:"all",month:k||p,year:I||w,per_page:200}):W=await $d({type:c,status:"all",month:k||p,year:I||w,per_page:200});const F=Array.isArray(W.items)?W.items:[];b.items=F,j&&(S(F),_()),A()}catch(W){console.error("[kga-penjualan-anggota] failed load",W),e&&(e.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat laporan.</div>'),ge({title:"Gagal",message:(W==null?void 0:W.message)??"Tidak dapat memuat laporan.",type:"error"})}}r==null||r.addEventListener("click",()=>{b.selectedMonth=Number(t==null?void 0:t.value)||p,b.selectedYear=Number(a==null?void 0:a.value)||w,L({month:b.selectedMonth,year:b.selectedYear,updateOptions:!1})}),await L({month:p,year:w,updateOptions:!0})}}}function F5(e){if(!e)return"-";try{const t=new Date(e);return Number.isNaN(t.getTime())?"-":String(t.getDate())}catch{return"-"}}function of(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}const O5=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function B5(e){return e?{waiting:"Waiting",pengerjaan:"Tahap Pengadaan",dikirim:"Pengiriman ke Kwarda",done:"Selesai"}[e]??e:"-"}function U5(){return{html:`
      <section class="space-y-6">
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Project</p>
              <h1 class="text-2xl font-semibold text-slate-900">Daftar Project</h1>
              <p class="text-sm text-slate-500">Pantau progress produksi.</p>
            </div>
            <div class="flex flex-col gap-2 sm:flex-row">
              <input type="text" placeholder="Cari kode / mitra / kwarda..." class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200 sm:w-64" data-project-search />
              <select class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-200" data-project-filter>
                <option value="active">Aktif</option>
                <option value="done">Selesai</option>
              </select>
            </div>
          </div>
        </header>

        <div class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="space-y-4" data-project-list>
            <div class="skeleton h-36 rounded-3xl"></div>
            <div class="skeleton h-36 rounded-3xl"></div>
          </div>
          <div class="mt-6 flex items-center justify-between text-sm text-slate-600" data-project-pagination></div>
        </div>
      </section>
    `,afterRender:()=>{const e=document.querySelector("[data-project-list]"),t=document.querySelector("[data-project-pagination]"),a=document.querySelector("[data-project-filter]"),r=document.querySelector("[data-project-search]");typeof fe.getRole=="function"&&fe.getRole();const n={page:1,perPage:8,status:"active",search:"",items:[],meta:null},s=c=>{const f=String(c??"").toLowerCase();return f==="done"?"bg-emerald-100 text-emerald-700 border-emerald-200":f==="dikirim"?"bg-amber-50 text-amber-700 border-amber-200":f==="pengerjaan"?"bg-blue-50 text-blue-700 border-blue-200":"bg-slate-100 text-slate-700 border-slate-200"};function l(){if(e){if(!n.items.length){e.innerHTML='<div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 p-10 text-center text-sm text-slate-600">Belum ada data.</div>',t==null||t.classList.add("hidden");return}e.innerHTML=n.items.map(c=>`
              <article class="flex flex-col gap-3 rounded-3xl border ${String(c.status??"").toLowerCase()==="done"?"border-emerald-200 bg-emerald-50/60":"border-slate-100"} p-5 shadow-sm sm:flex-row sm:items-center">
                <div class="flex-1">
                  <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>${c.kwarda??"Kwarda -"}</span>
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${c.order_code??"-"}</span>
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${c.kode_bidding??"-"}</span>
                  </div>
                  <h2 class="mt-1 text-lg font-semibold text-slate-900">${c.mitra_name??"Mitra"}</h2>
                  <p class="text-sm text-slate-500">Total ${O5.format(c.total_nominal??0)}</p>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <span class="rounded-full border ${s(c.status)} px-3 py-1 text-xs font-semibold">${B5(c.status)}</span>
                  <a href="/dashboard/pesanan/${c.id}" data-link class="inline-flex items-center gap-1 rounded-full border border-primary-600 px-4 py-2 text-xs font-semibold text-primary-600 transition hover:bg-primary-50">
                    Lihat Detail <i class="ri-arrow-right-line text-xs"></i>
                  </a>
                </div>
              </article>
            `).join(""),t==null||t.classList.remove("hidden")}}function i(){if(!t||!n.meta)return;const{page:c,per_page:f,total:h}=n.meta,y=Math.max(1,Math.ceil((h??0)/f));t.innerHTML=`
          <div class="flex items-center gap-2">
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="prev" ${c<=1?"disabled":""}>Sebelumnya</button>
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="next" ${c>=y?"disabled":""}>Berikutnya</button>
          </div>
          <p>${h??0} project • Halaman ${c} dari ${y}</p>
        `}async function d(){e&&(e.innerHTML='<div class="skeleton h-36 rounded-3xl"></div><div class="skeleton h-36 rounded-3xl"></div>');try{const c=await Wm({page:n.page,per_page:n.perPage,status:n.status==="active"?"":"done",search:n.search});n.items=c.items??[],n.meta=c.meta??null,l(),i()}catch(c){console.error("[project-list] gagal memuat",c),ge({type:"error",title:"Gagal",message:(c==null?void 0:c.message)??"Tidak dapat memuat project."})}}r==null||r.addEventListener("keypress",c=>{c.key==="Enter"&&(c.preventDefault(),n.search=r.value.trim(),n.page=1,d())}),a.value=n.status,a==null||a.addEventListener("change",()=>{n.status=a.value,n.page=1,d()}),t==null||t.addEventListener("click",c=>{const f=c.target.closest("button");if(!f||f.disabled)return;const h=f.dataset.action;if(h==="prev"&&n.page>1)n.page-=1;else if(h==="next"&&n.meta){const y=Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<y&&(n.page+=1)}d()}),d()}}}const H5=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function wd(e){return{waiting:"Waiting",pengerjaan:"Tahap Pengadaan",dikirim:"Pengiriman ke Kwarda",done:"Selesai"}[e]??e??"-"}function lf(e){const t=String(e??"").toLowerCase();return t==="done"?"bg-emerald-100 text-emerald-700 border-emerald-200":t==="dikirim"?"bg-amber-100 text-amber-700 border-amber-200":t==="pengerjaan"?"bg-blue-100 text-blue-700 border-blue-200":"bg-slate-100 text-slate-700 border-slate-200"}function K5(e={}){return{html:`
      <section class="space-y-6" data-project-detail>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Project</p>
              <h1 class="text-2xl font-semibold text-slate-900" data-project-title>Memuat...</h1>
              <p class="text-sm text-slate-500" data-project-subtitle></p>
            </div>
            <span class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700" data-project-status>Loading</span>
          </div>
        </header>

        <div class="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <article class="rounded-3xl bg-white p-6 shadow-sm">
            <h2 class="text-lg font-semibold text-slate-900">Detail Produk</h2>
            <div class="mt-4 space-y-3" data-detail-list>
              <div class="skeleton h-16 rounded-2xl"></div>
              <div class="skeleton h-16 rounded-2xl"></div>
            </div>
          </article>
          <aside class="rounded-3xl bg-white p-6 shadow-sm space-y-3">
            <h3 class="text-base font-semibold text-slate-900">Ringkasan</h3>
            <p class="text-sm text-slate-600" data-project-order></p>
            <p class="text-sm text-slate-600" data-project-kwarda></p>
            <p class="text-sm text-slate-600" data-project-mitra></p>
            <p class="text-sm font-semibold text-slate-900" data-project-total></p>
          </aside>
        </div>
      </section>
    `,afterRender:async()=>{var b;const t=Number(((b=e==null?void 0:e.params)==null?void 0:b.id)??0),a=document.querySelector("[data-project-detail]");if(!t||!a)return;const r=a.querySelector("[data-project-title]"),n=a.querySelector("[data-project-subtitle]"),s=a.querySelector("[data-project-status]"),l=a.querySelector("[data-detail-list]"),i=a.querySelector("[data-project-order]"),d=a.querySelector("[data-project-kwarda]"),c=a.querySelector("[data-project-mitra]"),f=a.querySelector("[data-project-total]"),h=typeof fe.getRole=="function"?fe.getRole():"mitra";let y=null;const p=(_=[])=>{if(l){if(!_.length){l.innerHTML='<p class="text-sm text-slate-500">Tidak ada detail.</p>';return}l.innerHTML=_.map(S=>{const A=String(S.status??"").toLowerCase();let L="",k="";h==="mitra"&&A==="waiting"?(L="Mulai Dikerjakan",k="pengerjaan"):h==="mitra"&&A==="pengerjaan"?(L="Kirim ke Kwarda",k="dikirim"):h==="admin_kwarda"&&A==="dikirim"&&(L="Diterima",k="done");const I=!L;return`
              <div class="flex flex-col gap-3 rounded-2xl border border-slate-100 px-4 py-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p class="text-sm font-semibold text-slate-900">${S.product_name??"Produk"}</p>
                  <p class="text-xs text-slate-500">Qty: ${S.qty??0}</p>
                  <p class="text-xs text-slate-500">Status: ${wd(A)}</p>
                </div>
                <div class="flex items-center gap-2">
                  <span class="rounded-full border ${lf(A)} px-3 py-1 text-[11px] font-semibold">${wd(A)}</span>
                  <button class="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${I?"bg-slate-100 text-slate-400 cursor-not-allowed":"bg-slate-900 text-white hover:bg-slate-800"}" data-action="update-status" data-detail-id="${S.id}" data-next-status="${k}" ${I?"disabled":""}>
                    ${L?`<i class="ri-arrow-right-up-line text-sm"></i>${L}`:"—"}
                  </button>
                </div>
              </div>
            `}).join(""),l.querySelectorAll('button[data-action="update-status"]').forEach(S=>{S.addEventListener("click",async()=>{const A=S.dataset.nextStatus,L=Number(S.dataset.detailId);!A||!L||await mt(S,async()=>{try{await w5(t,L,A),ge({type:"success",title:"Berhasil",message:"Status diperbarui."}),await w()}catch(k){ge({type:"error",title:"Gagal",message:(k==null?void 0:k.message)??"Tidak dapat memperbarui status."})}})})})}},w=async()=>{try{const _=await Vm(t);y=_;const S=_.project??{},A=_.details??[];r.textContent=S.kode_bidding?`Project ${S.kode_bidding}`:"Project";const L=S.order_id??S.orderId??null,k=S.order_code??S.orderCode??"-",I=Ci(S.order_status??S.orderStatus),j=L?`<a href="/dashboard/orders/manage/${L}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-primary-600 hover:text-primary-500">${k}<i class="ri-external-link-line text-[13px]"></i></a>`:k;n.innerHTML=`Order ${j} • Mitra ${S.mitra_name??"-"}`,s.textContent=wd(S.status),s.className=`rounded-full border px-3 py-1 text-xs font-semibold ${lf(S.status)}`,i.innerHTML=`Order: ${j} • Status: ${I}`,d.textContent=`Kwarda: ${S.nama_kwarda??"-"}`,c.textContent=`Mitra: ${S.mitra_name??"-"}`,h==="admin_kwarda"?f==null||f.classList.add("hidden"):(f==null||f.classList.remove("hidden"),f.textContent=`Nilai: ${H5.format(S.total_nominal??0)}`),p(A)}catch(_){console.error("[project-detail] gagal memuat",_),ge({type:"error",title:"Gagal",message:(_==null?void 0:_.message)??"Tidak dapat memuat detail project."}),a.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Detail project tidak tersedia.</div>'}};await w()}}}const G5=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),z5={anggota_to_kwarda:{title:"Tagihan Untuk Anggota"},kwarda_to_kga:{title:"Tagihan Untuk Kwarda"},kga_to_mitra:{title:"Tagihan Untuk KGA"},mitra_to_kga:{title:"Tagihan Untuk Mitra"},umum_to_kga:{title:"Invoice Pengguna Umum"}},W5=[{id:"unpaid",label:"Unpaid"},{id:"paid",label:"Paid"},{id:"all",label:"Semua"}];function V5(e={}){return{html:`
      <section class="space-y-6" data-invoice-shell>
        <header class="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Invoice</p>
            <h1 class="text-2xl font-semibold text-slate-900" data-invoice-title>Memuat...</h1>
            <p class="text-sm text-slate-500">Kelola tagihan sesuai peran Anda.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select
              class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-invoice-status
            >
              ${W5.map(t=>`<option value="${t.id}">${t.label}</option>`).join("")}
            </select>
          </div>
        </header>
        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div data-invoice-list>
            ${df()}
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-500" data-invoice-pagination></div>
        </div>
      </section>
    `,afterRender:async({params:t})=>{var w;const a=document.querySelector("[data-invoice-shell]"),r=document.querySelector("[data-invoice-title]"),n=document.querySelector("[data-invoice-status]"),s=document.querySelector("[data-invoice-list]"),l=document.querySelector("[data-invoice-pagination]"),i=((w=e==null?void 0:e.params)==null?void 0:w.type)??(t==null?void 0:t.type)??"",d=z5[i]??null;if((typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"").toLowerCase(),!i||!d){a.innerHTML=cf("Tipe invoice tidak valid.");return}const c={status:"unpaid",page:1,perPage:10,items:[],meta:null};r.textContent=d.title,n==null||n.addEventListener("change",()=>{c.status=n.value||"unpaid",c.page=1,f()}),l==null||l.addEventListener("click",b=>{const _=b.target.closest("[data-page]");if(!_)return;const S=Number(_.dataset.page);Number.isFinite(S)&&S>0&&S!==c.page&&(c.page=S,f())});async function f(){s&&(s.innerHTML=df());try{const b=await as({type:i,status:c.status,page:c.page,per_page:c.perPage});c.items=Array.isArray(b.items)?b.items:[],c.meta=b.meta??null,h(),y()}catch(b){console.error("[invoice] failed load",b),s&&(s.innerHTML=cf("Tidak dapat memuat invoice.")),ge({title:"Gagal",message:(b==null?void 0:b.message)??"Tidak dapat memuat invoice.",type:"error"})}}function h(){if(s){if(s.classList.add("space-y-3"),!c.items.length){s.innerHTML=J5();return}s.innerHTML=c.items.map(p).join("")}}function y(){if(!l)return;const b=c.meta;if(!b){l.innerHTML="";return}const _=b.total_pages??1,S=b.page??1,A=b.total??0,L=S>1?S-1:null,k=S<_?S+1:null;l.innerHTML=`
          <div class="flex items-center gap-2">
            <button ${L?"":"disabled"} data-page="${L??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Prev</button>
            <span>Hal ${S} / ${_} • ${A} data</span>
            <button ${k?"":"disabled"} data-page="${k??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Next</button>
          </div>
        `}function p(b){const _=(b.status??"").toLowerCase()==="paid"?"Paid":"Unpaid",S=(b.status??"").toLowerCase()==="paid"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700",A=`/dashboard/tagihan/${b.id??b.code??""}`,L=b.project_id&&b.project_id!==null&&b.project_id!==void 0?`<p class="text-xs text-slate-500">Project: ${b.project_id}</p>`:"";return`
          <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold text-slate-900">${b.code??"-"}</p>
              <p class="text-xs text-slate-500">Total: ${G5.format(b.total??0)}</p>
              <p class="text-xs text-slate-500">Order/Project: ${b.order_code??b.project_code??"-"}</p>
              ${L}
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full px-3 py-1 text-[11px] font-semibold ${S}">${_}</span>
              <a href="${A}" data-link class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                Detail
                <i class="ri-arrow-right-line text-sm"></i>
              </a>
            </div>
          </div>
        `}await f()}}}function df(){return`
    <div class="space-y-3">
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
    </div>
  `}function J5(){return`
    <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-6 text-center text-sm text-slate-600">
      Tidak ada invoice dengan filter ini.
    </div>
  `}function cf(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}const kd=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function Sd(e={}){return{html:`
      <section class="space-y-6" data-invoice-detail-shell>
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Invoice</p>
              <h1 class="text-2xl font-semibold text-slate-900" data-invoice-code>Memuat...</h1>
              <p class="text-sm text-slate-500" data-invoice-type></p>
            </div>
            <span class="rounded-full px-3 py-1 text-xs font-semibold" data-invoice-status></span>
          </div>
          <div class="mt-6 space-y-3 text-sm text-slate-600" data-invoice-body>
            ${Y5()}
          </div>
          <!-- Temporarily hidden: Unggah bukti transfer section -->
        <!-- Uncomment when needed in the future: This feature allows users to upload proof of payment/transfer -->
        <!-- <div class="mt-6" data-proof-upload></div> -->
        </div>
      </section>
    `,afterRender:async({params:t})=>{var c;const a=((c=e==null?void 0:e.params)==null?void 0:c.id)??(t==null?void 0:t.id)??"",r=document.querySelector("[data-invoice-detail-shell]"),n=document.querySelector("[data-invoice-code]"),s=document.querySelector("[data-invoice-type]"),l=document.querySelector("[data-invoice-status]"),i=document.querySelector("[data-invoice-body]"),d=document.querySelector("[data-proof-upload]");if(!a){r.innerHTML=uf("Invoice tidak ditemukan.");return}try{const f=await N0(a);n.textContent=f.code??"-",s.textContent=f.type??"";const h=(f.status??"").toLowerCase()==="paid";l.textContent=h?"Paid":"Unpaid",l.className=`rounded-full px-3 py-1 text-xs font-semibold ${h?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`;const y=f.project_id&&f.project_id!==null&&f.project_id!==void 0?`<p>Project: <span class="font-semibold text-slate-900">${f.project_id}</span></p>`:"",p=f.order_id&&f.order_id!==null&&f.order_id!==void 0?`<p>Order: <span class="font-semibold text-slate-900">${f.order_code??f.order_id}</span></p>`:"",w=Array.isArray(f.items)?f.items:[],b=w.length>0?`
              <div class="mt-4 rounded-2xl border border-slate-200">
                <div class="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500">
                  <span>Item</span><span>Qty</span><span>Harga</span><span>Subtotal</span>
                </div>
                <div class="divide-y divide-slate-100">
                  ${w.map(S=>`
                        <div class="grid grid-cols-[2fr_1fr_1fr_1fr] px-4 py-2 text-sm text-slate-700">
                          <span>${S.name??"-"}</span>
                          <span>${S.quantity??0}</span>
                          <span>${kd.format(S.price??0)}</span>
                          <span class="font-semibold">${kd.format(S.subtotal??0)}</span>
                        </div>
                      `).join("")}
                </div>
              </div>
            `:'<p class="mt-3 text-sm text-slate-500">Tidak ada item.</p>',_=h?"":await Z5(f);i.innerHTML=`
          <p>Total: <span class="font-semibold text-slate-900">${kd.format(f.total??0)}</span></p>
          ${y}
          ${p}
          <p>Dibuat: ${f.created_at??"-"}</p>
          ${!h&&_?`<div class="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">${_}</div>`:""}
          ${b}
        `,X5({container:d,paid:h,status:f.status,invoiceId:f.id??f.code??a,proofs:f.proofs??[]})}catch(f){console.error("[invoice-detail] gagal memuat",f),i.innerHTML=uf("Tidak dapat memuat invoice."),ge({title:"Gagal",message:(f==null?void 0:f.message)??"Invoice tidak ditemukan.",type:"error"})}}}}function Y5(){return`
    <div class="space-y-2">
      <div class="skeleton h-5 w-1/2 rounded-full"></div>
      <div class="skeleton h-5 w-1/3 rounded-full"></div>
      <div class="skeleton h-5 w-1/4 rounded-full"></div>
    </div>
  `}function uf(e){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${e}
    </div>
  `}function X5({container:e,paid:t,status:a,invoiceId:r,proofs:n=[]}){if(!e)return;if(!document.querySelector("[data-proof-upload]")){if(Array.isArray(n)&&n.length>0){const b=`
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          ${n.map(_=>{var L;const S=((L=_.media)==null?void 0:L.file_path)??"",A=_.note??"";return`
                <figure class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  ${S?`<img src="${S}" alt="Bukti transfer" class="h-32 w-full object-cover" loading="lazy" />`:""}
                  ${A?`<figcaption class="px-3 py-2 text-xs text-slate-600">${A}</figcaption>`:""}
                </figure>
              `}).join("")}
        </div>
      `;e.innerHTML=`
        <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
          <div>
            <p class="text-sm font-semibold text-slate-900">Bukti transfer</p>
            <p class="text-xs text-slate-500">Fitur unggah bukti transfer sedang dinonaktifkan sementara.</p>
          </div>
          ${b}
        </div>
      `}return}const l=t===!0,i=(a??"").toLowerCase(),d=!l&&(i==="unpaid"||i==="pending_verification"||i===""),c=Array.isArray(n)&&n.length>0,f=c?`
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        ${n.map(b=>{var A;const _=((A=b.media)==null?void 0:A.file_path)??"",S=b.note??"";return`
              <figure class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                ${_?`<img src="${_}" alt="Bukti transfer" class="h-32 w-full object-cover" loading="lazy" />`:""}
                ${S?`<figcaption class="px-3 py-2 text-xs text-slate-600">${S}</figcaption>`:""}
              </figure>
            `}).join("")}
      </div>
    `:"";if(!d&&c){e.innerHTML=`
      <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
        <div>
          <p class="text-sm font-semibold text-slate-900">Bukti transfer</p>
          <p class="text-xs text-slate-500">Sudah diunggah. Menunggu verifikasi atau sudah dibayar.</p>
        </div>
        ${f}
      </div>
    `;return}e.innerHTML=`
    <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-5">
      <div class="flex items-center justify-between gap-2">
        <div>
          <p class="text-sm font-semibold text-slate-900">Unggah bukti transfer</p>
          <p class="text-xs text-slate-500">Lampirkan bukti pembayaran untuk diproses admin.</p>
        </div>
      </div>
      <form class="mt-4 space-y-3" data-proof-form>
        <label class="block">
          <span class="text-xs font-semibold text-slate-600">File (gambar/pdf)</span>
          <input type="file" accept="image/*" class="mt-1 block w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm" data-proof-file />
        </label>
        <label class="block">
          <span class="text-xs font-semibold text-slate-600">Catatan (opsional)</span>
          <textarea rows="2" class="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" data-proof-note placeholder="Bank, waktu transfer, referensi"></textarea>
        </label>
        <button type="submit" class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500" data-proof-submit>
          Kirim Bukti
          <i class="ri-upload-line text-base"></i>
        </button>
        <p class="text-xs text-slate-500">Fitur upload ini membutuhkan koneksi ke backend penyimpanan bukti.</p>
        ${c?`<div class="pt-2">${f}</div>`:""}
      </form>
    </div>
  `;const h=e.querySelector("[data-proof-form]"),y=e.querySelector("[data-proof-file]"),p=e.querySelector("[data-proof-note]"),w=e.querySelector("[data-proof-submit]");h==null||h.addEventListener("submit",b=>{var A,L;b.preventDefault();const _=(A=y==null?void 0:y.files)==null?void 0:A[0],S=((L=p==null?void 0:p.value)==null?void 0:L.trim())??"";if(!_){ge({title:"Perhatian",message:"Pilih file bukti terlebih dulu.",type:"warning"});return}w==null||w.setAttribute("disabled","disabled"),$0(r,{file:_,note:S}).then(()=>{ge({title:"Berhasil",message:"Bukti terkirim, menunggu verifikasi.",type:"success"}),y.value="",p&&(p.value="")}).catch(k=>{console.error("[invoice-detail] upload proof failed",k),ge({title:"Gagal",message:(k==null?void 0:k.message)??"Tidak dapat mengunggah bukti.",type:"error"})}).finally(()=>{w==null||w.removeAttribute("disabled")})})}async function Z5(e){const t=(e.type??"").toLowerCase();try{if(t==="anggota_to_kwarda"){const a=await Q5(e.kwarda_id);return Ld("Kwarda",a)}if(t==="kwarda_to_kga"||t==="mitra_to_kga"||t==="umum_to_kga"){const a=await ew();return Ld("KGA",a)}if(t==="kga_to_mitra"){const a=await tw(e.user_id);return Ld("Mitra",a)}}catch(a){console.error("[invoice-detail] rekening info gagal",a)}return""}function Ld(e,t){if(!t)return"";if(typeof t=="string")return`Rekening tujuan (${e}): <span class="font-semibold">${t}</span>`;const a=[t.bank_name,t.bank_account,t.bank_holder].filter(Boolean).join(" | ");return a?`Rekening tujuan (${e}): <span class="font-semibold">${a}</span>`:""}async function Q5(e){var r;if(!e)return"";const{response:t,payload:a}=await Te(`/kwarda/${e}`,{method:"GET"});return t.ok?cc(((r=a==null?void 0:a.data)==null?void 0:r.rekening)??""):""}async function ew(){const{response:e,payload:t}=await Te("/settings/organization",{method:"GET"});return e.ok?cc(t==null?void 0:t.data):""}async function tw(e){var n;if(!e)return"";const{response:t,payload:a}=await Te(`/user/mitra/${e}`,{method:"GET"});if(!t.ok)return"";const r=((n=a==null?void 0:a.data)==null?void 0:n.meta)??{};return cc(r.rekening??"")}function cc(e){if(!e)return"";if(typeof e=="string"){const t=e.trim();if(!t)return"";try{const a=JSON.parse(t);if(a&&typeof a=="object")return{bank_name:(a.bank_name??"").toString().trim(),bank_account:(a.bank_account??"").toString().trim(),bank_holder:(a.bank_holder??"").toString().trim()}}catch{}return t}return typeof e=="object"?{bank_name:(e.bank_name??"").toString().trim(),bank_account:(e.bank_account??"").toString().trim(),bank_holder:(e.bank_holder??"").toString().trim()}:""}const aw=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function rw(){return{html:`
      <section class="space-y-6" data-history-shell>
        <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">History Transaksi</p>
            <h1 class="text-2xl font-semibold text-slate-900" data-history-title>Transaksi Mitra</h1>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-history-table>
            ${pf()}
          </div>
        </div>
      </section>
    `,afterRender:async()=>{const e=(typeof(fe==null?void 0:fe.getRole)=="function"?fe.getRole():"member").toLowerCase(),a=(typeof window<"u"?window.location.pathname:"").includes("/dashboard/laporan/history-transaksi-mitra"),r=document.querySelector("[data-history-shell]");if(!a||e!=="mitra"){r&&(r.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}const n=document.querySelector("[data-history-table]"),s=document.querySelector("[data-history-title]");s&&(s.textContent="History Transaksi Mitra");async function l(){n&&(n.innerHTML=pf());try{const i=await Promise.all([as({type:"kga_to_mitra",status:"all",per_page:200}),as({type:"mitra_to_kga",status:"all",per_page:200})]),d=[];i.forEach(f=>{const h=Array.isArray(f.items)?f.items:[];d.push(...h)});const c=d.sort((f,h)=>new Date(h.created_at??h.createdAt??0)-new Date(f.created_at??f.createdAt??0));if(!c.length){n.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada transaksi.</div>';return}n.innerHTML=nw(c)}catch(i){console.error("[history-transaksi] load failed",i),n&&(n.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat data.</div>'),ge({title:"Gagal",message:(i==null?void 0:i.message)??"Tidak dapat memuat data.",type:"error"})}}await l()}}}function nw(e=[]){const t=`
    <div class="hidden md:grid grid-cols-[1fr,2fr,1fr,2fr] gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span>Tanggal</span>
      <span>Transaksi</span>
      <span class="text-right">Nominal</span>
      <span>Keterangan</span>
    </div>
  `,a=e.map(r=>{const n=(r.type??"").toLowerCase(),s=n==="kga_to_mitra",l=n==="mitra_to_kga",i=sw(r.created_at??r.createdAt),d=aw.format(Number(r.total??0)),c=r.project_id??r.projectId??"",f=r.project_code??r.code??c??"",h=r.order_id??r.orderId??"",y=r.order_code??r.code??h??"",p=s?"Penjualan":l?"Pembelian":"-";let w="-",b="#";return s&&c?(w=f||c,b=`/dashboard/pesanan/${c}`):l&&h&&(w=y||h,b=`/dashboard/order/${h}`),`
        <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[1fr,2fr,1fr,2fr] md:items-center">
          <div>
            <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Tanggal</p>
            <p class="font-semibold text-slate-900">${i}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Transaksi</p>
            <p class="font-semibold text-slate-800">${p}</p>
          </div>
          <div class="text-left md:text-right">
            <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Nominal</p>
            <p class="font-semibold text-primary-700">${d}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Keterangan</p>
            <a href="${b}" data-link class="font-semibold text-primary-700 hover:underline">${w}</a>
          </div>
        </div>
      `}).join("");return t+'<div class="space-y-3">'+a+"</div>"}function pf(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}function sw(e){if(!e)return"-";try{const t=new Date(e);return Number.isNaN(t.getTime())?"-":String(t.getDate())}catch{return"-"}}function Fa(e){return"/dashboard"}const iw=new Set(["member","anggota","umum","mitra"]);function ff({path:e}){const t=typeof fe.getRole=="function"?fe.getRole():"member";return iw.has(t)?e:Fa()}function ow({path:e,params:t}){const a=typeof fe.getRole=="function"?fe.getRole():"member",r=(t==null?void 0:t.type)??"";return console.debug("[requireInvoiceGuard]",{role:a,type:r,path:e}),r==="anggota_to_kwarda"?a==="anggota"||a==="member"||a==="umum"?e:Fa():r==="kwarda_to_kga"?["admin_kwarda","admin_kga","super_admin"].includes(a)?e:Fa():r==="kga_to_mitra"||r==="mitra_to_kga"?["mitra","admin_kga","super_admin"].includes(a)?e:Fa():r==="umum_to_kga"&&["admin_kga","super_admin","umum"].includes(a)?e:Fa()}function ki({path:e}){return(typeof fe.getRole=="function"?fe.getRole():"member")!=="admin_kga"?Fa():e}function Ot({path:e}){const t=typeof fe.getRole=="function"?fe.getRole():"member";return["admin_kga","super_admin"].includes(t)?e:Fa()}function lw({path:e}){const t=typeof fe.getRole=="function"?fe.getRole():"member";return["admin_kga","admin_kwarda","super_admin"].includes(t)?e:Fa()}const dw=new Set(["super_admin","admin_kga","mitra"]);function mf({path:e}){const t=typeof fe.getRole=="function"?fe.getRole():"member";return dw.has(t)?e:Fa()}const cw=new Set(["super_admin","admin_kga","admin_kwarda","mitra"]);function hf({path:e}){const t=typeof fe.getRole=="function"?fe.getRole():"member";return cw.has(t)?e:Fa()}function Io({path:e}){return(typeof fe.getRole=="function"?fe.getRole():"member")!=="mitra"?Fa():e}function Si({path:e}){const t=typeof fe.getRole=="function"?fe.getRole():"member";return["admin_kga","super_admin","admin_kwarda"].includes(t)?e:Fa()}function uw({path:e}){return(typeof fe.getRole=="function"?fe.getRole():"member")==="admin_kwarda"?e:Fa()}const pw=[{path:"/",title:"Beranda",requiresAuth:!0,render:y0},{path:"/dashboard",title:"Dashboard Anggota",requiresAuth:!0,layout:"dashboard",render:j0},{path:"/dashboard/users/anggota",title:"Manajemen Akun Anggota",requiresAuth:!0,layout:"dashboard",guard:Ot,render:rb},{path:"/dashboard/users/umum",title:"Manajemen Akun Umum",requiresAuth:!0,layout:"dashboard",guard:Ot,render:nb},{path:"/dashboard/users/mitra",title:"Manajemen Akun Mitra",requiresAuth:!0,layout:"dashboard",guard:Ot,render:sb},{path:"/dashboard/users/kwarda",title:"Manajemen Akun Kwarda",requiresAuth:!0,layout:"dashboard",guard:Ot,render:ib},{path:"/dashboard/users/admin",title:"Admin Internal KGA",requiresAuth:!0,layout:"dashboard",guard:Ot,render:ob},{path:"/dashboard/orders/manage",title:"Manajemen Orders",requiresAuth:!0,layout:"dashboard",guard:Si,render:vd},{path:"/dashboard/orders/mitra",title:"Manajemen Orders Mitra",requiresAuth:!0,layout:"dashboard",guard:Si,render:vd},{path:"/dashboard/orders/umum",title:"Manajemen Orders Umum",requiresAuth:!0,layout:"dashboard",guard:Si,render:vd},{path:"/dashboard/orders/payment",title:"Pembayaran Orders",requiresAuth:!0,layout:"dashboard",guard:Si,render:x5},{path:"/dashboard/kga/konfirmasi-pembayaran-kwarda",title:"Konfirmasi Pembayaran Kwarda",requiresAuth:!0,layout:"dashboard",guard:({path:e})=>{const t=typeof fe.getRole=="function"?fe.getRole():"member";return["admin_kga","super_admin"].includes(t)?e:"/dashboard"},render:E5},{path:"/dashboard/kga/konfirmasi-tagihan-mitra",title:"Konfirmasi Tagihan Mitra",requiresAuth:!0,layout:"dashboard",guard:({path:e})=>{const t=typeof fe.getRole=="function"?fe.getRole():"member";return["admin_kga","super_admin"].includes(t)?e:"/dashboard"},render:I5},{path:"/dashboard/laporan/kga-penjualan-anggota",title:"Laporan Penjualan Anggota",requiresAuth:!0,layout:"dashboard",guard:Ot,render:wi},{path:"/dashboard/laporan/kga-penjualan-mitra",title:"Laporan Penjualan Mitra",requiresAuth:!0,layout:"dashboard",guard:Ot,render:wi},{path:"/dashboard/laporan/pembelian-mitra",title:"Laporan Pembelian Mitra",requiresAuth:!0,layout:"dashboard",guard:Io,render:wi},{path:"/dashboard/laporan/pembelian-kga",title:"Laporan Pembelian KGA",requiresAuth:!0,layout:"dashboard",guard:Ot,render:wi},{path:"/dashboard/laporan/penjualan-mitra",title:"Laporan Penjualan Mitra",requiresAuth:!0,layout:"dashboard",guard:Io,render:wi},{path:"/dashboard/laporan/history-transaksi-mitra",title:"History Transaksi Mitra",requiresAuth:!0,layout:"dashboard",guard:Io,render:rw},{path:"/dashboard/mitra/laporan-penjualan",title:"Laporan Penjualan Mitra",requiresAuth:!0,layout:"dashboard",render:k5},{path:"/dashboard/mitra/laporan-stok",title:"Laporan Stok Mitra",requiresAuth:!0,layout:"dashboard",render:_5},{path:"/dashboard/orders/manage/:id",title:"Detail Transaksi",requiresAuth:!0,layout:"dashboard",guard:Si,render:i5},{path:"/dashboard/pesanan",title:"Daftar Pesanan",requiresAuth:!0,layout:"dashboard",guard:hf,render:U5},{path:"/dashboard/pesanan/:id",title:"Detail Pesanan",requiresAuth:!0,layout:"dashboard",guard:hf,render:K5},{path:"/dashboard/settings/home-hero",title:"Pengaturan Hero Beranda",requiresAuth:!0,layout:"dashboard",guard:Ot,render:yb},{path:"/dashboard/settings/data-organisasi",title:"Data Organisasi",requiresAuth:!0,layout:"dashboard",guard:lw,render:vb},{path:"/dashboard/settings/kwarda",title:"Manajemen Kwarda",requiresAuth:!0,layout:"dashboard",guard:Ot,render:wb},{path:"/dashboard/user/:type/:id",title:"Detail User",requiresAuth:!0,layout:"dashboard",guard:Ot,render:Lb},{path:"/dashboard/taxonomy/:taxonomy/:id",title:"Edit Taxonomy",requiresAuth:!0,layout:"dashboard",guard:ki,render:Fg},{path:"/dashboard/taxonomy/:taxonomy",title:"Taxonomy",requiresAuth:!0,layout:"dashboard",guard:ki,render:Wl},{path:"/dashboard/taxonomy/informasi",title:"Taxonomy Informasi",requiresAuth:!0,layout:"dashboard",guard:ki,render:Wl},{path:"/dashboard/taxonomy/product",title:"Taxonomy Produk",requiresAuth:!0,layout:"dashboard",guard:ki,render:Wl},{path:"/dashboard/bidding",title:"Bidding",requiresAuth:!0,layout:"dashboard",guard:mf,render:ag},{path:"/dashboard/bidding/manage",title:"Manajemen Bidding",requiresAuth:!0,layout:"dashboard",guard:Ot,render:og},{path:"/dashboard/bidding/manage/:id",title:"Detail Bidding",requiresAuth:!0,layout:"dashboard",guard:Ot,render:dg},{path:"/dashboard/product/anggota",title:"Produk Anggota",requiresAuth:!0,layout:"dashboard",guard:Ot,render:zl},{path:"/dashboard/product/umum",title:"Produk Umum",requiresAuth:!0,layout:"dashboard",guard:Ot,render:zl},{path:"/dashboard/product/mitra",title:"Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Ot,render:zl},{path:"/dashboard/product/mitra-stock",title:"Stok Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Io,render:Ig},{path:"/dashboard/product/manajemen-stok-kga",title:"Manajemen Stok KGA",requiresAuth:!0,layout:"dashboard",guard:Ot,render:Dg},{path:"/dashboard/product/anggota/new",title:"Tambah Produk Anggota",requiresAuth:!0,layout:"dashboard",guard:Ot,render:As},{path:"/dashboard/product/umum/new",title:"Tambah Produk Umum",requiresAuth:!0,layout:"dashboard",guard:Ot,render:As},{path:"/dashboard/product/mitra/new",title:"Tambah Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Ot,render:As},{path:"/dashboard/product/anggota/edit/:id",title:"Edit Produk Anggota",requiresAuth:!0,layout:"dashboard",guard:Ot,render:As},{path:"/dashboard/product/umum/edit/:id",title:"Edit Produk Umum",requiresAuth:!0,layout:"dashboard",guard:Ot,render:As},{path:"/dashboard/product/mitra/edit/:id",title:"Edit Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Ot,render:As},{path:"/dashboard/product/kwarda",title:"Pricing Kwarda",requiresAuth:!0,layout:"dashboard",render:$g},{path:"/dashboard/product/kwarda-stock-report",title:"Laporan Stok Kwarda",requiresAuth:!0,layout:"dashboard",guard:uw,render:Ib},{path:"/dashboard/post/:post_type",title:"Daftar Postingan",requiresAuth:!0,layout:"dashboard",guard:Ot,render:kg},{path:"/dashboard/post/:post_type/new",title:"Tambah Postingan",requiresAuth:!0,layout:"dashboard",guard:Ot,render:cu},{path:"/dashboard/bidding/detail/:id",title:"Bidding Detail",requiresAuth:!0,layout:"dashboard",guard:mf,render:sg},{path:"/dashboard/post/:post_type/edit/:id",title:"Edit Postingan",requiresAuth:!0,layout:"dashboard",guard:ki,render:cu},{path:"/dashboard/orders",title:"Orders",requiresAuth:!0,layout:"dashboard",guard:!1,render:K0},{path:"/dashboard/order/:id",title:"Detail Pesanan",requiresAuth:!0,layout:"dashboard",render:Kv},{path:"/account/invoice/:id",title:"Invoice Pesanan",requiresAuth:!0,layout:"dashboard",render:Cv},{path:"/dashboard/tagihan/:id",title:"Detail Invoice",requiresAuth:!0,layout:"dashboard",render:Sd},{path:"/dashboard/invoice/:type",title:"Daftar Invoice",requiresAuth:!0,layout:"dashboard",guard:ow,render:V5},{path:"/dashboard/invoice/detail/:id",title:"Detail Invoice",requiresAuth:!0,layout:"dashboard",render:Sd},{path:"/dashboard/tagihan/:id",title:"Detail Invoice",requiresAuth:!0,layout:"dashboard",render:Sd},{path:"/products",title:"Katalog Produk",requiresAuth:!0,render:O2},{path:"/keranjang",title:"Keranjang Belanja",requiresAuth:!0,guard:ff,render:Fb},{path:"/checkout",title:"Checkout",requiresAuth:!0,guard:ff,render:Jb},{path:"/product/search",title:"Pencarian Produk",requiresAuth:!0,render:cx},{path:"/product/:slug",title:"Detail Produk",requiresAuth:!0,render:V2},{path:"/product-category/:slug",title:"Kategori Produk",requiresAuth:!0,render:rx},{path:"/categories",title:"Kategori Produk",requiresAuth:!0,render:nx},{path:"/topik",title:"Topik Artikel",requiresAuth:!0,render:bx},{path:"/topik/:slug",title:"Detail Topik",requiresAuth:!0,render:Sx},{path:"/informasi",title:"Informasi Publik",requiresAuth:!0,render:Lx},{path:"/informasi/:slug",title:"Detail Informasi",requiresAuth:!0,render:Px},{path:"/dashboard/profile",title:"Profil Akun",requiresAuth:!0,layout:"dashboard",render:Tx},{path:"/login",title:"Masuk",requiresAuth:!1,render:c2,guard:({path:e})=>e==="/login"&&fe.isAuthenticated()?"/":e},{path:"/logout",title:"Keluar",requiresAuth:!0,render:u2},{path:"/register",title:"Pilih Jenis Akun",requiresAuth:!1,render:p2},{path:"/register/kga",title:"Registrasi Admin KGA",requiresAuth:!1,render:L2},{path:"/register/kwarda",title:"Registrasi Admin Kwarda",requiresAuth:!1,render:A2},{path:"/register/mitra",title:"Registrasi Mitra Produksi",requiresAuth:!1,render:P2},{path:"/register/umum",title:"Registrasi Umum",requiresAuth:!1,render:N2},{path:"/register/anggota",title:"Registrasi Anggota",requiresAuth:!1,render:T2},{path:"/verify-email",title:"Verifikasi Email",requiresAuth:!1,layout:"full",render:E2},{path:"/waiting-approval",title:"Menunggu Verifikasi",requiresAuth:!0,layout:"full",render:j2},{path:"/forgot-password",title:"Reset Password",requiresAuth:!1,render:C2},{path:"/reset-password",title:"Reset Password",requiresAuth:!1,layout:"full",render:M2},{path:"*",title:"Halaman Tidak Ditemukan",requiresAuth:!1,render:I2}];function fw(e="/",t="/"){if(!e||!t)return!1;const a=s=>s.length>1&&s.endsWith("/")?s.slice(0,-1):s,r=a(e),n=a(t);return r==="/"?n==="/":n===r||n.startsWith(`${r}/`)}function mw({items:e=[],activePath:t="/"}={}){if(!e.length)return"";const a=r=>{const n=fw(r.path,t),s="flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[12px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",l=n?"bg-primary-50 text-primary-600 shadow-[0_10px_30px_-16px] shadow-primary-500/50":"text-slate-500 hover:bg-slate-50";return`
      <a
        href="${r.path}"
        data-link
        class="${s} ${l}"
        aria-label="${r.label}"
      >
        <span class="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200 bg-white text-lg shadow-inner shadow-slate-900/5">
          <i class="${r.icon}"></i>
        </span>
        <span class="leading-none">${r.label}</span>
      </a>
    `};return`
    <div class="pointer-events-none fixed inset-x-0 bottom-0 z-[110] mb-4 md:hidden" style="padding-bottom: max(env(safe-area-inset-bottom, 0px), 0.25rem);">
      <nav class="pointer-events-auto mx-auto flex w-[min(520px,calc(100%-1.5rem))] items-center justify-between gap-1 rounded-[22px] border border-slate-200 bg-white/90 px-2 py-2 shadow-2xl shadow-primary-900/5 backdrop-blur">
        ${e.map(a).join("")}
      </nav>
    </div>
  `}function hw(e){return e?e.split(" ").filter(Boolean).map(t=>t[0]).join("").slice(0,2).toUpperCase():"A"}function gw(e=[]){const t=[],a=[];let r=null;return e.forEach(n=>{switch(n.slot){case"cart":r=n;break;case"more":a.push(n);break;default:t.push(n)}}),{primary:t,more:a,cart:r}}function bw(e=[]){return`
    <div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <a class="flex items-center gap-3 text-primary-600 transition hover:text-primary-500" href="/login" data-link>
        <img src="/logo.png" alt="Logo" class="h-10 w-auto" />
      </a>
      <nav class="flex items-center gap-6">
        ${e.map(t=>`
              <div class="hidden items-center gap-2 md:flex" data-menu-group="${t.id}">
                <span class="text-[11px] uppercase tracking-wide text-slate-400">${t.label}</span>
                <div class="flex items-center gap-1">
                  ${t.items.map(a=>{const r="rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",n=a.accent?"bg-primary-600 text-white hover:bg-primary-500":"text-slate-600 hover:bg-primary-50 hover:text-primary-600";return`<a class="${r} ${n}" href="${a.path}" data-link>${a.label}</a>`}).join("")}
                </div>
              </div>
            `).join("")}
        <div class="flex items-center gap-2 md:hidden">
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600"
            data-mobile-menu-toggle="true"
            aria-label="Buka menu navigasi"
          >
            <i class="ri-menu-line text-lg"></i>
            Menu
          </button>
        </div>
      </nav>
    </div>
  `}function xw(e,t){if(!e)return"";const a=(e==null?void 0:e.path)??"/keranjang",r=(e==null?void 0:e.icon)??"ri-shopping-cart-line",n=(e==null?void 0:e.label)??"Keranjang",s=t>0?"":"hidden";return`
    <a
      href="${a}"
      data-link
      class="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2"
      aria-label="${n}"
      data-cart-trigger
    >
      <i class="${r} text-lg"></i>
      <span
        class="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary-600 px-1 text-[11px] font-semibold text-white ${s}"
        data-cart-count
      >
        ${t}
      </span>
    </a>
  `}function yw(){return`
    <button
      type="button"
      class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2 md:hidden"
      data-mobile-menu-toggle="true"
      aria-label="Buka menu navigasi"
    >
      <i class="ri-menu-line text-lg"></i>
      Menu
    </button>
  `}function vw(){return`
    <button
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2 md:hidden"
      data-sidebar-open
      aria-label="Buka menu dashboard"
    >
      <i class="ri-menu-line text-lg"></i>
    </button>
  `}function ww(e=[]){return e.length?e.map(t=>kw(t)).join(""):""}function kw(e){const t="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",a=e.accent?"border-primary-600 bg-primary-600 text-white hover:bg-primary-500":"border-slate-200 text-slate-600 hover:border-primary-200 hover:bg-primary-50 hover:text-primary-600";return Array.isArray(e.children)&&e.children.length?`
      <div class="relative" data-topbar-dropdown>
        <button
          type="button"
          class="${t} ${a}"
          data-topbar-dropdown-toggle
          aria-haspopup="menu"
          aria-expanded="false"
        >
          ${e.label}
          <i class="ri-arrow-down-s-line text-base"></i>
        </button>
        <div
          class="absolute left-0 top-full z-[120] mt-2 hidden min-w-[14rem] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white/95 p-2 text-sm text-slate-600 shadow-2xl backdrop-blur-sm"
          data-topbar-dropdown-panel
          role="menu"
        >
          ${e.children.map(r=>`
                <a
                  href="${r.path}"
                  data-link
                  data-topbar-dropdown-link
                  class="block rounded-xl px-3 py-2 font-medium transition hover:bg-primary-50 hover:text-primary-600"
                  role="menuitem"
                >
                  ${r.label}
                </a>
              `).join("")}
        </div>
      </div>
    `:`<a class="${t} ${a}" href="${e.path}" data-link>${e.label}</a>`}function Sw(e){const t=hw(e??"Anggota"),a=e?`Akun ${e}`:"Akun anggota";return`
    <div class="relative" data-user-menu>
      <button
        type="button"
        class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2"
        data-user-menu-toggle
        aria-haspopup="menu"
        aria-expanded="false"
        title="${a}"
      >
        <i class="ri-user-3-line text-lg"></i>
        <span class="sr-only">${a}</span>
      </button>
      <div
        class="absolute right-0 z-50 mt-3 hidden w-48 flex-col rounded-2xl border border-slate-100 bg-white p-2 text-sm text-slate-600 shadow-xl"
        data-user-menu-panel
        role="menu"
      >
        <div class="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/20 text-sm font-semibold text-primary-600">
            ${t}
          </span>
          <div class="text-xs leading-snug text-slate-500">
            <p class="text-sm font-semibold text-slate-700">${e??"Anggota Pramuka"}</p>
            <p>Akses cepat akun</p>
          </div>
        </div>
        <div class="mt-2 flex flex-col gap-1">
          <a
            href="/dashboard"
            data-link
            data-user-menu-link
            class="block rounded-xl px-3 py-2 font-medium transition hover:bg-primary-50 hover:text-primary-600"
            role="menuitem"
          >
            Dashboard
          </a>
          <button
            type="button"
            data-user-menu-link
            data-action="logout-now"
            class="block w-full rounded-xl px-3 py-2 text-left font-medium text-red-600 transition hover:bg-red-50"
            role="menuitem"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  `}function Lw({menus:e,isAuthenticated:t,cartCount:a=0,userName:r,layout:n="default"}){if(!t)return bw(e);const s=(e==null?void 0:e[0])??{id:"member",items:[]},{primary:l,more:i,cart:d}=gw(s.items);if(n==="dashboard")return`
      <div class="mx-auto flex w-full max-w-6xl items-center justify-between px-2 py-2 sm:px-4">
        <a class="flex items-center gap-3 text-white transition hover:text-primary-200" href="/" data-link>
          <img src="/logo-white.png" alt="Logo" class="h-8 w-auto" />
        </a>
        ${vw()}
      </div>
    `;const f=[...l,...i],h=yw();return`
    <div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <a class="flex items-center gap-3 text-primary-600 transition hover:text-primary-500" href="/" data-link>
        <img src="/logo.png" alt="Logo" class="h-10 w-auto" />
      </a>
      <nav class="relative ml-auto flex items-center gap-4 text-slate-600">
        <div class="hidden max-w-full items-center gap-2 whitespace-nowrap md:flex md:overflow-visible" data-menu-group="${s.id}">
          
          <div class="flex items-center gap-1">
            ${ww(f)}
          </div>
        </div>
        <div class="flex items-center gap-2">
          ${xw(d,a)}
          ${Sw(r)}
          ${h}
        </div>
      </nav>
    </div>
  `}function _w(e){return e?e.split(" ").filter(Boolean).map(t=>t[0]).join("").slice(0,2).toUpperCase():"A"}function Aw({items:e=[],activePath:t="/",user:a={},quickLinks:r=[]}){const n=h=>!!(h&&(t===h||h!=="/"&&t.startsWith(h))),s=(h,y)=>h?`<span class="text-xs text-slate-400 ${y?"text-slate-300":""}">${h}</span>`:"",l=(h,y,p="")=>{const w="group flex flex-col gap-1 rounded-2xl border border-transparent px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-primary-300/60",b=y?"bg-primary-500/20 border-primary-400/40 text-white shadow-inner shadow-primary-900/20":"bg-transparent text-slate-200 hover:bg-primary-500/10 hover:text-white",_=y?"text-primary-200":"text-primary-300/80 group-hover:text-primary-200",S=h.icon?`<i class="${h.icon} text-lg ${_}"></i>`:"",A=h.icon?"flex items-center gap-3 text-sm font-semibold":"flex items-center text-sm font-semibold";return`
      <a href="${h.path}" data-link class="${w} ${b} ${p}" data-sidebar-link>
        <span class="${A}">
          ${S}
          <span>${h.label}</span>
        </span>
        ${s(h.description,y)}
      </a>
    `},i=(h,y)=>l(h,y,"pl-4 text-sm rounded-2xl bg-slate-900/60 border border-white/10"),d=(h,y,p,w)=>{const b=`sidebar-accordion-panel-${y}`,_=h.child.map(W=>{const F=n(W.path);return W.path?i(W,F):""}).join("");if(!_)return"";const S="group flex w-full text-left flex-col gap-1 rounded-2xl border border-transparent px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-primary-300/60",A=p||w?"bg-primary-500/20 border-primary-400/40 text-white shadow-inner shadow-primary-900/20":"bg-transparent text-slate-200 hover:bg-primary-500/10 hover:text-white",L=p||w?"text-primary-200":"text-primary-300/80 group-hover:text-primary-200",k=p||w,I=h.icon?`<i class="${h.icon} text-lg ${L}"></i>`:"",j=h.icon?"flex items-center gap-3 text-sm font-semibold":"flex items-center text-sm font-semibold";return`
      <div class="space-y-2" data-sidebar-accordion>
        <button
          type="button"
          class="${S} ${A}"
          data-sidebar-accordion-toggle
          aria-expanded="${k}"
          aria-controls="${b}"
        >
          <span class="flex flex-col gap-1">
            <span class="${j}">
              ${I}
              <span>${h.label}</span>
            </span>
            ${s(h.description,k)}
          </span>
        </button>
        <div
          id="${b}"
          class="space-y-1 ${k?"":"hidden"} pl-6"
          data-sidebar-accordion-panel
        >
          ${_}
        </div>
      </div>
    `},c=(h,y)=>{const p=Array.isArray(h.child)&&h.child.length>0,w=n(h.path),b=p&&h.child.some(_=>n(_.path));return p?d(h,y,w,b):l(h,w)},f=e.length>0?e.map((h,y)=>c(h,y)).join(""):'<p class="px-4 py-3 text-xs text-slate-500">Belum ada menu untuk peran ini.</p>';return`
    <div class="flex h-full w-full flex-col bg-slate-950/90 text-slate-200">
      <div class="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-5">
        <a href="/" data-link class="inline-flex items-center gap-2">
          <img src="/logo-white.png" alt="Gerakan Pramuka" class="h-9 w-auto" />
        </a>
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30 lg:hidden"
          data-sidebar-close
          aria-label="Tutup menu dashboard"
        >
          <i class="ri-close-line text-lg"></i>
        </button>
      </div>
      <div class="flex items-center gap-3 px-5 py-5">
        <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-500/20 text-lg font-semibold text-primary-200">
          ${_w(a.name??"Anggota")}
        </div>
        <div class="leading-tight">
          <p class="text-sm font-semibold text-white">${a.name??"Anggota Pramuka"}</p>
          <p class="text-xs text-primary-200/80">${a.roleLabel??"Dashboard Anggota"}</p>
        </div>
      </div>
      <nav class="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div class="space-y-1">
          ${f}
        </div>
        ${r.length?`
                <div class="space-y-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Akses Cepat</p>
                  <div class="space-y-2">
                    ${r.map(h=>{const y=h.action==="logout-now",p=y?"button":"a",w=y?'type="button" data-action="logout-now"':`href="${h.path}" data-link`,b=y?"ri-logout-circle-line":"ri-arrow-right-up-line";return`
                          <${p} ${w} class="flex w-full items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-left text-sm font-semibold text-slate-200 transition hover:border-primary-300/40 hover:bg-primary-500/10 hover:text-white" data-sidebar-link>
                            <span class="flex items-center gap-3">
                              <i class="${h.icon??"ri-arrow-right-line"} text-lg text-primary-200"></i>
                              ${h.label}
                            </span>
                            <i class="${b} text-base text-primary-200"></i>
                          </${p}>
                        `}).join("")}
                  </div>
                </div>
              `:""}
      </nav>
      <footer class="border-t border-white/10 px-5 py-4 text-xs text-slate-500">
        <p>&copy; ${new Date().getFullYear()} Gerakan Pramuka.</p>
      </footer>
    </div>
  `}let lr,aa,cn,Xa,vr,gf=!1;function bf(e=null,t=null){e?aa=e:aa=document.querySelector('[data-slot="sidebar"]'),t?cn=t:cn=document.querySelector("[data-sidebar-backdrop]"),gf||(document.addEventListener("click",Pw),document.addEventListener("click",jw),document.addEventListener("click",Nw),document.addEventListener("click",$w),document.addEventListener("click",Tw),document.addEventListener("click",Ew),document.addEventListener("keydown",Cw),gf=!0),aa&&(aa.removeEventListener("click",xf),aa.addEventListener("click",xf))}async function Pw(e){const t=e.target.closest('button[data-loading="auto"]');t&&(t.disabled||await mt(t,()=>un(600)))}function Nw(e){if(e.target.closest("[data-mobile-menu-toggle]")){e.preventDefault(),qw();return}e.target.closest("[data-mobile-menu-close]")&&(e.preventDefault(),Hd()),lr&&e.target===lr&&Hd()}function $w(e){if(e.target.closest("[data-sidebar-open]")){e.preventDefault(),Mw();return}if(e.target.closest("[data-sidebar-close]")){e.preventDefault(),Ei();return}e.target===cn&&Ei()}function xf(e){e.target.closest("[data-sidebar-link]")&&(window.matchMedia("(min-width: 1024px)").matches||Ei())}function Tw(e){const t=e.target.closest("[data-sidebar-accordion-toggle]");if(!t)return;e.preventDefault();const a=t.closest("[data-sidebar-accordion]");if(!a)return;const r=a.querySelector("[data-sidebar-accordion-panel]");if(!r)return;const s=!(t.getAttribute("aria-expanded")==="true");t.setAttribute("aria-expanded",String(s)),r.classList.toggle("hidden",!s)}function Ew(e){const t=e.target.closest("[data-topbar-dropdown-toggle]");if(t){e.preventDefault();const r=t.closest("[data-topbar-dropdown]");if(!r)return;(Xa==null?void 0:Xa.container)===r?ss():Iw(r);return}const a=e.target.closest("[data-user-menu-toggle]");if(a){e.preventDefault();const r=a.closest("[data-user-menu]");if(!r)return;(vr==null?void 0:vr.container)===r?is():Dw(r);return}e.target.closest("[data-topbar-dropdown-link]")&&ss(),e.target.closest("[data-user-menu-link]")&&is(),Xa&&!Xa.container.contains(e.target)&&ss(),vr&&!vr.container.contains(e.target)&&is()}function jw(e){const t=e.target.closest('[data-action="logout-now"]');t&&(e.preventDefault(),ss(),is(),Ei(),t.dataset.state!=="loading"&&(t.dataset.state="loading",t.setAttribute("disabled","disabled"),zf({silentToast:!1}).finally(()=>{t.removeAttribute("disabled"),delete t.dataset.state})))}function Cw(e){if(e.key!=="Escape")return;let t=!1;return aa&&aa.dataset.sidebarState==="open"&&(Ei(),t=!0),Xa&&(ss(),t=!0),vr&&(is(),t=!0),t}function qw(){Rw();const e=typeof fe.getRole=="function"?fe.getRole():"member",t=kf({isAuthenticated:fe.isAuthenticated(),role:e}),a=lr.querySelector("[data-mobile-menu-body]"),r=(s=[])=>s.map(l=>`
          <a
            class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary-200 hover:text-primary-600"
            href="${l.path}"
            data-link
          >
            ${l.label}
          </a>
        `).join(""),n=(s=[])=>s.map(l=>Array.isArray(l.children)&&l.children.length?`
            <div class="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4">
              <p class="text-sm font-semibold text-slate-800">${l.label}</p>
              <div class="flex flex-col gap-2">
                ${r(l.children)}
              </div>
            </div>
          `:`
          <a
            class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary-200 hover:text-primary-600"
            href="${l.path}"
            data-link
          >
            ${l.label}
          </a>
        `).join("");a.innerHTML=t.map(s=>`
        <div class="flex flex-col gap-2">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">${s.label}</p>
          <div class="flex flex-col gap-2">
            ${n(s.items)}
          </div>
        </div>
      `).join('<div class="h-px bg-slate-100"></div>'),lr.classList.remove("hidden")}function Hd(){lr&&lr.classList.add("hidden")}function Mw(){aa&&(aa.dataset.sidebarState="open",aa.classList.remove("hidden"),aa.classList.add("flex"),aa.classList.remove("-translate-x-full"),aa.classList.add("translate-x-0"),cn==null||cn.classList.remove("hidden"))}function Ei(){aa&&(aa.dataset.sidebarState="closed",aa.classList.add("-translate-x-full"),aa.classList.remove("translate-x-0"),cn==null||cn.classList.add("hidden"),window.setTimeout(()=>{(aa==null?void 0:aa.dataset.sidebarState)!=="open"&&aa.classList.add("hidden")},250))}function Iw(e){if(ss(),is(),!e)return;const t=e.querySelector("[data-topbar-dropdown-panel]"),a=e.querySelector("[data-topbar-dropdown-toggle]");!t||!a||(t.classList.remove("hidden"),a.setAttribute("aria-expanded","true"),e.classList.add("dropdown-open"),a.classList.add("border-primary-200","bg-primary-50","text-primary-600","shadow-sm"),Xa={container:e,panel:t,toggle:a})}function ss(){Xa&&(Xa.panel.classList.add("hidden"),Xa.toggle.setAttribute("aria-expanded","false"),Xa.container.classList.remove("dropdown-open"),Xa.toggle.classList.remove("border-primary-200","bg-primary-50","text-primary-600","shadow-sm"),Xa=null)}function Dw(e){if(is(),ss(),!e)return;const t=e.querySelector("[data-user-menu-panel]"),a=e.querySelector("[data-user-menu-toggle]");!t||!a||(t.classList.remove("hidden"),a.setAttribute("aria-expanded","true"),vr={container:e,panel:t,toggle:a})}function is(){vr&&(vr.panel.classList.add("hidden"),vr.toggle.setAttribute("aria-expanded","false"),vr=null)}function Rw(){lr||(lr=document.createElement("div"),lr.className="fixed inset-0 z-[120] hidden overflow-y-auto bg-slate-900/40 backdrop-blur transition md:hidden",lr.innerHTML=`
    <div class="ml-auto flex h-full w-full max-w-md flex-col gap-4 overflow-y-auto rounded-l-3xl bg-white p-6 shadow-2xl">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-semibold text-slate-900">Navigasi</h2>
        <button type="button" class="rounded-full border border-slate-200 p-2 text-lg text-slate-600" data-mobile-menu-close>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <div class="flex flex-col gap-4 pb-6" data-mobile-menu-body></div>
    </div>
  `,lr.addEventListener("click",e=>{e.target.closest("a[data-link]")&&Hd()}),document.body.appendChild(lr))}function yf(){return`
    <div class="relative flex min-h-screen bg-gradient-to-br from-white to-slate-100" data-app-shell>
      <div class="flex min-h-screen flex-1 flex-col" data-slot="content">
        <header class="relative z-40 border-b border-slate-200 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/80" data-slot="topbar"></header>
        <main class="relative flex-1 overflow-y-auto">
          <div class="mx-auto w-full max-w-6xl px-4 pt-8 pb-28 sm:px-6 lg:px-8 lg:pb-16" data-slot="page"></div>
        </main>
        <div data-slot="bottom-nav"></div>
      </div>
    </div>
  `}function Fw(){return`
    <div class="relative flex min-h-screen bg-slate-100" data-app-shell>
      <div class="fixed inset-0 z-30 hidden bg-slate-900/60 backdrop-blur-sm transition-opacity lg:hidden" data-sidebar-backdrop></div>
      <aside
        class="fixed inset-y-0 left-0 z-[130] hidden w-72 -translate-x-full transform flex-col bg-slate-900 text-white shadow-2xl shadow-slate-900/10 transition-transform duration-300 ease-out lg:relative lg:flex lg:translate-x-0 lg:shadow-none lg:transition-none"
        data-slot="sidebar"
        data-sidebar-state="closed"
      ></aside>
      <div class="flex min-h-screen flex-1 flex-col lg:bg-slate-50 lg:min-h-screen" data-slot="content">
        <header class="relative z-[90] border-b border-slate-900/60 bg-slate-900 text-white shadow-sm supports-[backdrop-filter]:bg-slate-900/80 lg:hidden" data-slot="topbar"></header>
        <main class="relative flex-1 overflow-y-auto">
          <div class="mx-auto w-full max-w-5xl px-4 pt-8 pb-28 sm:px-6 lg:px-10 lg:pb-16" data-slot="page"></div>
        </main>
        <div data-slot="bottom-nav"></div>
      </div>
    </div>
  `}function Ow(){return`
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white" data-app-shell>
      <main class="flex min-h-screen items-center justify-center px-4 py-12 pb-28 md:pb-16" data-slot="page"></main>
      <div data-slot="bottom-nav"></div>
    </div>
  `}function Bw(){const e=document.getElementById("app");if(!e){console.error("Root element #app not found");return}e.innerHTML=yf(),e.querySelector("[data-app-shell]");let t=e.querySelector('[data-slot="topbar"]'),a=e.querySelector('[data-slot="page"]'),r=e.querySelector('[data-slot="sidebar"]');e.querySelector('[data-slot="content"]');let n=e.querySelector('[data-slot="bottom-nav"]'),s=e.querySelector("[data-sidebar-backdrop]"),l={count:0},i=null;const d={anggota:"Dashboard Anggota",mitra:"Dashboard Mitra",admin_kwarda:"Admin Kwarda",admin_kga:"Admin KGA",super_admin:"Super Admin"};let c="default",f={path:window.location.pathname};const h=I=>{if(!t)return;const j=t.querySelector("[data-cart-count]");if(!j)return;const W=Number(I),F=Number.isFinite(W)?W:0;j.textContent=String(F),F>0?j.classList.remove("hidden"):j.classList.add("hidden")},y=async()=>{if(!fe.isAuthenticated()){l={count:0},h(0);return}if((typeof fe.getRole=="function"?fe.getRole():"member")!=="member"){l={count:0},h(0);return}return i||(i=(async()=>{try{const j=await e0(),W=Number((j==null?void 0:j.itemCount)??0);l={count:Number.isFinite(W)?W:0},h(l.count)}catch(j){console.warn("[App] Failed syncing cart summary",j)}finally{i=null}})(),i)},p=()=>{if(!t)return;const I=fe.isAuthenticated(),j=typeof fe.getRole=="function"?fe.getRole():"member";(!I||j!=="member")&&(l={count:0});const W=c==="dashboard"?"relative z-[90] border-b border-slate-900/60 bg-slate-900 text-white shadow-sm supports-[backdrop-filter]:bg-slate-900/80 lg:hidden":"relative z-[60] border-b border-slate-200 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/80";t.className=W;const F=kf({isAuthenticated:I,role:j}),q=typeof fe.getUserName=="function"?fe.getUserName():void 0;t.innerHTML=Lw({menus:F,isAuthenticated:I,cartCount:l.count??0,userName:q,layout:c}),h(l.count??0),I&&j==="member"&&y()},w=()=>{if(!n)return;const I=(f==null?void 0:f.path)??window.location.pathname;if(c==="full"||["/login","/register","/register/kga","/register/kwarda","/register/mitra","/register/anggota","/forgot-password","/reset-password","/verify-email","/waiting-approval"].some(J=>I===J||I.startsWith(`${J}/`))){n.innerHTML="";return}const W=typeof fe.getRole=="function"?fe.getRole():"member",F=zh(W),q=I;n.innerHTML=mw({items:F,activePath:q})},b=I=>{if(!r)return;const j=typeof fe.getRole=="function"?fe.getRole():"member",W=Kh(j),F=typeof fe.getUserName=="function"?fe.getUserName():void 0;r.innerHTML=Aw({items:W,activePath:(I==null?void 0:I.path)??window.location.pathname,user:{name:F,roleLabel:d[j]??"Dashboard"},quickLinks:[{label:"Beranda",path:"/",icon:"ri-home-6-line"},{label:"Logout",path:"/logout",icon:"ri-logout-circle-line",action:"logout-now"}]})},_=()=>{r&&(r.dataset.sidebarState="closed",r.classList.add("-translate-x-full"),r.classList.remove("translate-x-0"),r.classList.add("hidden"),s==null||s.classList.add("hidden"))},S=(I,j)=>{c=I,f=j,I==="dashboard"?(e.innerHTML=Fw(),e.querySelector("[data-app-shell]"),t=e.querySelector('[data-slot="topbar"]'),a=e.querySelector('[data-slot="page"]'),r=e.querySelector('[data-slot="sidebar"]'),e.querySelector('[data-slot="content"]'),n=e.querySelector('[data-slot="bottom-nav"]'),s=e.querySelector("[data-sidebar-backdrop]"),p(),w(),b(j),_()):I==="full"?(e.innerHTML=Ow(),e.querySelector("[data-app-shell]"),a=e.querySelector('[data-slot="page"]'),t=null,r=null,n=e.querySelector('[data-slot="bottom-nav"]'),s=null,p(),w(),_()):(e.innerHTML=yf(),e.querySelector("[data-app-shell]"),t=e.querySelector('[data-slot="topbar"]'),a=e.querySelector('[data-slot="page"]'),e.querySelector('[data-slot="content"]'),n=e.querySelector('[data-slot="bottom-nav"]'),s=e.querySelector("[data-sidebar-backdrop]"),r=null,p(),w(),_()),Nd(e),bf(r,s)},A=()=>{fe.isAuthenticated()?y():(l={count:0},h(0)),c==="dashboard"&&b(f),p(),w()},L=new Fh({routes:pw,onRouteChange:async(I,j)=>{S((j==null?void 0:j.layout)??"default",j),a=e.querySelector('[data-slot="page"]'),document.title=(j==null?void 0:j.title)??"Gerakin",a.dataset.route=(j==null?void 0:j.path)??"",a.innerHTML=I.html,typeof I.afterRender=="function"&&await I.afterRender({navigate:(W,F)=>L.navigate(W,F),auth:fe,params:(j==null?void 0:j.params)??{},searchParams:(j==null?void 0:j.searchParams)??new URLSearchParams,url:j==null?void 0:j.url}),window.scrollTo(0,0)}});S("default",f);const k=fe.subscribe(A);jf(e),Nd(e),bf(),L.init(),window.addEventListener("beforeunload",()=>{k()})}document.addEventListener("DOMContentLoaded",()=>{Bw()});export{jt as _};

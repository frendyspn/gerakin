var vh=Object.defineProperty;var wh=(t,e,a)=>e in t?vh(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var Tt=(t,e,a)=>wh(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();const Id="anggota-app:auth",El="anggota-app:token",jl="anggota-app:refresh-token",Md="anggota-app:token-expiry",kh=1e12,bd=new Set,Ir={authenticated:!1,role:"anggota",profile:{name:"Anggota Pramuka",email:null,kwardaId:null,kwardaName:null}};function fo(t){const e=(t==null?void 0:t.authenticated)===!0;bd.forEach(a=>{try{a(e)}catch(r){console.error("[Auth] Listener error",r)}})}function sn(){try{const t=window.localStorage.getItem(Id);if(!t)return{...Ir};if(t==="true")return{...Ir,authenticated:!0};const e=JSON.parse(t);return{...Ir,...e,profile:{...Ir.profile,...(e==null?void 0:e.profile)??{}}}}catch(t){return console.warn("[Auth] Failed reading state from storage",t),{...Ir}}}function Cl(t){try{window.localStorage.setItem(Id,JSON.stringify(t))}catch(e){console.warn("[Auth] Failed persisting auth state",e)}}function Sh(){try{window.localStorage.removeItem(Id)}catch(t){console.warn("[Auth] Failed clearing auth state",t)}}function Lh(t,{relative:e=!1}={}){if(t==null)return null;const a=Number(t);return Number.isFinite(a)?e||a<=1e6?Date.now()+a*1e3:a>kh?a:a*1e3:null}function Ah(t,e){const a=Lh(t,e);if(!a)return null;try{return window.localStorage.setItem(Md,String(a)),a}catch(r){return console.warn("[Auth] Failed storing token expiry",r),null}}function Oc(){try{const t=window.localStorage.getItem(Md);if(!t)return null;const e=Number(t);return Number.isFinite(e)?e:null}catch(t){return console.warn("[Auth] Failed reading token expiry",t),null}}function _h(){try{window.localStorage.removeItem(Md)}catch(t){console.warn("[Auth] Failed clearing token expiry",t)}}const ue={isAuthenticated(){return sn().authenticated===!0},login(t={}){var r,n,s,o;const e=sn(),a={authenticated:!0,role:t.role??e.role??Ir.role,profile:{...e.profile,...t.profile??{},name:t.name??((r=t.profile)==null?void 0:r.name)??((n=e.profile)==null?void 0:n.name)??Ir.profile.name,email:t.email??((s=t.profile)==null?void 0:s.email)??((o=e.profile)==null?void 0:o.email)??Ir.profile.email}};return Cl(a),fo(a),a},logout(){Sh(),this.clearToken(),this.clearRefreshToken(),this.clearTokenExpiry(),fo(Ir)},getRole(){return sn().role??Ir.role},getUserName(){var e;return((e=sn().profile)==null?void 0:e.name)??null},getKwarda(){var e,a,r;const t=sn();return{id:((e=t.profile)==null?void 0:e.kwardaId)??null,name:((a=t.profile)==null?void 0:a.kwardaName)??((r=t.profile)==null?void 0:r.kwarda)??null}},getProfile(){return{...sn().profile}},setProfile(t={}){const e=sn(),a={...e,profile:{...e.profile,...t}};return Cl(a),fo(a),a.profile},isApproved(){var e;return((e=sn().profile)==null?void 0:e.approved)??!0},setApproved(t){const e=sn(),a={...e,profile:{...e.profile,approved:t}};return Cl(a),fo(a),a},setToken(t){try{window.localStorage.setItem(El,t)}catch(e){console.warn("[Auth] Failed storing token",e)}},getToken(){try{return window.localStorage.getItem(El)}catch(t){return console.warn("[Auth] Failed retrieving token",t),null}},clearToken(){try{window.localStorage.removeItem(El)}catch(t){console.warn("[Auth] Failed clearing token",t)}},setRefreshToken(t){try{window.localStorage.setItem(jl,t)}catch(e){console.warn("[Auth] Failed storing refresh token",e)}},getRefreshToken(){try{return window.localStorage.getItem(jl)}catch(t){return console.warn("[Auth] Failed retrieving refresh token",t),null}},clearRefreshToken(){try{window.localStorage.removeItem(jl)}catch(t){console.warn("[Auth] Failed clearing refresh token",t)}},clearTokenExpiry(){_h()},setTokenExpiry(t,e={}){return Ah(t,e)},getTokenExpiry(){return Oc()},isTokenExpired(){const t=Oc();return t?Date.now()>=t:!1},subscribe(t){return bd.add(t),()=>{bd.delete(t)}}},Uc="/login";class Ph{constructor({routes:e,onRouteChange:a}){this.routes=e.map(r=>({...r,matcher:$h(r.path)})),this.onRouteChange=a,this.currentPath=window.location.pathname+window.location.search,this.handleLinkClick=this.handleLinkClick.bind(this),this.handlePopState=this.handlePopState.bind(this)}init(){document.addEventListener("click",this.handleLinkClick),window.addEventListener("popstate",this.handlePopState),this.resolve(this.currentPath,{replace:!0,silent:!0})}destroy(){document.removeEventListener("click",this.handleLinkClick),window.removeEventListener("popstate",this.handlePopState)}async navigate(e,a={}){return this.resolve(e,a)}async resolve(e,{replace:a=!1,silent:r=!1}={}){const n=Nh(e),s=n.pathname,o=n.search,l=this.normalizePath(s),d=this.matchRoute(l),c=this.matchRoute("*"),f=d??c;if(!f){console.warn(`Route for path "${s}" not found and fallback missing.`);return}const g=await this.guardRoute(f.route,l);if(g&&g!==l){const p=g.includes("?")?g:`${g}${o}`;return this.resolve(p,{replace:!0})}const w=l+o;if(r||(a?window.history.replaceState({},f.route.title??"",w):w!==window.location.pathname+window.location.search&&window.history.pushState({},f.route.title??"",w)),this.currentPath=w,typeof this.onRouteChange=="function"){const p={params:f.params,searchParams:n.searchParams,path:s,fullPath:w,url:n},v=await f.route.render(p);await this.onRouteChange(v,{path:s,fullPath:w,title:f.route.title??"",requiresAuth:f.route.requiresAuth??!1,layout:f.route.layout??"default",params:f.params,searchParams:n.searchParams,url:n})}}async guardRoute(e,a){const r=e.requiresAuth??!1;if(r&&!ue.isAuthenticated())return a===Uc?a:Uc;if(r&&ue.isAuthenticated()&&a!=="/waiting-approval"&&a!=="/verify-email"&&ue.getRole()!=="member"&&!ue.isApproved())return"/waiting-approval";if(typeof e.guard=="function"){const n=await e.guard({path:a});if(typeof n=="string"&&n!==a)return n}return a}normalizePath(e){if(!e||e==="/")return"/";const a=e.replace(/\/+$/,"");return a===""?"/":a}matchRoute(e){for(const a of this.routes){if(a.path==="*")return{route:a,params:{}};const r=a.matcher(e);if(r.matched)return{route:a,params:r.params}}return null}handlePopState(){const e=window.location.pathname+window.location.search;this.resolve(e,{replace:!0,silent:!0})}handleLinkClick(e){const a=e.target.closest("a[data-link]");if(!a)return;const r=a.getAttribute("href");!r||r.startsWith("http")||(e.preventDefault(),this.navigate(r))}}function Nh(t){return t instanceof URL?t:typeof t=="string"?t.startsWith("http")?new URL(t):new URL(t,window.location.origin):new URL(window.location.pathname+window.location.search,window.location.origin)}function $h(t){if(t==="*")return()=>({matched:!0,params:{}});const e=[],a=t.replace(/\/+/g,"/").replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&").replace(/:(\w+)/g,(n,s)=>(e.push(s),"([^/]+)")),r=new RegExp(`^${a}$`);return n=>{const s=r.exec(n);return s?{matched:!0,params:e.reduce((l,d,c)=>(l[d]=decodeURIComponent(s[c+1]),l),{})}:{matched:!1,params:{}}}}const Hc=[{id:"main",label:"",requiresAuth:!1,items:[{label:"Home",path:"/",slot:"primary"},{label:"Produk",slot:"primary",children:[{label:"Katalog Produk",path:"/products"},{label:"Kategori Produk",path:"/categories"}]},{label:"Informasi",slot:"primary",children:[{label:"Informasi Publik",path:"/informasi"},{label:"Topik",path:"/topik"}]}]}],cf=[{label:"Dashboard",description:"",path:"/dashboard",icon:"ri-home-5-line",role:["anggota","mitra","super_admin","admin_kga","admin_kwarda"]},{label:"Manajemen User",description:"",path:"#",icon:"ri-team-line",role:["super_admin","admin_kga","admin_kwarda"],child:[{label:"Anggota",description:"",path:"/dashboard/users/anggota",role:["super_admin","admin_kga","admin_kwarda"]},{label:"Mitra",description:"",path:"/dashboard/users/mitra",role:["super_admin","admin_kga"]},{label:"Admin Kwarda",description:"",path:"/dashboard/users/kwarda",role:["super_admin","admin_kga"]},{label:"Admin KGA",description:"",path:"/dashboard/users/admin",role:["super_admin"]}]},{label:"Manajemen Transaksi",description:"",path:"#",icon:"ri-exchange-dollar-line",role:["admin_kga","super_admin","admin_kwarda"],child:[{label:"Pesanan Anggota",description:"",path:"/dashboard/orders/manage",role:["admin_kga","admin_kwarda","super_admin"]},{label:"Pesanan Mitra",description:"",path:"/dashboard/orders/mitra",role:["admin_kga","super_admin"]},{label:"Invoice Dari Mitra",description:"",path:"/dashboard/invoice/mitra_to_kga",role:["admin_kga","super_admin"]},{label:"Pembayaran ke KGA",description:"",path:"/dashboard/invoice/kwarda_to_kga",role:["admin_kwarda"]},{label:"Pembayaran Anggota",description:"",path:"/dashboard/orders/payment",role:["admin_kwarda"]},{label:"Bidding",description:"",path:"/dashboard/bidding/manage",role:["admin_kga","super_admin"]},{label:"Penerimaan Barang",description:"",path:"/dashboard/pesanan",role:["admin_kga","super_admin","admin_kwarda"]},{label:"Pembayaran Kwarda",description:"",path:"/dashboard/kga/konfirmasi-pembayaran-kwarda",role:["admin_kga","super_admin"]},{label:"Konfirmasi Tagihan Mitra",description:"",path:"/dashboard/kga/konfirmasi-tagihan-mitra",role:["admin_kga","super_admin"]}]},{label:"Laporan",description:"",path:"#",icon:"ri-store-2-line",role:["admin_kwarda","admin_kga","super_admin"],child:[{label:"Laporan Penjualan Anggota",description:"",path:"/dashboard/laporan/kga-penjualan-anggota",role:["admin_kga","super_admin"]},{label:"Laporan Penjualan Mitra",description:"",path:"/dashboard/laporan/kga-penjualan-mitra",role:["admin_kga","super_admin"]},{label:"Laporan Pembelian KGA",description:"",path:"/dashboard/laporan/pembelian-kga",role:["admin_kga","super_admin"]}]},{label:"Manajemen Produk",description:"",path:"#",icon:"ri-store-2-line",role:["admin_kwarda","admin_kga","super_admin"],child:[{label:"Produk Anggota",description:"",path:"/dashboard/product/anggota",role:["admin_kga","super_admin"]},{label:"Produk Mitra",description:"",path:"/dashboard/product/mitra",role:["admin_kga","super_admin"]},{label:"Produk Kwarda",description:"",path:"/dashboard/product/kwarda",role:["admin_kwarda"]},{label:"Laporan Stok Kwarda",description:"",path:"/dashboard/product/kwarda-stock-report",role:["admin_kwarda"]},{label:"Kategori Produk",description:"",path:"/dashboard/taxonomy/product",role:["admin_kga","super_admin"]},{label:"Kategori Produk Mitra",description:"",path:"/dashboard/taxonomy/product_mitra",role:["admin_kga","super_admin"]}]},{label:"Manajemen Stok",description:"",icon:"ri-store-2-line",path:"/dashboard/product/manajemen-stok-kga",role:["admin_kga","super_admin"]},{label:"Informasi",description:"",path:"#",icon:"ri-information-line",role:["admin_kga","super_admin"],child:[{label:"Informasi Publik",description:"",path:"/dashboard/post/informasi",role:["admin_kga","super_admin"]},{label:"Topik Informasi",description:"",path:"/dashboard/taxonomy/informasi",role:["admin_kga","super_admin"]}]},{label:"Laporan",description:"",path:"#",icon:"ri-bar-chart-line",role:["mitra"],child:[{label:"Laporan Pembelian Mitra",description:"",path:"/dashboard/laporan/pembelian-mitra",role:["mitra"]},{label:"Laporan Penjualan Mitra",description:"",path:"/dashboard/laporan/penjualan-mitra",role:["mitra"]},{label:"Laporan Stok",description:"",path:"/dashboard/mitra/laporan-stok",role:["mitra"]}]},{label:"Daftar Pesanan",description:"",path:"#",icon:"ri-file-list-line",role:["mitra"],child:[{label:"Bidding",description:"",path:"/dashboard/bidding",role:["mitra"]},{label:"Pesanan",description:"",path:"/dashboard/pesanan",role:["mitra"]}]},{label:"Pesanan Anda",description:"",path:"/dashboard/orders",icon:"ri-shopping-cart-line",role:["anggota","mitra"]},{label:"Manajemen Stok",description:"",path:"/dashboard/product/mitra-stock",icon:"ri-stack-line",role:["mitra"]},{label:"Pengaturan",description:"",path:"#",icon:"ri-settings-3-line",role:["admin_kga","admin_kwarda","super_admin"],child:[{label:"Data Organisasi",description:"",path:"/dashboard/settings/data-organisasi",role:["admin_kga","admin_kwarda","super_admin"]},{label:"Manajemen Kwarda",description:"",path:"/dashboard/settings/kwarda",role:["admin_kga","super_admin"]},{label:"Pengaturan Homepage",description:"",path:"/dashboard/settings/home-hero",role:["admin_kga","super_admin"]}]},{label:"Profile",description:"",path:"/dashboard/profile",icon:"ri-user-3-line",role:["anggota","mitra","super_admin","admin_kga","admin_kwarda"]}],Th=[{label:"Beranda",path:"/",icon:"ri-compass-3-line"},{label:"Informasi",path:"/informasi",icon:"ri-newspaper-line"},{label:"Produk",path:"/products",icon:"ri-store-2-line"},{label:"Orders",path:"/dashboard/orders",icon:"ri-archive-drawer-line"},{label:"Profil",path:"/dashboard/profile",icon:"ri-user-5-line"}];function uf(t={}){const e={...t};return Array.isArray(t.children)&&(e.children=t.children.map(a=>uf(a))),e}function Eh(t=[]){return t.map(e=>uf(e))}function pf({isAuthenticated:t,role:e="member"}={}){var s;const a=Eh(((s=Hc[0])==null?void 0:s.items)??[]),r=(e??"member").toLowerCase();return(r==="anggota"||r==="mitra")&&a.push({label:"Keranjang",path:"/keranjang",slot:"cart",icon:"ri-shopping-cart-line"}),[{...Hc[0],items:a}]}function Kc(t={},e){return Array.isArray(t.role)?t.role.includes(e):!0}function jh(t="member"){const e=t??"member";return cf.reduce((a,r)=>{if(!Kc(r,e))return a;const n={...r};if(Array.isArray(r.child)){const s=r.child.filter(o=>Kc(o,e)).map(o=>({...o}));if(!s.length&&(!n.path||n.path==="#"))return a;s.length?n.child=s:delete n.child}return a.push(n),a},[])}function ff(t,e){if(!t||!Array.isArray(e))return null;for(const a of e){if(a.path===t&&a.label)return a.label;if(Array.isArray(a.child)){const r=ff(t,a.child);if(r)return r}}return null}function Ch(t){return ff(t,cf)}function qh(t="member"){const e=new Set(["super_admin","admin_kga","admin_kwarda"]);return Th.map(a=>a.label==="Orders"&&e.has(t)?{...a,path:"/dashboard/orders/manage"}:{...a})}const Ih=[{slug:"perlengkapan-utama",name:"Perlengkapan Utama",description:"Seragam resmi, atribut, dan identitas anggota untuk kegiatan upacara.",image:"https://1toko.my.id/media/1.png"},{slug:"peralatan-kegiatan",name:"Peralatan Kegiatan",description:"Perlengkapan penunjang aktivitas lapangan, kemah, dan pelatihan.",image:"https://1toko.my.id/media/2.png"},{slug:"merchandise-resmi",name:"Merchandise Resmi",description:"Produk eksklusif untuk mendukung kampanye dan souvenir wilayah.",image:"https://1toko.my.id/media/3.png"}],mf=[{slug:"kelengkapan",name:"Kelengkapan Anggota",description:"Tips pemilihan atribut, perawatan seragam, dan tata cara pemakaian.",image:"https://1toko.my.id/media/11.png"},{slug:"lapangan",name:"Aktivitas Lapangan",description:"Pembahasan logistik dan perlengkapan untuk kegiatan luar ruang.",image:"https://1toko.my.id/media/12.png"},{slug:"digital",name:"Transformasi Digital",description:"Inisiatif digitalisasi dan kolaborasi marketplace antar wilayah.",image:"https://1toko.my.id/media/13.png"}],Dd=[{id:"art001",slug:"peresmian-marketplace-anggota",title:"Peresmian Marketplace Anggota Nasional",excerpt:"Platform digital kolaborasi antar Kwarda resmi diluncurkan untuk mendukung distribusi produk.",body:["Marketplace anggota menjadi kanal tunggal untuk pengadaan seragam, perlengkapan kegiatan, dan merchandise resmi antar wilayah.","Setiap Kwarda mendapatkan dashboard untuk memantau permintaan dan status pengiriman secara real-time.","Tahap berikutnya akan menambahkan fitur integrasi pembayaran dan tracking logistik nasional."],publishedAt:"2025-11-01",topicSlug:"digital",categorySlug:"merchandise-resmi",author:"Tim Pusat Pramuka",image:"https://1toko.my.id/media/4.png",readTime:"4 menit"},{id:"art002",slug:"program-kemitraan-produksi-daerah",title:"Program Kemitraan Produksi Daerah",excerpt:"Kwarda kini dapat mendaftarkan mitra produksi lokal untuk mempercepat distribusi merchandise.",body:["Program kemitraan membuka peluang bagi pelaku usaha lokal untuk menjadi pemasok resmi dengan standar mutu terukur.","Tim verifikasi akan melakukan audit ringan dan pendampingan branding sebelum mitra diaktifkan.","Setiap pesanan akan tetap tervalidasi melalui marketplace agar kualitas antar wilayah seragam."],publishedAt:"2025-10-25",topicSlug:"lapangan",categorySlug:"merchandise-resmi",author:"Divisi Kemitraan",image:"https://sdkasihan.sch.id/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-30-at-11.37.53-1.jpeg",readTime:"5 menit"},{id:"art003",slug:"panduan-verifikasi-keanggotaan-digital",title:"Panduan Verifikasi Keanggotaan Digital",excerpt:"Lengkapi data anggota dan dokumen pendukung untuk percepatan verifikasi daring.",body:["Proses verifikasi kini dilakukan secara digital menggunakan tanda tangan elektronik dan unggah dokumen resmi.","Anggota dapat memantau status permohonan secara langsung melalui halaman menunggu persetujuan.","Kwarda diimbau menyiapkan tim validasi untuk memastikan SLA verifikasi maksimal 3 hari kerja."],publishedAt:"2025-10-18",topicSlug:"kelengkapan",categorySlug:"perlengkapan-utama",author:"Sekretariat Nasional",image:"https://1toko.my.id/media/5.png",readTime:"3 menit"},{id:"art004",slug:"kurikulum-kegiatan-lapangan-2025",title:"Kurikulum Kegiatan Lapangan 2025",excerpt:"Modul latihan terbaru menekankan aspek keselamatan, literasi digital, dan kolaborasi wilayah.",body:["Fokus utama kurikulum adalah membangun kesiapan anggota menghadapi kegiatan berisiko dengan SOP yang jelas.","Setiap modul dilengkapi daftar perlengkapan minimal dan panduan mitigasi cuaca ekstrem.","Materi digital dapat diunduh dan dimodifikasi sesuai kebutuhan Kwarda masing-masing."],publishedAt:"2025-09-30",topicSlug:"lapangan",categorySlug:"peralatan-kegiatan",author:"Pusat Pendidikan dan Latihan",image:"https://1toko.my.id/media/6.png",readTime:"6 menit"}];Dd.slice(0,3).map(t=>({id:t.id,title:t.title,excerpt:t.excerpt,date:t.publishedAt,link:`/informasi/${t.slug}`,image:t.image}));const Mh=[{id:"kwarda-aceh",nama:"Aceh"},{id:"kwarda-sumut",nama:"Sumatera Utara"},{id:"kwarda-sumbar",nama:"Sumatera Barat"},{id:"kwarda-riau",nama:"Riau"},{id:"kwarda-kepri",nama:"Kepulauan Riau"},{id:"kwarda-sumsel",nama:"Sumatera Selatan"},{id:"kwarda-babel",nama:"Bangka Belitung"},{id:"kwarda-jabar",nama:"Jawa Barat"},{id:"kwarda-jateng",nama:"Jawa Tengah"},{id:"kwarda-diy",nama:"DI Yogyakarta"},{id:"kwarda-jatim",nama:"Jawa Timur"},{id:"kwarda-banten",nama:"Banten"},{id:"kwarda-dki",nama:"DKI Jakarta"},{id:"kwarda-bali",nama:"Bali"},{id:"kwarda-ntb",nama:"Nusa Tenggara Barat"},{id:"kwarda-ntt",nama:"Nusa Tenggara Timur"},{id:"kwarda-kalbar",nama:"Kalimantan Barat"},{id:"kwarda-kaltim",nama:"Kalimantan Timur"},{id:"kwarda-kalsel",nama:"Kalimantan Selatan"},{id:"kwarda-kalteng",nama:"Kalimantan Tengah"},{id:"kwarda-sulsel",nama:"Sulawesi Selatan"},{id:"kwarda-sulteng",nama:"Sulawesi Tengah"},{id:"kwarda-sulut",nama:"Sulawesi Utara"},{id:"kwarda-sultra",nama:"Sulawesi Tenggara"},{id:"kwarda-pabar",nama:"Papua Barat"},{id:"kwarda-papua",nama:"Papua"}],ql={id:"kwarda-jabar",nama:"Jawa Barat",officeName:"Kwartir Daerah Jawa Barat",address:"Gedung Kwarda Jawa Barat Lt.2, Jl. Ciawi No.3, Kota Bandung, Jawa Barat 40181",phone:"022-1234-5678",email:"pelayanan@kwardajabar.id",contactPerson:"Sekretariat Pelayanan Anggota",serviceHours:"Senin - Jumat, 09.00 - 17.00 WIB",mapLink:"https://maps.google.com/?q=Gedung+Kwarda+Jawa+Barat"},Gc={updatedAt:"2025-11-06T07:30:00+07:00",shippingEstimate:25e3,discount:2e4,items:[{id:"cart-001",productId:"pdk001",name:"Seragam Pramuka Lengkap",variant:"Ukuran M",image:"https://1toko.my.id/media/1.png",price:279e3,quantity:1,stockStatus:"Tersedia"},{id:"cart-002",productId:"pdk003",name:"Merchandise Kwarda Edisi 2025",variant:"Ukuran L",image:"https://1toko.my.id/media/1.png",price:12e4,quantity:2,stockStatus:"Tersedia"}]};function Dh(t){const e=t.items.reduce((o,l)=>o+l.price*l.quantity,0),a=t.discount??0,r=t.shippingEstimate??0,n=e-a+r,s=t.items.reduce((o,l)=>o+l.quantity,0);return{subtotal:e,discount:a,shippingEstimate:r,total:n,itemCount:s}}function Fh(t){const e=Ih.find(a=>a.slug===t);return Ms(e??null)}function Rh(){return Ms(mf)}function Bh(t){const e=mf.find(a=>a.slug===t);return Ms(e??null)}function hf(){return Ms(Dd)}function Oh(t){const e=Dd.find(a=>a.slug===t);return Ms(e??null)}function Uh(){const t=Dh(Gc);return Ms({...Gc,...t})}function Ms(t,e=600){return new Promise(a=>{setTimeout(()=>a(Hh(t)),e)})}function Hh(t){return typeof structuredClone=="function"?structuredClone(t):t===null?null:JSON.parse(JSON.stringify(t))}function Kh(){return typeof ue.getRole=="function"?ue.getRole():"anggota"}function Gh(){return typeof ue.getKwarda=="function"?ue.getKwarda():null}function zc(t){if(!t)return null;const e=(t.name??t.kwardaName??t.kwarda??"").toString().trim();return e?e.toLowerCase():null}function mo(t){const e=Number(t);return Number.isFinite(e)?e:null}function Fd(t,e={}){const a=e.role??Kh(),r=e.kwarda??Gh(),s=Number((t==null?void 0:t.harga_kga)??(t==null?void 0:t.price)??(t==null?void 0:t.basePrice)??0),o=mo((t==null?void 0:t.harga_mitra)??(t==null?void 0:t.mitraPrice)??null);if(["mitra","admin_kga","super_admin"].includes(a))return o!==null?o:s;if(["anggota","admin_kwarda"].includes(a)){const l=Array.isArray(t==null?void 0:t.kwardaPrices)?t.kwardaPrices:[],d=zc(r);if(d){const c=l.find(f=>zc(f)===d&&mo(f==null?void 0:f.price)!==null);if(c)return mo(c.price)??s}for(const c of l){const f=mo(c==null?void 0:c.price);if(f!==null)return f}}return s}const zh=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});new Map(Mh.map(t=>[t.id,t.nama]));function Wh(t){const e=Number(t);return Number.isFinite(e)?e:0}function Rd(t){return zh.format(Wh(t))}const Vh="http://pramuka.test",Jh="/api/v1",Fr=`${Vh}${Jh}`,Yh={Accept:"application/json"};function Xh(t={}){const e=new Headers(t.headers??{});Object.entries(Yh).forEach(([r,n])=>{e.has(r)||e.set(r,n)}),t.body&&!(t.body instanceof FormData)&&e.set("Content-Type","application/json");const a=ue.getToken();return a&&e.set("Authorization",`Bearer ${a}`),e}async function Zh(t){try{return await t.json()}catch{return{}}}function Qh(t){const e=t||"Akses tidak sah. Silakan login kembali.",a=new Error(e);return a.isAuthError=!0,a}function Bd(t){throw console.warn("[rest/request] Invalid auth token, logging out",{message:t}),ue.logout(),window.location.hash="/login",Qh(t)}function gf(){ue.isTokenExpired()&&Bd("Token telah kedaluwarsa.")}async function Te(t,e={}){gf();const a=t.startsWith("http")?t:`${Fr}${t}`,r=await fetch(a,{...e,headers:Xh(e)}),n=await Zh(r);return r.status===401&&Bd(n==null?void 0:n.message),{response:r,payload:n}}const e0={hero:{pre_title:"Selamat datang",title:"Platform Kolaborasi Anggota Pramuka",description:"Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan."},catalog:[],infos:[]};async function t0(){try{const{response:t,payload:e}=await Te("/homepage",{method:"GET"});if(console.log("[rest/homepage] response",{status:t.status,payload:e}),!t.ok)throw new Error((e==null?void 0:e.message)??"Gagal memuat data beranda.");return e.data??e0}catch(t){throw console.error("[rest/homepage] fetch error",t),new Error(t.message||"Gagal memuat data beranda.")}}function a0(t={}){return{html:`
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
            ${r0(3)}
          </div>
        </section>

        <section class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold text-slate-900">Informasi Terbaru</h2>
            
          </div>
          <div class="grid gap-4 md:grid-cols-2" data-infos>
            ${n0(3)}
          </div>
        </section>
      </section>
    `,afterRender:async()=>{const e={preTitle:document.querySelector("[data-hero-pretitle]"),title:document.querySelector("[data-hero-title]"),description:document.querySelector("[data-hero-description]")},a=document.querySelector("[data-products]"),r=document.querySelector("[data-infos]"),n=(o=[])=>{if(a){if(!o.length){a.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">
              Katalog belum tersedia.
            </div>
          `;return}console.log(o),a.innerHTML=o.map(l=>o0(l)).join("")}},s=(o=[])=>{if(r){if(!o.length){r.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">
              Belum ada informasi terbaru.
            </div>
          `;return}r.innerHTML=o.map(l=>l0(l)).join("")}};try{const{hero:o,catalog:l,infos:d}=await t0();console.log("[pages/home] homepage payload",{catalog:l,infos:d}),console.log("[pages/home] catalog categories",l.map(c=>({id:c.id,slug:c.slug,categories:c.categories}))),e.preTitle&&(e.preTitle.textContent=(o==null?void 0:o.pre_title)??e.preTitle.textContent),e.title&&(e.title.textContent=(o==null?void 0:o.title)??e.title.textContent),e.description&&(e.description.textContent=(o==null?void 0:o.description)??e.description.textContent),n(l),s(d)}catch(o){console.error("[pages/home] Failed loading homepage data",o);const l='<div class="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-sm text-slate-500">Gagal memuat data beranda.</div>';a&&(a.innerHTML=l),r&&(r.innerHTML=l)}}}}function r0(t){return Array.from({length:t}).map(()=>`
        <div class="skeleton h-80"></div>
      `).join("")}function n0(t){return Array.from({length:t}).map(()=>`
        <div class="skeleton h-64"></div>
      `).join("")}const s0=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"});function i0(t){try{return s0.format(new Date(t))}catch{return""}}function o0(t){const e=(t.categories??[]).slice(0,3),a=t.thumbnail||t.image||"/dummy/products/seragam.svg",r=Fd(t);return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <a href="${t.slug?`/product/${t.slug}`:"#"}" data-link class="relative block h-48 w-full overflow-hidden bg-slate-100">
        <img src="${a}" alt="${t.name}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
      </a>
      <div class="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Produk</p>
          <h3 class="text-xl font-semibold text-slate-900">${t.name}</h3>
        </div>
        <div class="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-500">
          ${e.length?e.map(n=>`<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">${n}</span>`).join(""):'<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">- Belum ada kategori</span>'}
        </div>
        <p class="text-2xl font-bold text-primary-600">${Rd(r)}</p>
        <a href="${t.slug?`/product/${t.slug}`:"#"}" data-link class="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Lihat detail
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function l0(t){const e=(t.categories??[]).slice(0,2);return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div class="relative h-48 w-full overflow-hidden bg-slate-100">
        <img src="${t.image||"/dummy/articles/marketplace.svg"}" alt="${t.title}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <div class="flex flex-1 flex-col gap-3 p-5">
        <div class="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          ${t.date?`<span class="text-slate-400">${i0(t.date)}</span>`:""}
          ${e.length?e.map(a=>`<span class="rounded-full bg-primary-50 px-3 py-1 text-primary-600">${a}</span>`).join(""):'<span class="rounded-full bg-slate-100 px-3 py-1 text-slate-500">- Belum ada kategori</span>'}
        </div>
        <h3 class="text-lg font-semibold text-slate-900">${t.title}</h3>
        <div class="mt-auto flex items-center gap-1 text-sm font-semibold text-primary-600">
          <a href="${t.link}" data-link class="inline-flex items-center gap-1">Lihat detail <i class="ri-arrow-right-up-line"></i></a>
        </div>
      </div>
    </article>
  `}let Vt,Fo=null;function xd(t){Vt&&t.contains(Vt)||(Vt?t.appendChild(Vt):(Vt=document.createElement("div"),Vt.id="modal-root",Vt.className="fixed inset-0 z-[210] hidden flex items-center justify-center bg-slate-900/40 px-4 py-6 backdrop-blur",Vt.innerHTML=`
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
    `,t.appendChild(Vt),Vt.querySelector("[data-modal-dismiss]").addEventListener("click",Il),Vt.addEventListener("click",e=>{e.target===Vt&&Il()}),Vt.querySelector("[data-modal-confirm]").addEventListener("click",()=>{typeof Fo=="function"&&Fo(),Il()})))}function Ue({title:t,message:e,confirmLabel:a="Mengerti",cancelLabel:r="Batal",showIcon:n=!0,onConfirm:s}){if(!Vt){console.warn("Modal root missing. Call mountModal(root) first.");return}Vt.querySelector("[data-modal-title]").textContent=t??"",Vt.querySelector("[data-modal-message]").innerHTML=e??"Apakah Anda yakin ingin melanjutkan tindakan ini?",Vt.querySelector("[data-modal-confirm]").innerHTML=a,Vt.querySelector("[data-modal-dismiss]").innerHTML=r;const o=Vt.querySelector("[data-modal-icon]");o&&o.classList.toggle("hidden",!n),Fo=s??null,Vt.classList.remove("hidden")}function Il(){Vt&&(Vt.classList.add("hidden"),Fo=null)}function d0(t,e){if(!t.ok||(e==null?void 0:e.status)!=="success"){const a=(e==null?void 0:e.message)??"Gagal memuat data pesanan.";throw new Error(a)}return(e==null?void 0:e.data)??{}}async function Ro({page:t=1,per_page:e=10,group:a="all",search:r="",statusCodes:n=[],payment_status:s,type:o,kwarda_id:l}={}){const d=new URLSearchParams;d.set("page",String(t)),d.set("per_page",String(e)),a&&d.set("group",a),Array.isArray(n)&&n.length&&d.set("status",n.join(",")),r&&d.set("search",r),s&&d.set("payment_status",s),o&&d.set("type",o),l&&d.set("kwarda_id",l);const c=await Te(`/admin/orders?${d.toString()}`);return d0(c.response,c.payload)}function c0(t,e){if(!t.ok||(e==null?void 0:e.status)!=="success"){const a=(e==null?void 0:e.message)??"Gagal memuat invoice.";throw new Error(a)}return(e==null?void 0:e.data)??{}}async function yd({type:t,status:e="all",page:a=1,per_page:r=50,month:n,year:s,user_id:o}={}){if(!t)throw new Error("Tipe invoice wajib diisi.");const l=new URLSearchParams;l.set("type",t),l.set("status",e),l.set("page",String(a)),l.set("per_page",String(r)),n&&l.set("month",String(n)),s&&l.set("year",String(s)),o&&l.set("user_id",String(o));const d=await Te(`/admin/invoice?${l.toString()}`);return c0(d.response,d.payload)}function bf(t,e){if(!t.ok||(e==null?void 0:e.status)!=="success"){const a=(e==null?void 0:e.message)??"Gagal memuat invoice.";throw new Error(a)}return(e==null?void 0:e.data)??{}}async function as({type:t,status:e="unpaid",page:a=1,per_page:r=10,month:n,year:s}={}){const o=new URLSearchParams;t&&o.set("type",t),o.set("status",e),o.set("page",String(a)),o.set("per_page",String(r)),n&&o.set("month",String(n)),s&&o.set("year",String(s));const l=await Te(`/invoice?${o.toString()}`);return bf(l.response,l.payload)}async function u0(t){if(!t)throw new Error("ID invoice tidak valid.");const e=await Te(`/invoice/${t}`);return bf(e.response,e.payload)}const Wc=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),p0=new Intl.NumberFormat("id-ID");function f0(){return{html:`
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
            ${m0(4)}
          </div>
        </section>

        <section class="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-semibold text-slate-900">Data Terbaru</h2>
              <span class="text-xs text-slate-500">Diambil cepat (limit 5)</span>
            </div>
            <div class="space-y-3" data-primary-list>
              ${g0(3)}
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
              ${h0(2)}
            </div>
          </aside>
        </section>
      </section>
    `,afterRender:async()=>{const t=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member").toLowerCase(),e=document.querySelector("[data-dash-name]"),a=document.querySelector("[data-dash-helper]"),r=document.querySelector("[data-dash-id]"),n=document.querySelector("[data-dash-region]"),s=document.querySelector("[data-dash-role]"),o=document.querySelector("[data-stat-grid]"),l=document.querySelector("[data-primary-list]"),d=document.querySelector("[data-secondary-list]");if(s){const S=t&&typeof t=="string"?t.replace("_"," "):"pengguna";s.textContent=`Dashboard ${S}`}e&&(e.textContent=typeof(ue==null?void 0:ue.getName)=="function"?ue.getName():"Pengguna"),r&&(r.textContent=typeof(ue==null?void 0:ue.getId)=="function"?ue.getId():"-"),n&&(n.textContent=typeof(ue==null?void 0:ue.getKwardaName)=="function"?ue.getKwardaName():"-"),await({super_admin:()=>g(!0),admin_kga:()=>g(!1),admin_kwarda:w,mitra:p,anggota:v}[t]??v)();async function g(S){var k,$,M,H,D;a&&(a.textContent="Ringkasan cepat pesanan & tagihan");try{const[R,Y,T]=await Promise.all([Ro({page:1,per_page:5,group:"active"}),yd({type:"kwarda_to_kga",status:"unpaid",per_page:5}),yd({type:"kga_to_mitra",status:"unpaid",per_page:5})]);b([{label:"Pesanan aktif",value:((k=R==null?void 0:R.meta)==null?void 0:k.total)??0,icon:"ri-shopping-bag-2-line"},{label:"Tagihan kwarda→KGA",value:(($=Y==null?void 0:Y.meta)==null?void 0:$.total)??((M=Y==null?void 0:Y.items)==null?void 0:M.length)??0,icon:"ri-bill-line"},{label:"Tagihan KGA→Mitra",value:((H=T==null?void 0:T.meta)==null?void 0:H.total)??((D=T==null?void 0:T.items)==null?void 0:D.length)??0,icon:"ri-hand-coin-line"},{label:"Role",value:S?"Super Admin":"Admin KGA",icon:"ri-shield-line"}]),l&&(l.innerHTML=A((R==null?void 0:R.items)??[])),d&&(d.innerHTML=L(((Y==null?void 0:Y.items)??[]).concat((T==null?void 0:T.items)??[]),!0))}catch(R){console.error("[dashboard admin_kga] load failed",R),_()}}async function w(){var S,k;a&&(a.textContent="Pesanan Kwarda terbaru");try{const $=await Ro({page:1,per_page:5,group:"active"});b([{label:"Pesanan aktif",value:((S=$==null?void 0:$.meta)==null?void 0:S.total)??0,icon:"ri-briefcase-2-line"},{label:"Pesanan selesai",value:((k=$==null?void 0:$.meta)==null?void 0:k.total_completed)??0,icon:"ri-check-double-line"}]),l&&(l.innerHTML=A(($==null?void 0:$.items)??[])),d&&(d.innerHTML=$n("Tidak ada data tambahan."))}catch($){console.error("[dashboard kwarda] load failed",$),_()}}async function p(){var S,k,$,M;a&&(a.textContent="Proyek & tagihan mitra terbaru");try{const[H,D]=await Promise.all([as({type:"kga_to_mitra",status:"all",per_page:5}),as({type:"mitra_to_kga",status:"all",per_page:5})]);b([{label:"Invoice KGA→Mitra",value:((S=H==null?void 0:H.meta)==null?void 0:S.total)??((k=H==null?void 0:H.items)==null?void 0:k.length)??0,icon:"ri-file-list-2-line"},{label:"Invoice Mitra→KGA",value:(($=D==null?void 0:D.meta)==null?void 0:$.total)??((M=D==null?void 0:D.items)==null?void 0:M.length)??0,icon:"ri-bill-line"}]),l&&(l.innerHTML=L((H==null?void 0:H.items)??[],!1,"PSN")),d&&(d.innerHTML=L((D==null?void 0:D.items)??[],!1))}catch(H){console.error("[dashboard mitra] load failed",H),_()}}async function v(){var S,k;a&&(a.textContent="Pesanan & tagihan terbaru");try{const $=await as({type:"anggota_to_kwarda",status:"all",per_page:5});b([{label:"Tagihan aktif",value:((S=$==null?void 0:$.meta)==null?void 0:S.total)??((k=$==null?void 0:$.items)==null?void 0:k.length)??0,icon:"ri-file-text-line"}]),l&&(l.innerHTML=L(($==null?void 0:$.items)??[],!1)),d&&(d.innerHTML=$n("Tidak ada data tambahan."))}catch($){console.error("[dashboard anggota] load failed",$),_()}}function b(S){if(o){if(!S.length){o.innerHTML=$n("Belum ada data.");return}o.innerHTML=S.map(k=>`
            <article class="flex flex-col justify-between gap-3 rounded-3xl border border-white/0 bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">${k.label??"-"}</p>
                  <p class="mt-1 text-2xl font-semibold text-slate-900">${typeof k.value=="number"?p0.format(k.value??0):k.value??"-"}</p>
                </div>
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <i class="${k.icon??"ri-pie-chart-line"} text-xl"></i>
                </span>
              </div>
            </article>
          `).join("")}}function A(S=[]){return S.length?S.slice(0,5).map(k=>{const $=`/dashboard/orders/manage/${k.id??k.orderId??""}`;return`
              <article class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm font-semibold text-slate-900">${k.code??k.number??k.id??"-"}</p>
                    <p class="text-xs text-slate-500">${b0(k.createdAt??k.created_at)}</p>
                  </div>
                  <span class="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-semibold text-primary-700">${k.statusLabel??k.status??"-"}</span>
                </div>
                <div class="mt-2 flex items-center justify-between text-sm text-slate-600">
                  <span>Total ${Wc.format(k.total??0)}</span>
                  <a href="${$}" data-link class="text-primary-600 text-xs font-semibold hover:underline">Detail</a>
                </div>
              </article>
            `}).join(""):$n("Tidak ada pesanan terbaru.")}function L(S=[],k=!1,$=""){return S.length?S.slice(0,5).map(M=>{const H=$&&M.project_code?`${$}-${M.project_code}`:M.code??M.number??M.id??"-",D=Wc.format(M.total??0),R=(M.status??"").toLowerCase()==="paid"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700",Y=k?`/dashboard/tagihan/${M.id??M.code??""}`:`/dashboard/invoice/detail/${M.id??M.code??""}`;return`
              <article class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div class="flex items-center justify-between">
                  <p class="text-sm font-semibold text-slate-900">${H}</p>
                  <span class="rounded-full px-3 py-1 text-[11px] font-semibold ${R}">${M.status??"-"}</span>
                </div>
                <div class="mt-2 flex items-center justify-between text-sm text-slate-600">
                  <span>${D}</span>
                  <a href="${Y}" data-link class="text-primary-600 text-xs font-semibold hover:underline">Detail</a>
                </div>
              </article>
            `}).join(""):$n("Tidak ada tagihan.")}function _(){o&&(o.innerHTML=$n("Gagal memuat ringkasan.")),l&&(l.innerHTML=$n("Tidak dapat memuat data.")),d&&(d.innerHTML=$n("Tidak dapat memuat data."))}}}}function m0(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-40 rounded-3xl"></div>').join("")}function h0(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-24 rounded-3xl"></div>').join("")}function g0(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-32 rounded-3xl"></div>').join("")}function $n(t){return`
    <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-6 text-center text-sm text-slate-500">
      ${t}
    </div>
  `}function b0(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(t))}catch{return"-"}}function xf(t,e){if(!t.ok||(e==null?void 0:e.status)!=="success"){const a=(e==null?void 0:e.message)??"Gagal memuat data pesanan.";throw new Error(a)}return(e==null?void 0:e.data)??{}}async function x0({page:t=1,per_page:e=10,group:a="all"}={}){const r=new URLSearchParams;r.set("page",String(t)),r.set("per_page",String(e)),a&&r.set("group",a);const n=await Te(`/orders?${r.toString()}`);return xf(n.response,n.payload)}async function Bo(t){if(!t)throw new Error("ID pesanan tidak valid.");const e=await Te(`/orders/${t}`);return xf(e.response,e.payload)}const y0={MK:"Menunggu Konfirmasi Kwarda",MG:"Menunggu Konfirmasi KGA",PG:"Proses Pengadaan",PP:"Proses Produksi",PD:"Proses Distribusi",DA:"Dalam Antrian",DK:"Dikemas",MA:"Menunggu Diambil Anggota",PA:"Pengiriman ke Alamat Anggota",PS:"Pemesanan Selesai",CB:"Dibatalkan"},fi={ORDER_PENDING_KWARDA:"MK",ORDER_PENDING_KGA:"MG",ORDER_IN_QUEUE:"DA",ORDER_AWAITING_PICKUP:"MA",ORDER_IN_TRANSIT:"PA"},Ml={active:"bg-primary-50 text-primary-600",pending:"bg-amber-50 text-amber-600",completed:"bg-emerald-50 text-emerald-600"},Vc={pending:"bg-amber-50 text-amber-600",success:"bg-emerald-50 text-emerald-600"},v0=[{id:"all",label:"Semua"},{id:"active",label:"Aktif"},{id:"cancelled",label:"Dibatalkan"},{id:"completed",label:"Selesai"}];function w0(t){return y0[t]??t??"-"}function k0(t){return t?t==="PS"?Ml.completed:t==="CB"?"bg-red-50 text-red-600":Ml.active:Ml.pending}function S0(t){return!t||t==="BT"?Vc.pending:Vc.success}const L0=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function A0(){return{html:`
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
          ${v0.map((t,e)=>P0(t,e===0)).join("")}
        </div>

        <div class="flex flex-col gap-4" data-order-list>
          ${Jc(3)}
        </div>

        <div data-order-pagination></div>
      </section>
    `,afterRender:async({navigate:t})=>{const e=document.querySelector("[data-order-list]"),a=document.querySelector("[data-order-filter]"),r=document.querySelector("[data-order-pagination]"),n={orders:[],meta:null,activeFilter:"active",page:1,perPage:6};function s(){a==null||a.querySelectorAll("button").forEach(c=>{const f=c.dataset.filterId===n.activeFilter;c.classList.remove("bg-primary-600","text-white","ring-2","ring-primary-200","bg-slate-100","text-slate-600"),f?c.classList.add("bg-primary-600","text-white","ring-2","ring-primary-200"):c.classList.add("bg-slate-100","text-slate-600")})}async function o(){e&&(e.innerHTML=Jc(2)),r&&(r.innerHTML="");try{const c=await x0({page:n.page,per_page:n.perPage,group:n.activeFilter});n.orders=Array.isArray(c.items)?c.items:[],n.meta=c.meta??null,l(),r&&n.meta&&(r.innerHTML=d(n.meta))}catch(c){console.error("Gagal memuat daftar pesanan",c),e&&(e.innerHTML=$0("Tidak dapat memuat riwayat pesanan saat ini."))}}function l(){if(e){if(!n.orders.length){e.innerHTML=N0();return}e.innerHTML=n.orders.map(c=>_0(c)).join("")}}function d(c){if(!c)return"";const f=c.total??0,g=c.per_page??1,w=c.page??1,p=c.total_pages??Math.max(1,Math.ceil((f||0)/(g||1)));return f<=g?"":`
          <div class="flex flex-wrap items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
            <p>${f} pesanan • Halaman ${w} dari ${p}</p>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
                data-pagination-action="prev"
                ${w<=1?"disabled":""}
              >
                Sebelumnya
              </button>
              <button
                type="button"
                class="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition disabled:cursor-not-allowed disabled:opacity-50"
                data-pagination-action="next"
                ${w>=p?"disabled":""}
              >
                Berikutnya
              </button>
            </div>
          </div>
        `}a==null||a.addEventListener("click",c=>{const f=c.target.closest("[data-filter-id]");if(!f)return;const g=f.dataset.filterId;!g||n.activeFilter===g||(n.activeFilter=g,n.page=1,s(),o())}),r==null||r.addEventListener("click",c=>{const f=c.target.closest("[data-pagination-action]");if(!f||f.disabled)return;const g=f.dataset.paginationAction;if(g==="prev"&&n.page>1&&(n.page-=1,o()),g==="next"&&n.meta){const w=n.meta.total_pages??Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<w&&(n.page+=1,o())}}),e==null||e.addEventListener("click",c=>{const f=c.target.closest("[data-order-detail]");f&&(c.preventDefault(),t(`/dashboard/order/${f.dataset.orderDetail}`))}),s(),o()}}}function _0(t){const e=t.rejectionNote;return`
    <article class="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-sm font-semibold text-slate-900">${t.number??t.id}</p>
          <p class="text-xs text-slate-500">${T0(t.createdAt)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-full px-3 py-1 text-xs font-semibold ${k0(t.status)}">
            ${t.statusLabel??"-"}
          </span>
          <span class="rounded-full px-3 py-1 text-xs font-semibold ${S0(t.paymentStatus)}">
            ${t.paymentStatusLabel??"-"}
          </span>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-slate-600">${t.itemCount??0} item • ${L0.format(t.total??0)}</p>
        <div class="flex flex-wrap items-center gap-2">
          <a
            href="/account/invoice/${t.invoiceId}"
            data-link
            class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Invoice
            <i class="ri-file-text-line text-base"></i>
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            data-order-detail="${t.id}"
          >
            Detail pesanan
            <i class="ri-arrow-right-line text-base"></i>
          </button>
        </div>
      </div>
      ${e?`<div class="rounded-2xl border border-red-100 bg-red-50/70 px-4 py-3 text-xs font-semibold text-red-700">
              Catatan penolakan: ${e}
            </div>`:""}
    </article>
  `}function P0(t,e){return`
    <button
      type="button"
      data-filter-id="${t.id}"
      class="rounded-full px-4 py-2 text-sm font-semibold transition ${e?"bg-primary-600 text-white ring-2 ring-primary-200":"bg-slate-100 text-slate-600"}"
    >
      ${t.label}
    </button>
  `}function Jc(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-32 rounded-3xl"></div>').join("")}function N0(){return`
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
  `}function $0(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function T0(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}catch{return"-"}}function Ds(t,e){if(!t.ok){const a=(e==null?void 0:e.message)??"Gagal memuat data bidding.";throw new Error(a)}return e&&typeof e=="object"?e.data??e:{}}function yf(t={}){const e=new URLSearchParams;return Object.entries(t).forEach(([a,r])=>{r==null||r===""||e.set(a,String(r))}),e}async function E0(t={}){const e=yf({page:t.page??1,per_page:t.per_page??6,status:t.status,search:t.search}),a=await Te(`/bidding?${e.toString()}`);return Ds(a.response,a.payload)}async function j0(t){if(!t)throw new Error("ID bidding tidak valid.");const e=await Te(`/bidding/${t}`);return Ds(e.response,e.payload)}async function C0(t={}){const e=yf({page:t.page??1,per_page:t.per_page??8,status:t.status,search:t.search}),a=await Te(`/admin/bidding?${e.toString()}`);return Ds(a.response,a.payload)}async function q0(t){if(!t)throw new Error("ID bidding tidak valid.");const e=await Te(`/admin/bidding/${t}`);return Ds(e.response,e.payload)}async function I0(t,e={}){if(!t)throw new Error("ID bidding tidak valid.");const a=await Te(`/admin/bidding/${t}/accept`,{method:"POST",body:JSON.stringify(e)});return Ds(a.response,a.payload)}async function Yc(t,e,{method:a="POST"}={}){if(!t)throw new Error("ID bidding tidak valid.");const r=await Te(`/bidding/${t}/offer`,{method:a,body:JSON.stringify(e)});return Ds(r.response,r.payload)}let Et;const Xc={success:"bg-primary-600 text-white",error:"bg-red-600 text-white",info:"bg-slate-800 text-white",warning:"bg-amber-500 text-white"};function vf(t){const e=t||document.body;if(console.log("[Toast] mountToast called",{hasContainer:!!Et,host:e}),Et){e&&!e.contains(Et)&&(console.log("[Toast] re-attach existing container"),e.appendChild(Et));return}Et=document.createElement("div"),Et.id="toast-root",Et.className="pointer-events-none fixed top-6 right-6 z-[350] flex w-full max-w-sm flex-col gap-3",Et.style.position="fixed",Et.style.top="24px",Et.style.right="24px",Et.style.zIndex="20000",Et.style.pointerEvents="none",Et.style.display="flex",Et.style.flexDirection="column",Et.style.gap="12px",Et.style.maxWidth="360px",Et.style.width="360px",Et.style.minHeight="1px",Et.style.background="transparent",Et.style.visibility="visible",Et.style.opacity="1",e&&e.appendChild(Et),console.log("[Toast] container created and mounted")}function ge({title:t,message:e,type:a="success",duration:r=3200}){if(console.log("[Toast] showToast called",{title:t,message:e,type:a,duration:r,hasContainer:!!Et}),!Et){const d=document.body||document.getElementById("app");vf(d)}if(!Et)return;const n=Xc[a]??Xc.info,s=document.createElement("div");s.className=`pointer-events-auto overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5 ${n}`,s.style.pointerEvents="auto",s.style.opacity="1",s.style.visibility="visible",s.style.display="block",s.style.minWidth="260px",s.style.maxWidth="360px",s.style.padding="12px 14px",s.style.position="relative",s.style.zIndex="21000",s.innerHTML=`
    <div class="flex items-start gap-3 p-4">
      <i class="ri-information-line text-lg"></i>
      <div class="flex-1">
        <p class="text-sm font-semibold">${t??""}</p>
        ${e?`<p class="mt-1 text-sm font-medium">${e}</p>`:""}
      </div>
      <button type="button" aria-label="Tutup" class="text-lg transition hover:opacity-80">
        <i class="ri-close-line"></i>
      </button>
    </div>
  `;const o=s.querySelector("button"),l=()=>{s.classList.add("animate-fade-out"),setTimeout(()=>{s.remove(),console.log("[Toast] disposed")},180)};o.addEventListener("click",l,{once:!0}),Et.appendChild(s),console.log("[Toast] toast appended",{containerChildren:Et.childElementCount,containerRect:Et.getBoundingClientRect(),bodyRect:document.body.getBoundingClientRect()}),requestAnimationFrame(()=>{console.log("[Toast] raf visible check",{offsetTop:s.offsetTop,offsetLeft:s.offsetLeft,width:s.offsetWidth,height:s.offsetHeight,containerRect:Et.getBoundingClientRect(),bodyRect:document.body.getBoundingClientRect()})}),setTimeout(l,r)}const M0=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function D0(){return{html:`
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
    `,afterRender:async()=>{const t=document.querySelector("[data-bidding-list]"),e=document.querySelector("[data-bidding-pagination]"),a=document.querySelector("[data-bidding-search]"),r=document.querySelector("[data-bidding-filter]"),n={page:1,perPage:6,search:"",status:"open",meta:null,items:[]};function s(){if(t){if(!n.items.length){t.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center text-sm text-slate-600">
              Belum ada bidding yang cocok dengan filter saat ini.
            </div>
          `,e==null||e.classList.add("hidden");return}t.innerHTML=n.items.map(d=>{var c,f;return`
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
                    <span class="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-600">Nilai ${M0.format(d.value)}</span>
                    <span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">Volume ${d.volume} pcs</span>
                    <span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">Deadline ${R0(d.deadline)}</span>
                    ${d.hasBid?'<span class="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Sudah Bid</span>':""}
                  </div>
                </div>
                <div class="flex items-center gap-3 sm:flex-col sm:items-end">
                  <span class="rounded-full border ${String(d.status??"").toLowerCase()==="closed"?"border-red-200 text-red-600 bg-red-50":"border-slate-200 text-slate-600"} px-4 py-2 text-xs font-semibold">
                    ${F0(d.status??"—")}${String(d.status??"").toLowerCase()==="closed"?" • Ditutup":""}
                  </span>
                  <a href="/dashboard/bidding/detail/${d.id}" data-link class="inline-flex items-center gap-1 rounded-full border border-primary-600 px-4 py-2 text-sm font-semibold text-primary-600 transition hover:bg-primary-50">
                    Lihat Detail
                    <i class="ri-arrow-right-line text-sm"></i>
                  </a>
                </div>
              </article>
            `}).join(""),e==null||e.classList.remove("hidden")}}function o(){if(!e||!n.meta)return;const{page:d,per_page:c,total:f}=n.meta,g=Math.max(1,Math.ceil((f??0)/c));e.innerHTML=`
          <div class="flex items-center gap-2">
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="prev" ${d<=1?"disabled":""}>Sebelumnya</button>
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="next" ${d>=g?"disabled":""}>Berikutnya</button>
          </div>
          <p>${f??0} bidding • Halaman ${d} dari ${g}</p>
        `}async function l(){t&&(t.innerHTML=`
            <div class="skeleton h-48 rounded-3xl"></div>
            <div class="skeleton h-48 rounded-3xl"></div>
            <div class="skeleton h-48 rounded-3xl"></div>
          `);try{const d=await E0({page:n.page,per_page:n.perPage,status:n.status,search:n.search});n.items=d.items??[],n.meta=d.meta??null,s(),o()}catch(d){console.error("[bidding-list] gagal memuat",d),t&&(t.innerHTML=`
              <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-10 text-center text-sm text-red-600">
                Tidak dapat memuat bidding saat ini.
              </div>
            `)}}a==null||a.addEventListener("keypress",d=>{d.key==="Enter"&&(d.preventDefault(),n.page=1,n.search=a.value.trim(),l())}),r==null||r.addEventListener("change",d=>{n.status=d.target.value,n.page=1,l()}),e==null||e.addEventListener("click",d=>{const c=d.target.closest("button");if(!c||c.disabled)return;const f=c.dataset.action;if(f==="prev"&&n.page>1)n.page-=1,l();else if(f==="next"&&n.meta){const g=Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<g&&(n.page+=1,l())}}),r.value=n.status,l()}}}function F0(t){return t?t.charAt(0).toUpperCase()+t.slice(1):""}function R0(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"short",year:"numeric"}).format(new Date(t))}catch{return"-"}}function Ai(t={}){const e=new URLSearchParams;Object.entries(t).forEach(([r,n])=>{n==null||n===""||e.set(r,String(n))});const a=e.toString();return a?`?${a}`:""}async function wf(t,e={}){const{response:a,payload:r}=await Te(`/product/${t}${Ai(e)}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Gagal memuat daftar produk.");return r.data??{items:[],meta:{}}}async function kf(t,e){const{response:a,payload:r}=await Te(`/product/${t}/${e}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Produk tidak ditemukan.");return r.data??null}async function B0(t,e={}){const a=Ai(e),r=`/category/${encodeURIComponent(t)}/products${a}`,{response:n,payload:s}=await Te(r,{method:"GET"});if(!n.ok)throw new Error(s.message??"Gagal memuat produk kategori.");return s.data??{category:null,items:[],meta:{}}}async function vd(t,e,a,r="POST"){const n=e?`/product/${t}/${e}`:`/product/${t}`,{response:s,payload:o}=await Te(n,{method:r,body:JSON.stringify(a)});if(!s.ok)throw new Error(o.message??"Gagal menyimpan produk.");return o.data}async function Sf(t,e){const{response:a,payload:r}=await Te(`/product/${t}/${e}`,{method:"DELETE"});if(!a.ok)throw new Error(r.message??"Gagal menghapus produk.");return r.data}async function O0(t,e=[]){const a=[];for(const r of e)a.push(await Sf(t,r));return a}async function Lf(t={}){const{response:e,payload:a}=await Te(`/product/kwarda${Ai(t)}`,{method:"GET"});if(!e.ok)throw new Error(a.message??"Gagal memuat daftar harga Kwarda.");return a.data??{items:[],meta:{}}}async function U0(t,e){const{response:a,payload:r}=await Te(`/product/kwarda/${t}`,{method:"PUT",body:JSON.stringify(e)});if(!a.ok)throw new Error(r.message??"Gagal memperbarui harga.");return r.data}async function H0(t){const{response:e,payload:a}=await Te("/product/kwarda",{method:"POST",body:JSON.stringify(t)});if(!e.ok)throw new Error(a.message??"Gagal menyimpan harga.");return a.data}async function K0(t){return t.id?U0(t.id,t):H0(t)}async function Zc(t){const{response:e,payload:a}=await Te(`/product/kwarda/${t}`,{method:"DELETE"});if(!e.ok)throw new Error(a.message??"Gagal menghapus harga.");return a.data}async function Od(t={}){const{response:e,payload:a}=await Te(`/product/mitra-stock${Ai(t)}`,{method:"GET"});if(!e.ok)throw new Error(a.message??"Gagal memuat stok mitra.");return a.data??{items:[],meta:{}}}async function G0(t={}){const e=t.id??t.productMitraId,a=e?`/product/mitra-stock/${e}`:"/product/mitra-stock",r=e?"PUT":"POST",n={product_id:t.product_id??t.productId,stok:t.stok},{response:s,payload:o}=await Te(a,{method:r,body:JSON.stringify(n)});if(!s.ok)throw new Error(o.message??"Gagal menyimpan stok.");return o.data}async function Ud(t={}){const{response:e,payload:a}=await Te(`/search/products${Ai(t)}`,{method:"GET"});if(!e.ok)throw new Error(a.message??"Gagal memuat hasil pencarian.");return a.data??{items:[],meta:{}}}function Qc(t,e){t&&(e?(t.dataset.originalLabel||(t.dataset.originalLabel=t.innerHTML),t.disabled=!0,t.classList.add("btn-loading")):(t.disabled=!1,t.classList.remove("btn-loading"),t.dataset.originalLabel&&(t.innerHTML=t.dataset.originalLabel,delete t.dataset.originalLabel)))}async function mt(t,e){Qc(t,!0);try{await e()}finally{Qc(t,!1)}}const Dl=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function z0(t={}){return{html:`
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
    `,afterRender:async()=>{var j;const e=(j=t==null?void 0:t.params)==null?void 0:j.id,a=document.querySelector("[data-bidding-detail]");if(!e||!a)return;const r=a.querySelector("[data-bidding-status]"),n=a.querySelector("[data-bidding-status-pill]"),s=a.querySelector("[data-bidding-code]"),o=a.querySelector("[data-bidding-description]"),l=a.querySelector("[data-bidding-deadline]"),d=a.querySelector("[data-bidding-kwarda]"),c=a.querySelector("[data-bidding-value]"),f=a.querySelector("[data-bidding-kwarda-phone]"),g=a.querySelector("[data-bidding-kwarda-address]"),w=a.querySelector("[data-bidding-items]"),p=a.querySelector("[data-bidding-offers]"),v=a.querySelectorAll("[data-bidding-offer-status]"),b=a.querySelectorAll('[data-action="open-offer-modal"]'),A=a.querySelectorAll('[data-action="delete-offer"]'),L=a.querySelectorAll("[data-offer-trigger-label]");let _=null,S="POST";const k=()=>{const O=document.getElementById("app")||document.body;return!(!O||(xd(O),!document.getElementById("modal-root")))},$=O=>O?String(O).replace("_"," "):"-",M=()=>{const O=_!=null&&_.hasBid?"Perbarui Penawaran":"Ajukan Penawaran";L.forEach(q=>{q.textContent=O})},H=(O=[])=>{if(p){if(!O.length){p.innerHTML='<p class="text-xs text-slate-500">Belum ada penawaran.</p>';return}p.innerHTML=O.map(q=>`
              <div class="flex items-center justify-between rounded-2xl border ${String(q.status??"").toLowerCase()==="selected"?"border-emerald-200 bg-emerald-50/60":"border-slate-100"} px-4 py-3">
                <div class="flex items-center gap-2">
                  <p class="text-sm font-semibold text-slate-900">${q.mitra}</p>
                  ${String(q.status??"").toLowerCase()==="selected"?'<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">Pemenang</span>':""}
                </div>
                <p class="text-xs text-slate-500">Status ${q.status}</p>
              </div>
            `).join("")}},D=O=>{var Z;if(!v.length)return;const q=String(O.status??"").toLowerCase()==="closed";if(O.hasBid){const se=((Z=O.userOffer)==null?void 0:Z.status)??"Menunggu";v.forEach(ce=>{ce.textContent=`Penawaran Anda (${se}) tercatat.`}),A.forEach(ce=>ce.classList.remove("hidden"))}else v.forEach(se=>se.textContent=""),A.forEach(se=>se.classList.add("hidden"));q&&v.forEach(se=>{se.textContent="Bidding sudah ditutup."})},R=async O=>{var pe;let q={};try{const ae=await Od({per_page:200});q=Object.fromEntries((ae.items??[]).map(ne=>[ne.productId,ne.stock??0]))}catch(ae){console.warn("[bidding-detail] gagal memuat stok mitra",ae)}const Z=O.userOffer;S=O.hasBid?"PUT":"POST";const se={};((Z==null?void 0:Z.items)??[]).forEach(ae=>{ae!=null&&ae.product_id&&(se[ae.product_id]=ae)});const Q=`
          <div class="max-h-[70vh] overflow-y-auto pr-1 space-y-4 text-sm text-slate-600 custom-scroll">
            <div class="space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk diminta</p>
              <div class="space-y-3">
                ${(O.items??[]).map(ae=>{var ne,y;return`
              <div class="rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <p class="text-sm font-semibold text-slate-900">${ae.name}</p>
                    <p class="text-xs text-slate-500">Permintaan: ${ae.quantity??0} pcs</p>
                    <p class="text-xs text-slate-500">Stok Anda: ${Number.isFinite(q[ae.id])?`${q[ae.id]} pcs`:"0 pcs"}</p>
                    <p class="text-xs text-slate-500">Harga perkiraan: ${Dl.format(ae.price??0)}</p>
                  </div>
                  <span class="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-primary-600 border border-primary-100">Produk</span>
                </div>
                <div class="mt-3 grid gap-3 sm:grid-cols-2">
                  <label class="flex flex-col gap-1 text-xs font-semibold text-slate-700">
                    Stok ditawarkan
                    <input
                      type="number"
                      min="0"
                      data-offer-stock="${ae.id}"
                      class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                      value="${((ne=se[ae.id])==null?void 0:ne.stock)??""}"
                      placeholder="cth: ${ae.quantity??0}"
                    />
                  </label>
                  <label class="flex flex-col gap-1 text-xs font-semibold text-slate-700">
                    Estimasi (hari)
                    <input
                      type="number"
                      min="1"
                      data-offer-eta="${ae.id}"
                      class="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                      value="${((y=se[ae.id])==null?void 0:y.eta)??""}"
                      placeholder="cth: 7"
                    />
                  </label>
                </div>
              </div>
            `}).join("")||'<p class="text-xs text-slate-500">Tidak ada produk.</p>'}
              </div>
            </div>
          </div>
        `;if(!k()){ge({type:"error",title:"Gagal membuka form",message:"Modal tidak siap. Muat ulang halaman."});return}console.info("[bidding-detail] open offer modal",{hasBid:O.hasBid,items:(pe=O.items)==null?void 0:pe.length}),Ue({title:Z?"Perbarui Penawaran":"Buat Penawaran",message:Q,confirmLabel:Z?"Perbarui":"Kirim",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const ae=document.querySelector("#modal-root"),ne=[];let y=!1;if((O.items??[]).forEach(J=>{const V=ae==null?void 0:ae.querySelector(`[data-offer-stock="${J.id}"]`),re=ae==null?void 0:ae.querySelector(`[data-offer-eta="${J.id}"]`),fe=Number.parseInt((V==null?void 0:V.value)??"0",10),me=Number.parseInt((re==null?void 0:re.value)??"0",10);(!Number.isFinite(fe)||fe<=0||!Number.isFinite(me)||me<=0)&&(y=!0),ne.push({product_id:J.id,stock:Number.isFinite(fe)?fe:0,eta:Number.isFinite(me)?me:0})}),y||!ne.length){ge({type:"error",title:"Lengkapi data",message:"Isi stok dan estimasi tiap produk."});return}const B={items:ne},W=ae==null?void 0:ae.querySelector("[data-modal-confirm]");await mt(W,async()=>{try{await Yc(e,B,{method:S}),ge({title:"Penawaran terkirim",message:"Penawaran Anda sudah tercatat.",type:"success"}),await Y()}catch(J){throw ge({title:"Gagal",message:(J==null?void 0:J.message)??"Tidak dapat mengirim penawaran.",type:"error"}),J}})}})},Y=async()=>{var O,q,Z,se,ce;console.info("[bidding-detail] load detail",e);try{const Q=await j0(e);_=Q,console.info("[bidding-detail] detail loaded",{hasBid:Q.hasBid,offers:(O=Q.offers)==null?void 0:O.length}),s.textContent=Q.kode??"Bidding",r.textContent=$(Q.status),n.textContent=$(Q.status),o.textContent=Q.description??"Deskripsi belum tersedia.",l.textContent=`Deadline: ${Q.deadline?new Date(Q.deadline).toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"}):"-"}`,c.textContent=`${Dl.format(((q=Q.order)==null?void 0:q.total)??0)} • ${Q.items.reduce((ae,ne)=>ae+(ne.quantity??0),0)} pcs`,d.textContent=((Z=Q.kwarda)==null?void 0:Z.name)??"-",f.textContent=((se=Q.kwarda)==null?void 0:se.phone)??"",g.textContent=((ce=Q.kwarda)==null?void 0:ce.address)??"",w&&(w.innerHTML=(Q.items??[]).map(ae=>`
                  <div class="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3">
                    <div>
                      <p class="text-sm font-semibold text-slate-900">${ae.name}</p>
                      <p class="text-xs text-slate-500">Qty: ${ae.quantity}</p>
                    </div>
                    <p class="text-sm font-semibold text-primary-600">${Dl.format(ae.price)}</p>
                  </div>
                `).join("")),H(Q.offers??[]),D(Q),S=Q.hasBid?"PUT":"POST",M();const pe=String(Q.status??"").toLowerCase()==="closed";b.forEach(ae=>{ae.disabled=pe,ae.classList.toggle("opacity-60",pe)})}catch(Q){console.error("[bidding-detail] tidak dapat memuat",Q),ge({title:"Kesalahan",message:"Tidak dapat memuat detail bidding.",type:"error"}),a.innerHTML=`<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/50 p-6 text-center text-sm text-red-600">
            Data bidding tidak dapat diakses.
          </div>`}};k();const T=async O=>{if(O.target.closest('[data-action="open-offer-modal"]')){if(_||await Y(),_){if(!k()){ge({type:"error",title:"Modal tidak siap",message:"Coba muat ulang halaman."});return}R(_)}else ge({type:"error",title:"Gagal",message:"Detail bidding belum siap."});return}const Z=O.target.closest('[data-action="delete-offer"]');if(Z){if(!(_!=null&&_.userOffer))return;Ue({title:"Hapus penawaran?",message:"Penawaran Anda akan dihapus dari bidding ini.",confirmLabel:"Hapus",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{Z.disabled=!0,Z.classList.add("opacity-70");try{await Yc(e,{items:[]},{method:"PUT"}),ge({type:"success",title:"Penawaran dihapus",message:"Penawaran Anda telah dibersihkan."}),await Y()}catch(se){ge({type:"error",title:"Gagal hapus",message:(se==null?void 0:se.message)??"Tidak dapat menghapus penawaran."})}finally{Z.disabled=!1,Z.classList.remove("opacity-70")}}})}};a.addEventListener("click",T),document.addEventListener("click",T,!0),document.addEventListener("pointerup",T,!0),b.forEach((O,q)=>{O.addEventListener("click",T),O.addEventListener("pointerup",Z=>{T(Z)})}),A.forEach((O,q)=>{O.addEventListener("click",T),O.addEventListener("pointerup",Z=>{T(Z)})}),await Y(),M()}}}const W0=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function V0(){return{html:`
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
    `,afterRender:()=>{const t=document.querySelector("[data-admin-bidding-list]"),e=document.querySelector("[data-admin-bidding-pagination]"),a=document.querySelector("[data-admin-bidding-search]"),r=document.querySelector("[data-admin-bidding-filter]"),n={page:1,perPage:8,search:"",status:"open",items:[],meta:null},s=()=>{if(t){if(!n.items.length){t.innerHTML=`
            <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center text-sm text-slate-600">
              Tidak ada bidding untuk ditampilkan.
            </div>
          `,e==null||e.classList.add("hidden");return}t.innerHTML=n.items.map(d=>{var f,g;const c=String(d.status??"").toLowerCase()==="closed";return`
              <article class="flex flex-col gap-4 rounded-3xl border ${c?"border-red-100 bg-red-50/60":"border-slate-100"} p-5 shadow-sm sm:flex-row sm:items-center">
                <div class="flex-1">
                  <div class="flex items-center gap-3 text-xs text-slate-500">
                    <span>${((f=d.kwarda)==null?void 0:f.name)??"Wilayah tidak terdeteksi"}</span>
                    <span class="rounded-full border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      ${((g=d.order)==null?void 0:g.code)??"-"}
                    </span>
                  </div>
                  <h2 class="mt-1 text-lg font-semibold text-slate-900 flex items-center gap-2">
                    ${d.kode??"Bidding"}
                    ${c?'<span class="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-700">Ditutup</span>':""}
                  </h2>
                  <p class="text-sm text-slate-500 line-clamp-2">${d.description??"-"}</p>
                </div>
                <div class="flex flex-col items-end gap-3">
                  <span class="rounded-full border ${c?"border-red-200 text-red-600":"border-slate-200 text-slate-600"} px-3 py-1 text-xs font-semibold">${J0(d.status)}</span>
                  <div class="text-right text-sm text-slate-500">
                    <p class="text-base font-semibold text-slate-900">${W0.format(d.value)}</p>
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
            `}).join(""),e==null||e.classList.remove("hidden")}},o=()=>{if(!e||!n.meta)return;const{page:d,per_page:c,total:f}=n.meta,g=Math.max(1,Math.ceil((f??0)/c));e.innerHTML=`
          <div class="flex items-center gap-2">
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="prev" ${d<=1?"disabled":""}>Sebelumnya</button>
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="next" ${d>=g?"disabled":""}>Berikutnya</button>
          </div>
          <p>${f??0} bidding • Halaman ${d} dari ${g}</p>
        `},l=async()=>{t&&(t.innerHTML=`
            <div class="skeleton h-40 rounded-3xl"></div>
            <div class="skeleton h-40 rounded-3xl"></div>
            <div class="skeleton h-40 rounded-3xl"></div>
          `);try{const d=await C0({page:n.page,per_page:n.perPage,search:n.search,status:n.status});console.info("[bidding-manage-list] response",d),n.items=d.items??[],n.meta=d.meta??null,s(),o()}catch(d){console.error("[admin bidding list] gagal memuat",d),t&&(t.innerHTML=`
              <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-10 text-center text-sm text-red-600">
                Tidak dapat memuat data bidding.
              </div>
            `)}};a==null||a.addEventListener("keypress",d=>{d.key==="Enter"&&(d.preventDefault(),n.search=a.value.trim(),n.page=1,l())}),r==null||r.addEventListener("change",()=>{n.status=r.value,n.page=1,l()}),e==null||e.addEventListener("click",d=>{const c=d.target.closest("button");if(!c||c.disabled)return;const f=c.dataset.action;if(f==="prev"&&n.page>1)n.page-=1,l();else if(f==="next"&&n.meta){const g=Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<g&&(n.page+=1,l())}}),r.value=n.status,l()}}}function J0(t){return t?t.charAt(0).toUpperCase()+t.slice(1):""}const Y0=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function X0(t={}){return{html:`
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
    `,afterRender:async()=>{var k;const e=Number(((k=t==null?void 0:t.params)==null?void 0:k.id)??0),a=document.querySelector("[data-manage-root]");if(!e||!a)return;const r=a.querySelector("[data-bid-code]"),n=a.querySelector("[data-bid-status]"),s=a.querySelector("[data-bid-desc]"),o=a.querySelector("[data-bid-kwarda]"),l=a.querySelector("[data-bid-value]"),d=a.querySelector("[data-bid-deadline]"),c=a.querySelector("[data-offer-list]"),f=a.querySelector('[data-action="close-bidding"]');let g=null,w=!1;const p=$=>$?String($).replace("_"," "):"-",v=$=>{if(!$)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"long",year:"numeric"}).format(new Date($))}catch{return $}},b=($=[],M=[])=>{const H=new Map($.map(D=>[D.id,D]));return M.map(D=>{const R=H.get(D.product_id)??{};return`
              <div class="flex items-center justify-between rounded-2xl border border-slate-100 px-3 py-2 text-sm">
                <div>
                  <p class="font-semibold text-slate-900">${R.name??"Produk"}</p>
                  <p class="text-xs text-slate-500">Diminta: ${R.quantity??0} pcs</p>
                </div>
                <div class="text-right text-xs text-slate-500">
                  <p>Ditawarkan: ${D.stock} pcs</p>
                  <p>ETA: ${D.eta} hari</p>
                </div>
              </div>
            `}).join("")},A=$=>{Ue({title:`Penawaran ${$.mitra??"Mitra"}`,message:b(g.items,$.items)||'<p class="text-sm text-slate-500">Tidak ada item.</p>',confirmLabel:"Tutup",cancelLabel:"",showIcon:!1,onConfirm:()=>{}})},L=$=>{const M=`
          <div class="space-y-3" data-accept-body>
            ${(g.items??[]).map(H=>{var Y;const D=(Y=$.items)==null?void 0:Y.find(T=>T.product_id===H.id),R=Math.min(H.quantity??0,(D==null?void 0:D.stock)??0);return`
                  <div class="rounded-2xl border border-slate-100 px-3 py-3 space-y-2" data-accept-row data-product-id="${H.id}">
                    <div class="flex items-center justify-between text-sm">
                      <div>
                        <p class="font-semibold text-slate-900">${H.name}</p>
                        <p class="text-xs text-slate-500">Permintaan: ${H.quantity??0} pcs</p>
                      </div>
                      <div class="text-right text-xs text-slate-500">
                        <p>Ditawarkan: ${(D==null?void 0:D.stock)??0} pcs</p>
                        <p>ETA: ${(D==null?void 0:D.eta)??0} hari</p>
                      </div>
                    </div>
                    <label class="block text-xs font-semibold text-slate-700">Qty diberikan
                      <input type="number" min="0" class="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm" value="${R}" data-accept-qty />
                    </label>
                  </div>
                `}).join("")}
          </div>
        `;Ue({title:`Terima penawaran ${$.mitra??""}`,message:M,confirmLabel:"Simpan & tandai pemenang",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const H=document.querySelectorAll("[data-accept-row]"),D=[];if(H.forEach(Y=>{const T=Number(Y.dataset.productId),j=Y.querySelector("[data-accept-qty]"),O=Number.parseInt((j==null?void 0:j.value)??"0",10);Number.isFinite(T)&&O>0&&D.push({product_id:T,qty:O})}),!D.length)throw ge({type:"error",title:"Gagal",message:"Isi qty produk."}),new Error("invalid");const R=document.querySelector("[data-modal-confirm]");await mt(R,async()=>{await I0(g.id,{mitra_id:$.mitra_id,items:D})}),ge({type:"success",title:"Berhasil",message:"Penawaran diterima."}),await S()}})},_=($=[])=>{if(c){if(!$.length){c.innerHTML='<p class="text-sm text-slate-500">Belum ada penawaran.</p>';return}c.innerHTML=$.map(M=>{const H=String(M.status??"").toLowerCase()==="selected";return`
              <div class="rounded-2xl border ${H?"border-emerald-200 bg-emerald-50/60":"border-slate-100"} px-4 py-3">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p class="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      ${M.mitra??"Mitra"}
                      ${H?'<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">Pemenang</span>':""}
                    </p>
                    <p class="text-xs text-slate-500">${M.status??"-"}</p>
                  </div>
                  <div class="flex gap-2">
                    <button class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-primary-200" data-action="view" data-offer-id="${M.id}">Lihat penawaran</button>
                    <button class="rounded-full ${H?"bg-slate-200 text-slate-500 cursor-not-allowed":"bg-primary-600 text-white hover:bg-primary-500"} px-3 py-1 text-xs font-semibold" data-action="accept" data-offer-id="${M.id}" ${H?"disabled":""}>${H?"Dipilih":"Terima penawaran"}</button>
                  </div>
                </div>
              </div>
            `}).join(""),c.querySelectorAll('button[data-action="view"]').forEach(M=>{M.addEventListener("click",()=>{const H=$.find(D=>String(D.id)===String(M.dataset.offerId));H&&A(H)})}),c.querySelectorAll('button[data-action="accept"]').forEach(M=>{M.addEventListener("click",()=>{const H=$.find(D=>String(D.id)===String(M.dataset.offerId));H&&L(H)})})}},S=async()=>{var $,M;c.innerHTML='<div class="skeleton h-20 rounded-2xl"></div>';try{if(g=await q0(e),r.textContent=g.kode??"Bidding",n.textContent=p(g.status),s.textContent=g.description??"-",d.textContent=`Deadline: ${v(g.deadline)}`,l.textContent=`${Y0.format((($=g.order)==null?void 0:$.total)??0)} • ${(g.items??[]).reduce((H,D)=>H+(D.quantity??0),0)} pcs`,o.textContent=((M=g.kwarda)==null?void 0:M.name)??"-",_(g.offers??[]),f){const H=String(g.status??"").toLowerCase()==="closed";f.textContent=H?"Buka Bidding":"Tutup Bidding",f.dataset.actionMode=H?"open":"close",f.disabled=w}}catch(H){console.error("[manage detail] gagal memuat",H),c.innerHTML='<p class="text-sm text-red-600">Gagal memuat penawaran.</p>'}};await S(),f==null||f.addEventListener("click",()=>{if(!g||w)return;const M=String(g.status??"").toLowerCase()==="closed"?"open":"close";Ue({title:M==="close"?"Tutup bidding?":"Buka kembali bidding?",message:M==="close"?"Status bidding akan diubah menjadi closed.":"Status bidding akan dibuka kembali ke open.",confirmLabel:M==="close"?"Tutup":"Buka",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{w=!0,f.disabled=!0;const H=M==="close"?`/admin/bidding/${g.id}/close`:`/admin/bidding/${g.id}/open`;try{await mt(f,async()=>{await Te(H,{method:"POST"})}),ge({type:"success",title:"Berhasil",message:M==="close"?"Bidding ditutup.":"Bidding dibuka."}),await S()}catch(D){ge({type:"error",title:"Gagal",message:(D==null?void 0:D.message)??"Tidak dapat mengubah status bidding."})}finally{w=!1,f.disabled=!1}}})})}}}const Z0=16,ho="library";let go=null;function Wo(){var ne;if(go)return go;const t=j(),e=O(t),a=q();let r=0;e.backdrop.addEventListener("click",s),e.closeButtons.forEach(y=>y.addEventListener("click",s)),e.tabButtons.forEach(y=>y.addEventListener("click",c)),e.searchButton.addEventListener("click",f),e.searchInput.addEventListener("keydown",y=>{y.key==="Enter"&&(y.preventDefault(),f())}),e.typeSelect.addEventListener("change",g),e.prevButton.addEventListener("click",w),e.nextButton.addEventListener("click",p),e.panelList.addEventListener("click",v),e.previewSelect.addEventListener("click",()=>Y(a.selectedItem)),e.uploadButton.addEventListener("click",()=>{var y;return(y=e.uploadInput)==null?void 0:y.click()}),(ne=e.uploadInput)==null||ne.addEventListener("change",y=>{d(y.target.files)}),e.dropZone.addEventListener("click",()=>{var y;return(y=e.uploadInput)==null?void 0:y.click()}),e.dropZone.addEventListener("dragover",b),e.dropZone.addEventListener("dragleave",A),e.dropZone.addEventListener("drop",L),document.addEventListener("keydown",_);function n(y={}){a.tab=y.tab??ho,a.type=y.type??a.type??"image",a.search=y.search??"",a.page=1,a.highlightUrl=y.url??"",a.onSelect=y.onSelect??null,a.onUpload=y.onUpload??null,a.selectedId=null,a.selectedItem=null,e.searchInput.value=a.search,e.typeSelect.value=a.type,S(a.tab),o(),e.modal.classList.remove("hidden"),document.body.classList.add("overflow-hidden")}function s(){e.modal.classList.add("hidden"),document.body.classList.remove("overflow-hidden")}async function o(){var B,W,J,V;a.loading=!0,k();const y=++r;try{const re=await l();if(y!==r)return;a.items=re.items??[],a.total=((B=re.meta)==null?void 0:B.total)??0,a.totalPages=Math.max(1,((W=re.meta)==null?void 0:W.total_pages)??1),a.perPage=((J=re.meta)==null?void 0:J.per_page)??a.perPage,a.page=((V=re.meta)==null?void 0:V.page)??a.page,R()}catch(re){ge({title:"Perpustakaan media",message:re.message??"Gagal memuat media.",type:"error"})}finally{y===r&&(a.loading=!1,k())}}async function l(){const y=new URLSearchParams;y.set("page",String(a.page)),y.set("per_page",String(a.perPage)),a.search&&y.set("search",a.search),a.type&&a.type!=="all"&&y.set("type",a.type);const B=await Q(`/api/v1/media?${y.toString()}`);if(!B.ok)throw new Error("Gagal memuat perpustakaan media.");const W=await pe(B);if(W.status!=="success")throw new Error(W.message??"Gagal memuat data media.");return W.data??{items:[],meta:{total:0,page:1,per_page:a.perPage,total_pages:1}}}async function d(y){var J,V;const B=Array.from(y??[]).filter(re=>re instanceof File);if(!B.length)return;a.uploading=!0,e.uploadButton.setAttribute("disabled","disabled"),e.uploadButton.textContent="Mengunggah...";let W="";try{for(const re of B){const fe=new FormData;fe.append("file",re),fe.append("type",a.type);const me=await Q("/api/v1/media/upload",{method:"POST",body:fe});if(!me.ok){const Le=await ae(me);throw new Error(Le??"Gagal mengunggah file.")}const be=await pe(me);if(be.status!=="success")throw new Error(be.message??"Unggah media gagal.");W=((J=be.data)==null?void 0:J.url)??((V=be.data)==null?void 0:V.file_path)??"",typeof a.onUpload=="function"&&a.onUpload(be.data)}ge({title:"Media",message:"File berhasil diunggah.",type:"success"}),a.highlightUrl=W||a.highlightUrl,a.page=1,await o(),S(ho)}catch(re){ge({title:"Unggah media",message:re.message??"Gagal mengunggah media.",type:"error"})}finally{a.uploading=!1,e.uploadButton.removeAttribute("disabled"),e.uploadButton.innerHTML='<i class="ri-upload-cloud-line text-lg"></i><span>Telusuri file</span>',e.uploadInput&&(e.uploadInput.value="")}}function c(y){const B=y.currentTarget.dataset.mediaTab;B&&(S(B),B===ho&&o())}function f(){a.search=e.searchInput.value.trim(),a.page=1,o()}function g(){a.type=e.typeSelect.value,a.page=1,o()}function w(){a.page<=1||(a.page-=1,o())}function p(){a.page>=a.totalPages||(a.page+=1,o())}function v(y){const B=y.target.closest("[data-media-select-button]");if(B){const V=Z(B.dataset.mediaId);Y(V);return}const W=y.target.closest("[data-media-item]");if(!W)return;const J=Z(W.dataset.mediaId);if(J){if(!se()){Y(J);return}a.selectedId=String(J.id),a.selectedItem=J,k(),D()}}function b(y){y.preventDefault(),e.dropZone.classList.add("border-primary-500","bg-primary-50/70")}function A(y){y.target===e.dropZone&&e.dropZone.classList.remove("border-primary-500","bg-primary-50/70")}function L(y){y.preventDefault(),y.stopPropagation(),e.dropZone.classList.remove("border-primary-500","bg-primary-50/70"),d(y.dataTransfer.files)}function _(y){y.key==="Escape"&&!e.modal.classList.contains("hidden")&&s()}function S(y){a.tab=y,e.tabButtons.forEach(B=>{const W=B.dataset.mediaTab===y;B.classList.toggle("border-primary-600",W),B.classList.toggle("bg-primary-50",W),B.classList.toggle("text-primary-600",W)}),e.panels.forEach(B=>{B.classList.toggle("hidden",B.dataset.mediaPanel!==y)})}function k(){e.panelList&&(a.loading?e.panelList.innerHTML=M():a.items.length?e.panelList.innerHTML=a.items.map(y=>$(y,a.selectedId===String(y.id))).join(""):e.panelList.innerHTML=`
        <div class="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-8 text-center text-sm text-slate-500">
          Belum ada media yang tersedia.
        </div>
      `,H(),D())}function $(y,B){const W=y.kind==="image"?"Gambar":"Dokumen",J=y.kind==="image"?`<img src="${y.preview_url??y.url}" alt="${y.name}" class="h-full w-full object-cover" loading="lazy" />`:'<i class="ri-file-text-line text-2xl text-slate-400"></i>',V=B?"border-primary-500/80 bg-primary-50/60 shadow-inner":"border-transparent bg-white hover:border-slate-200";return`
      <article
        data-media-item
        data-media-id="${y.id}"
        class="group flex cursor-pointer items-start gap-4 rounded-2xl border px-4 py-3 transition ${V}"
      >
        <div class="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-slate-50">
          ${J}
        </div>
        <div class="flex-1 space-y-1 text-left">
          <p class="text-sm font-semibold text-slate-900 line-clamp-2">${y.name}</p>
          <p class="text-xs text-slate-500">
            ${W} • ${y.size_label}
          </p>
          <p class="text-[11px] uppercase tracking-wider text-slate-400">Diunggah ${ce(y.created_at)}</p>
        </div>
        <button
          type="button"
          data-media-select-button
          data-media-id="${y.id}"
          class="hidden rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 transition hover:border-primary-300 hover:text-primary-600 lg:inline-flex"
        >
          Pilih
        </button>
      </article>
    `}function M(){return new Array(4).fill("").map(()=>`
          <div class="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/80 p-4">
            <div class="h-14 w-14 rounded-2xl bg-slate-100 animate-pulse"></div>
            <div class="flex-1 space-y-2">
              <div class="h-3 w-3/4 rounded-full bg-slate-100 animate-pulse"></div>
              <div class="h-2 w-1/2 rounded-full bg-slate-100 animate-pulse"></div>
            </div>
          </div>
        `).join("")}function H(){const y=a.total===0?0:Math.min(a.total,(a.page-1)*a.perPage+1),B=Math.min(a.total,a.page*a.perPage);e.paginationInfo.textContent=a.total?`Menampilkan ${y} - ${B} dari ${a.total} file`:"Belum ada media untuk ditampilkan",e.prevButton.disabled=a.page<=1||a.loading,e.nextButton.disabled=a.page>=a.totalPages||a.loading}function D(){const y=a.selectedItem;if(!y){e.previewImage.innerHTML=`
        <div class="flex h-full items-center justify-center text-xs text-slate-400">
          Pilih media untuk melihat pratinjau
        </div>
      `,e.previewTitle.textContent="Pilih media",e.previewKind.textContent="Tipe file",e.previewSize.textContent="Ukuran file",e.previewDate.textContent="Tanggal unggahan",e.previewSelect.disabled=!0;return}e.previewImage.innerHTML=y.kind==="image"?`<img src="${y.preview_url??y.url}" alt="${y.name}" class="h-full w-full object-cover" loading="lazy" />`:'<div class="flex h-full items-center justify-center text-3xl text-slate-500"><i class="ri-file-text-line"></i></div>',e.previewTitle.textContent=y.name,e.previewKind.textContent=y.kind==="image"?"Gambar":"Dokumen",e.previewSize.textContent=y.size_label,e.previewDate.textContent=ce(y.created_at),e.previewSelect.disabled=!1}function R(){if(a.highlightUrl){const y=a.items.find(B=>B.url===a.highlightUrl);if(y){a.selectedItem=y,a.selectedId=String(y.id);return}}if(a.selectedId){const y=Z(a.selectedId);a.selectedItem=y}else a.selectedItem=null}function Y(y){y&&(typeof a.onSelect=="function"&&a.onSelect(y),s())}function T(){k()}return T(),go={open:n,close:s,refresh:o},go;function j(){const y=document.createElement("div");return y.className="fixed inset-0 z-[200] hidden items-center justify-center bg-slate-900/60 px-4 py-6",y.innerHTML=`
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
    `,document.body.appendChild(y),y}function O(y){return{modal:y,backdrop:y.querySelector("[data-media-close]"),closeButtons:Array.from(y.querySelectorAll("[data-media-close]")),tabButtons:Array.from(y.querySelectorAll("[data-media-tab]")),panels:Array.from(y.querySelectorAll("[data-media-panel]")),panelList:y.querySelector("[data-media-list]"),paginationInfo:y.querySelector("[data-media-pagination-info]"),prevButton:y.querySelector("[data-media-prev]"),nextButton:y.querySelector("[data-media-next]"),searchInput:y.querySelector("[data-media-search-input]"),searchButton:y.querySelector("[data-media-search-button]"),typeSelect:y.querySelector("[data-media-type-select]"),previewImage:y.querySelector("[data-media-preview-image]"),previewTitle:y.querySelector("[data-media-preview-title]"),previewKind:y.querySelector("[data-media-preview-kind]"),previewSize:y.querySelector("[data-media-preview-size]"),previewDate:y.querySelector("[data-media-preview-date]"),previewSelect:y.querySelector("[data-media-preview-select]"),uploadButton:y.querySelector("[data-media-upload-button]"),uploadInput:y.querySelector("[data-media-upload-input]"),dropZone:y.querySelector("[data-media-drop-zone]")}}function q(){return{tab:ho,type:"image",search:"",page:1,perPage:Z0,total:0,totalPages:1,items:[],loading:!1,highlightUrl:"",selectedId:null,selectedItem:null,onSelect:null,onUpload:null,uploading:!1}}function Z(y){return y==null?null:a.items.find(B=>String(B.id)===String(y))??null}function se(){return typeof window>"u"||typeof window.matchMedia!="function"?!0:window.matchMedia("(min-width: 1024px)").matches}function ce(y){if(!y)return"-";try{const B=new Date(y);return Number.isNaN(B.getTime())?y:B.toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})}catch{return y}}async function Q(y,B={}){gf();const W=new Headers(B.headers??{});W.set("Accept","application/json");const J=ue.getToken();J&&W.set("Authorization",`Bearer ${J}`);const V=await fetch(y,{...B,headers:W});if(V.status===401){const re=await ae(V);Bd(re)}return V}async function pe(y){try{return await y.json()}catch{return{}}}async function ae(y){const B=await pe(y);return B.message??B.error??null}}function Q0(t={}){const e=new URLSearchParams;Object.entries(t).forEach(([r,n])=>{n==null||n===""||e.set(r,String(n))});const a=e.toString();return a?`?${a}`:""}async function Vo(t,e={}){const{response:a,payload:r}=await Te(`/taxonomy/${t}${Q0(e)}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Gagal memuat taxonomy.");return r.data??{items:[],meta:{}}}async function eg(t,e){const{response:a,payload:r}=await Te(`/taxonomy/${t}/${e}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Detail taxonomy tidak ditemukan.");return r.data??null}async function Hd(t,e){const{response:a,payload:r}=await Te(`/taxonomy/${t}`,{method:"POST",body:JSON.stringify(e)});if(!a.ok)throw new Error(r.message??"Gagal menyimpan taxonomy.");return r.data}async function Af(t,e,a){const{response:r,payload:n}=await Te(`/taxonomy/${t}/${e}`,{method:"PUT",body:JSON.stringify(a)});if(!r.ok)throw new Error(n.message??"Gagal memperbarui taxonomy.");return n.data}async function tg(t,e){const{response:a,payload:r}=await Te(`/taxonomy/${t}/${e}`,{method:"DELETE"});if(!a.ok)throw new Error(r.message??"Gagal menghapus taxonomy.");return r.data}function ag(t={}){const e=new URLSearchParams;Object.entries(t).forEach(([r,n])=>{n==null||n===""||e.set(r,String(n))});const a=e.toString();return a?`?${a}`:""}async function rg(t,e={}){const{response:a,payload:r}=await Te(`/post/${t}${ag(e)}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Gagal memuat daftar postingan.");return r.data??{items:[],meta:{}}}async function ng(t,e){const{response:a,payload:r}=await Te(`/post/${t}/${e}`,{method:"GET"});if(!a.ok)throw new Error(r.message??"Postingan tidak ditemukan.");return r.data??null}async function eu(t,e,a,r="POST"){const n=e?`/post/${t}/${e}`:`/post/${t}`,{response:s,payload:o}=await Te(n,{method:r,body:JSON.stringify(a)});if(!s.ok)throw new Error(o.message??"Gagal menyimpan postingan.");return o.data}async function _f(t,e){const{response:a,payload:r}=await Te(`/post/${t}/${e}`,{method:"DELETE"});if(!a.ok)throw new Error(r.message??"Gagal menghapus postingan.");return r.data}async function sg(t,e=[]){const a=[];for(const r of e)a.push(await _f(t,r));return a}const ig=[{value:"draft",label:"Draft"},{value:"publish",label:"Publish"},{value:"pending",label:"Pending"}];function tu({path:t,params:e}){const a=og(t),n=(e!=null&&e.id?"edit":"new")==="new"?"Tambah konten informasi":"Edit konten informasi";return{html:`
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
                  ${ig.map(s=>`<option value="${s.value}">${s.label}</option>`).join("")}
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
    `,afterRender:({navigate:s})=>lg(a,e==null?void 0:e.id,s)}}function og(t=""){const e=t.split("/");return e.length>=3&&e[1]==="post"?e[2]:"informasi"}function lg(t,e,a){const r=document.querySelector("[data-post-form-root]");if(!r)return;const n=r.querySelector("[data-post-form]"),s=r.querySelector("[data-post-title]"),o=r.querySelector("[data-post-slug]"),l=r.querySelector("[data-generate-slug]"),d=r.querySelector("[data-content-input]"),c=r.querySelector("[data-rich-editor]"),f=r.querySelectorAll("[data-rich-action]"),g=r.querySelector("[data-post-status]"),w=r.querySelector("[data-post-publish-date]"),p=r.querySelector("[data-post-submit]"),v=r.querySelector("[data-informasi-list]"),b=r.querySelector("[data-informasi-new-input]"),A=r.querySelector("[data-informasi-new-button]"),L=r.querySelector("[data-informasi-spinner]"),_=r.querySelector("[data-thumbnail-preview]"),S=r.querySelector("[data-thumbnail-input]"),k=r.querySelector("[data-thumbnail-button]"),$=Wo(),M="informasi",H={categories:[],selectedCategories:new Set,loading:!1};!e&&g&&(g.value="publish");const D=q=>{c&&(c.innerHTML=q||"<p><br></p>"),d&&(d.value=(c==null?void 0:c.innerHTML)??"")};f.forEach(q=>{q.addEventListener("click",()=>{const Z=q.dataset.richAction;document.execCommand(Z,!1,null),D((c==null?void 0:c.innerHTML)??"")})}),s==null||s.addEventListener("input",()=>{(o==null?void 0:o.dataset.userEdited)!=="true"&&(o.value=au(s.value))}),o==null||o.addEventListener("input",()=>{o.dataset.userEdited=o.value.trim()?"true":"false"}),l==null||l.addEventListener("click",()=>{s&&(o.value=au(s.value),o.dataset.userEdited="true")}),k==null||k.addEventListener("click",()=>{const q=(S==null?void 0:S.value)??"";$.open({type:"image",url:q,onSelect:Z=>{S&&(S.value=Z.url),R(Z.url)}})}),A==null||A.addEventListener("click",async()=>{var Z;const q=(Z=b==null?void 0:b.value)==null?void 0:Z.trim();if(!q){ge({title:"Informasi",message:"Nama kategori wajib diisi.",type:"warning"});return}try{A.setAttribute("disabled","disabled"),L==null||L.classList.remove("hidden"),await Hd(M,{name:q}),b.value="",await j(),ge({title:"Informasi",message:"Kategori berhasil ditambahkan.",type:"success"})}catch(se){ge({title:"Informasi",message:se.message??"Gagal menambah kategori.",type:"error"})}finally{A==null||A.removeAttribute("disabled"),L==null||L.classList.add("hidden")}}),n==null||n.addEventListener("submit",async q=>{q.preventDefault(),await mt(p,async()=>{await Y()})});function R(q){if(_){if(!q){_.innerHTML=`
        <div class="flex h-full flex-col items-center justify-center text-xs text-slate-400">
          <i class="ri-image-line text-2xl"></i>
          <p>Belum ada thumbnail</p>
        </div>
      `;return}_.innerHTML=`<img src="${ru(q)}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />`}}async function Y(){var Z,se;const q={title:((Z=s==null?void 0:s.value)==null?void 0:Z.trim())??"",slug:((se=o==null?void 0:o.value)==null?void 0:se.trim())??"",content:(d==null?void 0:d.value)??"",status:(g==null?void 0:g.value)??"draft",created_at:w!=null&&w.value?`${w.value} 00:00:00`:void 0,thumbnail:(S==null?void 0:S.value)??"",categories:Array.from(H.selectedCategories)};if(!q.title){ge({title:"Form",message:"Judul wajib diisi.",type:"warning"});return}try{e?(await eu(t,e,q,"PUT"),ge({title:"Informasi",message:"Konten berhasil diperbarui.",type:"success"})):(await eu(t,null,q,"POST"),ge({title:"Informasi",message:"Konten berhasil dibuat.",type:"success"}),typeof a=="function"&&a(`/dashboard/post/${t}`))}catch(ce){ge({title:"Informasi",message:ce.message??"Gagal menyimpan konten.",type:"error"})}}async function T(){if(e){H.loading=!0;try{const q=await ng(t,e);s.value=q.title??"",o.value=q.slug??"",o.dataset.userEdited="true",g.value=q.status??"draft",w&&(w.value=q.created_at?q.created_at.split(" ")[0]:""),S.value=q.thumbnail??"",R(q.thumbnail),H.selectedCategories=new Set(q.categories??[]),D(q.content??""),O()}catch(q){ge({title:"Informasi",message:q.message??"Gagal memuat data.",type:"error"})}finally{H.loading=!1}}}async function j(){try{const q=await Vo(M,{per_page:50});H.categories=q.items??[],O()}catch(q){v&&(v.innerHTML=`<p class="text-xs text-red-500">${q.message??"Gagal memuat kategori."}</p>`)}}function O(){if(v){if(!H.categories.length){v.innerHTML='<p class="text-xs text-slate-500">Tidak ada kategori.</p>';return}v.innerHTML=H.categories.map(q=>`
          <label class="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              value="${q.id}"
              class="h-4 w-4 rounded border border-slate-300 text-primary-600"
              ${H.selectedCategories.has(q.id)?"checked":""}
            />
            <span>${ru(q.name??"")}</span>
          </label>
        `).join(""),v.querySelectorAll('input[type="checkbox"]').forEach(q=>{q.addEventListener("change",()=>{const Z=Number(q.value);q.checked?H.selectedCategories.add(Z):H.selectedCategories.delete(Z)})})}}w&&(w.value=new Date().toISOString().slice(0,10)),R(""),j(),e&&T()}function au(t=""){return t.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function ru(t=""){return t.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const dg=10;function cg({path:t}){const e=ug(t),a=e==="informasi"?"Informasi":e;return{html:`
      <section class="space-y-6" data-post-list-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Konten ${a}</p>
            <h1 class="text-2xl font-semibold text-slate-900">Kelola ${a}</h1>
          </div>
          <div class="mt-4">
            <a
              href="/dashboard/post/${e}/new"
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
    `,afterRender:()=>pg(e)}}function ug(t=""){const e=t.split("/");return e.length>=4&&e[2]==="post"?e[3]:"informasi"}function pg(t){const e=document.querySelector("[data-post-list-root]");if(!e)return;const a=t==="informasi"?"Informasi":t,r=e.querySelector("[data-post-table-body]"),n=e.querySelector("[data-post-pagination-info]"),s=e.querySelector("[data-post-page-label]"),o=e.querySelector("[data-post-search-input]"),l=e.querySelector("[data-post-search-button]"),d=e.querySelector("[data-post-search-clear]"),c=e.querySelector("[data-post-delete-all]"),f=e.querySelector("[data-post-select-all]"),g=e.querySelector("[data-post-prev]"),w=e.querySelector("[data-post-next]"),p={page:1,perPage:dg,search:"",totalPages:1,total:0,items:[],loading:!1,selected:new Set},v=()=>{var k;const S=!!((k=o==null?void 0:o.value)!=null&&k.trim());d==null||d.classList.toggle("hidden",!S)};l==null||l.addEventListener("click",()=>{mt(l,async()=>{var S;p.search=((S=o==null?void 0:o.value)==null?void 0:S.trim())??"",p.page=1,v(),await b()})}),d==null||d.addEventListener("click",async()=>{o&&(o.value="",p.search="",p.page=1,v(),await b())}),o==null||o.addEventListener("keydown",S=>{S.key==="Enter"&&(S.preventDefault(),l==null||l.click())}),o==null||o.addEventListener("input",()=>{v()}),c==null||c.addEventListener("click",()=>{p.selected.size&&Ue({title:"Konfirmasi hapus banyak",message:`Yakin ingin menghapus ${p.selected.size} postingan?`,confirmLabel:"Hapus",onConfirm:async()=>{try{await sg(t,Array.from(p.selected)),ge({title:"Informasi",message:"Konten berhasil dihapus.",type:"success"}),p.selected.clear(),await b()}catch(S){ge({title:"Informasi",message:S.message??"Gagal menghapus.",type:"error"})}}})}),f==null||f.addEventListener("change",()=>{const S=f.checked;p.selected.clear(),S&&p.items.forEach(k=>p.selected.add(k.id)),A(),_()}),g==null||g.addEventListener("click",async()=>{p.page<=1||(p.page-=1,await b())}),w==null||w.addEventListener("click",async()=>{p.page>=p.totalPages||(p.page+=1,await b())});const b=async()=>{var S,k,$;p.loading=!0,A();try{const M=await rg(t,{page:p.page,per_page:p.perPage,search:p.search});p.items=M.items??[],p.total=((S=M.meta)==null?void 0:S.total)??0,p.page=((k=M.meta)==null?void 0:k.page)??p.page,p.totalPages=(($=M.meta)==null?void 0:$.total_pages)??1,p.selected.clear(),A(),L(),_(),f&&(f.checked=!1)}catch(M){r&&(r.innerHTML=`
          <tr>
            <td colspan="5" class="px-3 py-6 text-center text-sm text-red-500">${M.message??"Gagal memuat data."}</td>
          </tr>
        `)}finally{p.loading=!1,A(),L(),_()}},A=()=>{if(r){if(p.loading){r.innerHTML=`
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
      `;return}r.innerHTML=p.items.map(S=>`
          <tr class="border-t border-slate-100">
            <td class="px-3 py-3">
              <input type="checkbox" class="h-4 w-4 rounded border border-slate-200 text-primary-600" data-post-checkbox data-post-id="${S.id}" ${p.selected.has(S.id)?"checked":""} />
            </td>
            <td class="px-3 py-3">
              <a href="/dashboard/post/${t}/${fg(S.slug??"")}" data-link class="font-semibold text-slate-900 hover:text-primary-600">${xi(S.title??"")}</a>
              
            </td>
            <td class="px-3 py-3 text-xs text-slate-500">${xi(S.status??"")}</td>
            <td class="px-3 py-3 text-xs text-slate-500">${xi(S.author_name??"")}</td>
            <td class="px-3 py-3 flex flex-wrap gap-2">
              <a
                href="/dashboard/post/${t}/edit/${S.id}"
                data-link
                class="inline-flex items-center justify-center rounded-full border border-primary-100 px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-200 hover:text-primary-500"
              >
                Edit
              </a>
              <button
                type="button"
                data-post-action="delete"
                data-post-id="${S.id}"
                data-post-title="${xi(S.title??"")}"
                class="inline-flex items-center justify-center rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:text-red-500"
              >
                Delete
              </button>
            </td>
          </tr>
        `).join(""),r.querySelectorAll("[data-post-checkbox]").forEach(S=>{S.addEventListener("change",()=>{const k=Number(S.dataset.postId);S.checked?p.selected.add(k):p.selected.delete(k),_()})}),r.querySelectorAll('[data-post-action="delete"]').forEach(S=>{S.addEventListener("click",()=>{const k=Number(S.dataset.postId);if(!k)return;const $=S.dataset.postTitle??"konten ini";Ue({title:"Konfirmasi hapus",message:`Yakin ingin menghapus ${$}?`,confirmLabel:"Hapus",onConfirm:async()=>{try{await _f(t,k),ge({title:"Informasi",message:"Konten berhasil dihapus.",type:"success"}),await b()}catch(M){ge({title:"Informasi",message:M.message??"Gagal menghapus konten.",type:"error"})}}})})})}},L=()=>{n&&(n.textContent=`Memuat ${p.page} dari ${p.totalPages}`),s&&(s.textContent=`${p.total} items`),g&&(g.disabled=p.page<=1),w&&(w.disabled=p.page>=p.totalPages)},_=()=>{c&&(c.disabled=!p.selected.size,c.classList.toggle("hidden",!p.selected.size))};b()}function xi(t=""){return t.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function fg(t=""){return xi(t)}const mg=[{value:"draft",label:"Draft"},{value:"publish",label:"Publish"},{value:"pending",label:"Pending"}];function bo({params:t,path:e}){const a=e!=null&&e.includes("/dashboard/product/mitra")?"mitra":"anggota",n=(t!=null&&t.id?"edit":"new")==="new"?"Tambah produk":"Edit produk";return{html:`
      <section class="space-y-6" data-product-form-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk ${a==="mitra"?"Mitra":"Anggota"}</p>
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
                <label class="space-y-1 text-xs text-slate-500">
                  <span>Harga Mitra</span>
                  <input name="harga_mitra" type="number" step="0.01" data-product-harga-mitra class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </label>
                <label class="space-y-1 text-xs text-slate-500 ${a==="mitra"?"":"hidden"}" data-stok-block>
                  <span>Stok</span>
                  <input name="stok" type="number" data-product-stok class="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200" />
                </label>
                <label class="space-y-1 text-xs text-slate-500 ${a==="anggota"?"":"hidden"}" data-harga-kga-block>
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
                  ${mg.map(s=>`<option value="${s.value}">${s.label}</option>`).join("")}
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
    `,afterRender:({navigate:s})=>hg(a,t==null?void 0:t.id,s)}}function hg(t,e,a){const r=document.querySelector("[data-product-form-root]");if(!r)return;const n=r.querySelector("[data-product-form]"),s=r.querySelector("[data-product-name]"),o=r.querySelector("[data-product-slug]"),l=r.querySelector("[data-generate-slug]"),d=r.querySelector("[data-description-input]"),c=r.querySelector("[data-rich-editor]"),f=r.querySelectorAll("[data-rich-action]"),g=r.querySelector("[data-product-sku]"),w=r.querySelector("[data-product-harga-mitra]"),p=r.querySelector("[data-product-harga-kga]"),v=r.querySelector("[data-product-stok]"),b=r.querySelector("[data-product-status]"),A=r.querySelector("[data-product-publish-date]"),L=r.querySelector("[data-product-submit]"),_=r.querySelector("[data-category-list]"),S=r.querySelector("[data-category-new-input]"),k=r.querySelector("[data-category-new-button]"),$=r.querySelector("[data-category-spinner]"),M=r.querySelector("[data-category-button-text]"),H=r.querySelector("[data-thumbnail-preview]"),D=r.querySelector("[data-thumbnail-input]"),R=r.querySelector("[data-thumbnail-button]"),Y=Wo(),T=t==="mitra"?"product_mitra":"product",j={type:t,categories:[],selectedCategories:new Set,loading:!1,editorContent:""};!e&&b&&(b.value="publish");const O=ae=>{c&&(c.innerHTML=ae||"<p><br></p>",d.value=ae||"")},q=ae=>{if(H){if(!ae){H.innerHTML=`
        <div class="flex h-full flex-col items-center justify-center text-xs text-slate-400">
          <i class="ri-image-line text-2xl"></i>
          <p>Belum ada thumbnail</p>
        </div>
      `;return}H.innerHTML=`
      <img src="${ae}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />
    `}};c==null||c.addEventListener("input",()=>{d.value=c.innerHTML}),f.forEach(ae=>{ae.addEventListener("click",()=>{const ne=ae.dataset.richAction;document.execCommand(ne,!1,null),d.value=(c==null?void 0:c.innerHTML)??""})}),s==null||s.addEventListener("input",()=>{(o==null?void 0:o.dataset.userEdited)!=="true"&&(o.value=nu(s.value))}),o==null||o.addEventListener("input",()=>{o.dataset.userEdited=o.value.trim()?"true":"false"}),l==null||l.addEventListener("click",()=>{s&&(o.value=nu(s.value),o.dataset.userEdited="true")}),R==null||R.addEventListener("click",()=>{const ae=(D==null?void 0:D.value)??"";Y.open({type:"image",url:ae,onSelect:ne=>{D&&(D.value=ne.url),q(ne.url)}})}),k==null||k.addEventListener("click",async()=>{var ne;const ae=(ne=S==null?void 0:S.value)==null?void 0:ne.trim();if(!ae){ge({title:"Kategori",message:"Nama kategori wajib diisi.",type:"warning"});return}try{Z(!0),await Hd(T,{name:ae}),S.value="",await Q(),ge({title:"Kategori",message:"Kategori berhasil ditambahkan.",type:"success"})}catch(y){ge({title:"Kategori",message:y.message??"Gagal menambah kategori.",type:"error"})}finally{Z(!1)}});function Z(ae){k&&(ae?(k.setAttribute("disabled","disabled"),$==null||$.classList.remove("hidden"),M==null||M.classList.add("opacity-70")):(k.removeAttribute("disabled"),$==null||$.classList.add("hidden"),M==null||M.classList.remove("opacity-70")))}n==null||n.addEventListener("submit",async ae=>{ae.preventDefault(),await mt(L,async()=>{await se()})});async function se(){var ne,y,B;const ae={name:((ne=s==null?void 0:s.value)==null?void 0:ne.trim())??"",slug:((y=o==null?void 0:o.value)==null?void 0:y.trim())??"",description:(d==null?void 0:d.value)??"",sku:((B=g==null?void 0:g.value)==null?void 0:B.trim())??"",harga_mitra:Number((w==null?void 0:w.value)??0),harga_kga:Number((p==null?void 0:p.value)??0),stok:Number((v==null?void 0:v.value)??0),status:(b==null?void 0:b.value)??"draft",created_at:A!=null&&A.value?`${A.value} 00:00:00`:void 0,thumbnail:(D==null?void 0:D.value)??"",categories:Array.from(j.selectedCategories)};if(!ae.name){ge({title:"Form",message:"Nama produk wajib diisi.",type:"warning"});return}try{if(e)await vd(t,e,ae,"PUT"),ge({title:"Produk",message:"Produk berhasil diperbarui.",type:"success"});else if(await vd(t,null,ae,"POST"),ge({title:"Produk",message:"Produk berhasil dibuat.",type:"success"}),typeof a=="function"){a(`/dashboard/product/${t}`);return}}catch(W){ge({title:"Produk",message:W.message??"Gagal menyimpan produk.",type:"error"})}}async function ce(){if(e){j.loading=!0;try{const ae=await kf(t,e);s.value=ae.name,o.value=ae.slug,o.dataset.userEdited="true",g.value=ae.sku??"",w.value=ae.harga_mitra??"",p.value=ae.harga_kga??"",v.value=ae.stok??"",b.value=ae.status??"draft",A&&(A.value=ae.created_at?ae.created_at.split(" ")[0]:""),D.value=ae.thumbnail??"",q(ae.thumbnail),j.selectedCategories=new Set(ae.categories??[]),O(ae.description??""),pe()}catch(ae){ge({title:"Produk",message:ae.message??"Gagal memuat data.",type:"error"})}finally{j.loading=!1}}}async function Q(){try{const ae=await Vo(T,{per_page:50});j.categories=ae.items??[],pe()}catch(ae){_.innerHTML=`<p class="text-xs text-red-500">${ae.message??"Gagal memuat kategori."}</p>`}}function pe(){if(_){if(!j.categories.length){_.innerHTML='<p class="text-xs text-slate-500">Tidak ada kategori.</p>';return}_.innerHTML=j.categories.map(ae=>`
          <label class="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" value="${ae.id}" data-category-checkbox ${j.selectedCategories.has(ae.id)?"checked":""} class="h-4 w-4 rounded border border-slate-300 text-primary-600" />
            <span>${ae.name}</span>
          </label>
        `).join(""),_.querySelectorAll("[data-category-checkbox]").forEach(ae=>{ae.addEventListener("change",()=>{const ne=Number(ae.value);ae.checked?j.selectedCategories.add(ne):j.selectedCategories.delete(ne)})})}}A&&(A.value=new Date().toISOString().slice(0,10)),q(""),Q(),e&&ce()}function nu(t=""){return t.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}const gg=10;function bg(){return{html:`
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
    `,afterRender:()=>xg()}}function xg(){const t=document.querySelector("[data-product-kwarda-root]");if(!t)return;const e=t.querySelector("[data-kwarda-search]"),a=t.querySelector("[data-kwarda-search-button]"),r=t.querySelector("[data-kwarda-search-clear]"),n=t.querySelector("[data-kwarda-filter]"),s=t.querySelector("[data-kwarda-delete-all]"),o=t.querySelector("[data-kwarda-pagination]"),l=t.querySelector("[data-kwarda-page-info]"),d=t.querySelector("[data-kwarda-body]"),c=t.querySelector("[data-kwarda-select-all]"),f=t.querySelector("[data-kwarda-prev]"),g=t.querySelector("[data-kwarda-next]"),w=ue.getKwarda(),p={page:1,perPage:gg,search:"",filter:"all",totalPages:1,total:0,items:[],loading:!1,kwardaId:(w==null?void 0:w.id)??null,selected:new Set},v=yg(),b=async()=>{var k,$,M;p.loading=!0,A();try{console.log("load product kwarda",{page:p.page,per_page:p.perPage,search:p.search,filter:p.filter,kwarda_id:p.kwardaId});const H={page:p.page,per_page:p.perPage,search:p.search,filter:p.filter};p.kwardaId&&(H.kwarda_id=p.kwardaId);const D=await Lf(H);console.log("product kwarda response",D),p.items=D.items??[],p.total=((k=D.meta)==null?void 0:k.total)??0,p.page=(($=D.meta)==null?void 0:$.page)??p.page,p.totalPages=((M=D.meta)==null?void 0:M.total_pages)??1,p.selected.clear(),c&&(c.checked=!1),A(),_(),S()}catch(H){console.error("failed product kwarda load",H),d.innerHTML=`
        <tr>
          <td colspan="4" class="px-3 py-6 text-center text-sm text-red-500">${H.message??"Gagal memuat data."}</td>
        </tr>
      `}finally{p.loading=!1,A()}},A=()=>{if(d){if(p.loading){d.innerHTML=`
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
      `;return}d.innerHTML=p.items.map(k=>{const $=!!k.productKwardaId,M=k.harga?new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR"}).format(k.harga):"Belum ada harga",H=typeof k.stokAkhir=="number"?k.stokAkhir:"—";return`
            <tr class="border-t border-slate-100">
              <td class="px-3 py-3">
                <input
                  type="checkbox"
                  data-kwarda-checkbox
                  data-price-id="${$?k.productKwardaId:""}"
                  class="h-4 w-4 rounded border border-slate-200 text-primary-600"
                  ${$?"":"disabled"}
                  ${$&&p.selected.has(k.productKwardaId)?"checked":""}
                />
              </td>
              <td class="px-3 py-3">
                <div class="font-semibold text-slate-900">${k.name}</div>
                <p class="text-xs text-slate-400">/${k.slug}</p>
              </td>
              <td class="px-3 py-3 text-sm text-slate-600">${M}</td>
              <td class="px-3 py-3 text-sm text-slate-600">${H}</td>
              <td class="px-3 py-3 flex flex-wrap gap-2">
                <button data-kwarda-edit="${k.productId}" class="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300 hover:text-primary-500">
                  Edit Harga
                </button>
                ${$?`<button data-kwarda-delete="${k.productKwardaId}" class="inline-flex items-center rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300">
                        Hapus Harga
                      </button>`:""}
              </td>
            </tr>
          `}).join(""),d.querySelectorAll("[data-kwarda-checkbox]").forEach(k=>{k.addEventListener("change",()=>{const $=Number(k.dataset.priceId);$&&(k.checked?p.selected.add($):(p.selected.delete($),c&&(c.checked=!1)),_())})})}},L=()=>{var $;const k=!!(($=e==null?void 0:e.value)!=null&&$.trim());r==null||r.classList.toggle("hidden",!k)},_=()=>{if(!s)return;const k=p.selected.size>0;s.classList.toggle("hidden",!k),s.disabled=!k,k?s.classList.add("bg-red-500","text-white","border-transparent"):s.classList.remove("bg-red-500","text-white","border-transparent")},S=()=>{if(o){const k=p.total===0?0:(p.page-1)*p.perPage+1,$=Math.min(p.total,p.page*p.perPage);o.textContent=p.total?`Menampilkan ${k} - ${$} dari ${p.total}`:"Belum ada data."}l&&(l.textContent=`Halaman ${p.page} dari ${p.totalPages}`),f&&(f.disabled=p.page<=1),g&&(g.disabled=p.page>=p.totalPages)};f==null||f.addEventListener("click",async()=>{p.page<=1||(p.page-=1,await b())}),g==null||g.addEventListener("click",async()=>{p.page>=p.totalPages||(p.page+=1,await b())}),a==null||a.addEventListener("click",()=>{mt(a,async()=>{var k;p.search=((k=e==null?void 0:e.value)==null?void 0:k.trim())??"",p.page=1,await b()})}),r==null||r.addEventListener("click",async()=>{e&&(e.value="",p.search="",p.page=1,L(),await b())}),e==null||e.addEventListener("input",()=>{L()}),e==null||e.addEventListener("keydown",k=>{k.key==="Enter"&&(k.preventDefault(),a==null||a.click())}),n==null||n.addEventListener("change",()=>{p.filter=n.value,p.page=1,b()}),c==null||c.addEventListener("change",()=>{const k=c.checked;p.selected.clear(),k&&p.items.forEach($=>{$.productKwardaId&&p.selected.add($.productKwardaId)}),A(),_()}),s==null||s.addEventListener("click",()=>{p.selected.size&&Ue({title:"Konfirmasi hapus banyak",message:`Yakin ingin menghapus ${p.selected.size} harga?`,confirmLabel:"Hapus",onConfirm:async()=>{try{for(const k of[...p.selected])await Zc(k);ge({title:"Harga",message:"Harga berhasil dihapus.",type:"success"}),p.selected.clear(),await b()}catch(k){ge({title:"Harga",message:k.message??"Gagal menghapus.",type:"error"})}}})}),t.addEventListener("click",k=>{const $=k.target.closest("[data-kwarda-edit]"),M=k.target.closest("[data-kwarda-delete]");if($){k.preventDefault();const H=Number($.dataset.kwardaEdit),D=p.items.find(R=>R.productId===H);D&&v.open({...D,kwardaId:D.kwardaId??p.kwardaId});return}if(M){k.preventDefault();const H=Number(M.dataset.kwardaDelete);if(!H)return;Ue({title:"Konfirmasi hapus harga",message:"Yakin ingin menghapus entry harga ini?",confirmLabel:"Hapus",onConfirm:async()=>{try{await Zc(H),ge({title:"Harga",message:"Harga berhasil dihapus.",type:"success"}),await b()}catch(D){ge({title:"Harga",message:D.message??"Gagal menghapus.",type:"error"})}}})}}),v.onSave=async k=>{try{await K0(k),ge({title:"Harga",message:"Harga berhasil diperbarui.",type:"success"}),await b()}catch($){ge({title:"Harga",message:$.message??"Gagal memperbarui.",type:"error"})}},L(),b()}function yg(){const t=document.createElement("div");t.className="fixed inset-0 z-[250] hidden flex items-center justify-center bg-slate-900/70 px-4 py-6",t.innerHTML=`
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
  `,document.body.appendChild(t);const e=t.querySelectorAll("[data-price-modal-close]"),a=t.querySelector("[data-price-modal-cancel]"),r=t.querySelector("[data-price-modal-form]"),n=t.querySelector("[data-price-input]"),s=t.querySelector("[data-price-stock]");let o=null,l=null,d=null,c=null;const f=()=>{t.classList.add("hidden")},g=w=>{if(o=w.productKwardaId??null,l=w.productId??null,d=w.kwardaId??null,n&&(n.value=w.harga??""),s){const p=w.stokAkhir!=null?w.stokAkhir:"—";s.textContent=`Stok akhir: ${p}`}t.classList.remove("hidden")};return e.forEach(w=>w.addEventListener("click",f)),a==null||a.addEventListener("click",()=>{f()}),r==null||r.addEventListener("submit",w=>{if(w.preventDefault(),!l||!d){ge({title:"Harga",message:"Kwarda tidak dikenali.",type:"error"});return}f(),typeof c=="function"&&c({id:o,product_id:l,kwarda_id:d,harga:Number((n==null?void 0:n.value)??0)})}),{open:g,set onSave(w){c=w}}}const vg=10;function su({path:t}){const e=t!=null&&t.includes("/dashboard/product/mitra")?"mitra":"anggota",a=e==="mitra"?"Mitra":"Anggota";return{html:`
      <section class="space-y-6" data-product-list-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
          <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Produk ${a}</p>
              <h1 class="text-2xl font-semibold text-slate-900">Kelola katalog ${a}</h1>
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <a
                href="/dashboard/product/${e}/new"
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
    `,afterRender:()=>wg(e)}}function wg(t){const e=document.querySelector("[data-product-list-root]");if(!e)return;const a=t==="mitra"?"Mitra":"Anggota",r=e.querySelector("[data-product-table-body]"),n=e.querySelector("[data-product-pagination-info]"),s=e.querySelector("[data-product-page-label]"),o=e.querySelector("[data-product-search-input]"),l=e.querySelector("[data-product-search-button]"),d=e.querySelector("[data-product-search-clear]"),c=e.querySelector("[data-product-delete-all]"),f=e.querySelector("[data-product-select-all]"),g=e.querySelector("[data-product-prev]"),w=e.querySelector("[data-product-next]"),p={page:1,perPage:vg,search:"",totalPages:1,total:0,items:[],loading:!1,selected:new Set},v=()=>{var k;const S=!!((k=o==null?void 0:o.value)!=null&&k.trim());d==null||d.classList.toggle("hidden",!S)};l==null||l.addEventListener("click",()=>{mt(l,async()=>{var S;p.search=((S=o==null?void 0:o.value)==null?void 0:S.trim())??"",p.page=1,v(),await b()})}),d==null||d.addEventListener("click",async()=>{o&&(o.value="",p.search="",p.page=1,v(),await b())}),o==null||o.addEventListener("keydown",S=>{S.key==="Enter"&&(S.preventDefault(),l==null||l.click())}),o==null||o.addEventListener("input",()=>{v()}),c==null||c.addEventListener("click",()=>{p.selected.size&&Ue({title:"Konfirmasi hapus banyak",message:`Yakin ingin menghapus ${p.selected.size} produk?`,confirmLabel:"Hapus",onConfirm:async()=>{try{await O0(t,Array.from(p.selected)),ge({title:"Produk",message:"Produk berhasil dihapus.",type:"success"}),p.selected.clear(),await b()}catch(S){ge({title:"Produk",message:S.message??"Gagal menghapus.",type:"error"})}}})}),f==null||f.addEventListener("change",()=>{const S=f.checked;p.selected.clear(),S&&p.items.forEach(k=>p.selected.add(k.id)),A(),_()}),g==null||g.addEventListener("click",async()=>{p.page<=1||(p.page-=1,await b())}),w==null||w.addEventListener("click",async()=>{p.page>=p.totalPages||(p.page+=1,await b())}),e.addEventListener("click",async S=>{const k=S.target.closest("[data-product-action]");if(!k)return;S.preventDefault();const $=k.dataset.productAction,M=k.dataset.productId;M&&$==="delete"&&Ue({title:"Konfirmasi hapus",message:"Yakin ingin menghapus produk ini?",confirmLabel:"Hapus",onConfirm:async()=>{try{await Sf(t,M),p.selected.delete(Number(M)),ge({title:"Produk",message:"Produk berhasil dihapus.",type:"success"}),await b()}catch(H){ge({title:"Produk",message:H.message??"Gagal menghapus.",type:"error"})}}})});const b=async()=>{var S,k,$;p.loading=!0,A();try{const M=await wf(t,{page:p.page,per_page:p.perPage,search:p.search});p.items=M.items??[],p.totalPages=((S=M.meta)==null?void 0:S.total_pages)??1,p.total=((k=M.meta)==null?void 0:k.total)??0,p.page=(($=M.meta)==null?void 0:$.page)??p.page,p.selected.clear(),p.loading=!1,A(),L(),_(),f&&(f.checked=!1)}catch(M){p.loading=!1,r.innerHTML=`
        <tr>
          <td colspan="4" class="px-3 py-6 text-center text-sm text-red-500">${M.message??"Gagal memuat data."}</td>
        </tr>
      `}finally{p.loading=!1}},A=()=>{if(r){if(p.loading){r.innerHTML=`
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
      `;return}r.innerHTML=p.items.map(S=>`
          <tr class="border-t border-slate-100">
            <td class="px-3 py-3">
              <input type="checkbox" class="h-4 w-4 rounded border border-slate-200 text-primary-600" data-product-row-checkbox data-product-id="${S.id}" ${p.selected.has(S.id)?"checked":""} />
            </td>
            <td class="px-3 py-3">
              <div class="flex flex-col gap-1">
                <a href="/dashboard/product/${S.slug}" data-link target="_blank" rel="noreferrer" class="font-semibold text-slate-900 transition hover:text-primary-600">${S.name}</a>
                <p class="text-xs text-slate-400">SKU ${S.sku||"-"}</p>
                <div class="flex flex-wrap gap-2 text-xs text-slate-500 lg:hidden">
                  <a
                    class="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1 font-semibold text-primary-600 transition hover:border-primary-300 hover:text-primary-500"
                    href="/dashboard/product/${t}/edit/${S.id}"
                    data-link
                  >
                    Edit
                  </a>
                  <button
                    data-product-action="delete"
                    data-product-id="${S.id}"
                    class="inline-flex items-center rounded-full border border-red-200 bg-white px-3 py-1 font-semibold text-red-600 transition hover:border-red-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </td>
            <td class="px-3 py-3 text-xs text-slate-500 hidden lg:table-cell">${S.created_by_name}</td>
            <td class="px-3 py-3 hidden lg:table-cell flex flex-wrap gap-2">
              <a
                class="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300 hover:text-primary-500"
                href="/dashboard/product/${t}/edit/${S.id}"
                data-link
              >
                Edit
              </a>
              <button
                data-product-action="delete"
                data-product-id="${S.id}"
                class="inline-flex items-center rounded-full border border-red-200 bg-white px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300"
              >
                Delete
              </button>
            </td>
          </tr>
        `).join(""),r.querySelectorAll("[data-product-row-checkbox]").forEach(S=>{S.addEventListener("change",()=>{const k=Number(S.dataset.productId);S.checked?p.selected.add(k):(p.selected.delete(k),f&&(f.checked=!1)),_()})})}},L=()=>{if(n){const S=p.total===0?0:(p.page-1)*p.perPage+1,k=Math.min(p.total,p.page*p.perPage);n.textContent=p.total?`Menampilkan ${S} - ${k} dari ${p.total}`:""}s&&(s.textContent=`Halaman ${p.page} dari ${p.totalPages}`),g&&(g.disabled=p.page<=1),w&&(w.disabled=p.page>=p.totalPages)},_=()=>{if(!c)return;const S=p.selected.size>0;c.classList.toggle("hidden",!S),c.disabled=!S,S?c.classList.add("bg-red-500","text-white","border-transparent"):c.classList.remove("bg-red-500","text-white","border-transparent")};v(),b()}const kg=10,Sg=t=>{if(!t)return"-";try{return new Date(t).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})}catch{return t}};function Lg(){return{html:`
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
    `,afterRender(){var w,p;const t=document.querySelector("[data-mitra-stock-root]");if(!t)return;const e={search:t.querySelector("[data-mitra-search]"),searchClear:t.querySelector("[data-mitra-search-clear]"),searchButton:t.querySelector("[data-mitra-search-button]"),filter:t.querySelector("[data-mitra-filter]"),body:t.querySelector("[data-mitra-body]"),pagination:t.querySelector("[data-mitra-pagination]"),pageInfo:t.querySelector("[data-mitra-page-info]"),pagePrev:t.querySelector('[data-mitra-page="prev"]'),pageNext:t.querySelector('[data-mitra-page="next"]')},a={page:1,search:"",filter:"all",loading:!1,items:[],meta:{page:1,total_pages:1,total:0}},r=()=>{var b,A;if(!e.searchClear)return;const v=!!((A=(b=e.search)==null?void 0:b.value)!=null&&A.trim());e.searchClear.classList.toggle("hidden",!v)},n=()=>{const{page:v,total_pages:b=1,total:A=0}=a.meta||{};e.pageInfo&&(e.pageInfo.textContent=`Halaman ${v??1} dari ${b??1}`),e.pagePrev&&(e.pagePrev.disabled=(v??1)<=1||a.loading),e.pageNext&&(e.pageNext.disabled=(v??1)>=(b??1)||a.loading)},s=()=>{const v=`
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
        `;e.body.innerHTML=v.repeat(3)},o=()=>{e.body.innerHTML=`
          <tr>
            <td colspan="3" class="px-3 py-8 text-center text-slate-500">Belum ada produk yang dapat diubah stoknya.</td>
          </tr>
        `},l=()=>{if(!a.items.length){o();return}e.body.innerHTML=a.items.map(v=>{const b=Number.isFinite(v.stock)?v.stock:0;return`
              <tr class="border-t border-slate-100" data-mitra-row data-product-id="${v.productId}" data-entry-id="${v.productMitraId??""}">
                <td class="px-3 py-3 align-top">
                  <p class="font-semibold text-slate-900">${v.name??"-"}</p>
                  <p class="text-xs text-slate-500">${v.slug??""}</p>
                </td>
                <td class="px-3 py-3 text-center align-middle text-sm font-semibold text-slate-800" data-mitra-stock>${b}</td>
                <td class="px-3 py-3 align-middle text-sm text-slate-600" data-mitra-updated>${Sg(v.updatedAt)}</td>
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
            `}).join("")},d=async()=>{a.loading=!0,s();try{const v={page:a.page,per_page:kg,search:a.search||void 0,filter:a.filter!=="all"?a.filter:void 0};console.info("[mitra-stock] load",v);const b=await Od(v);console.info("[mitra-stock] result",b),a.items=b.items??[],a.meta=b.meta??{page:1,total_pages:1,total:0},l(),n()}catch(v){console.error("[mitra-stock] load failed",v),o(),ge({type:"error",title:"Gagal memuat",message:v.message??"Gagal memuat stok produk."})}finally{a.loading=!1,n()}},c=()=>{var v,b;a.search=((b=(v=e.search)==null?void 0:v.value)==null?void 0:b.trim())??"",a.page=1,d(),r()},f=v=>{v&&(v.classList.add("opacity-0","translate-y-2"),setTimeout(()=>v.remove(),160))},g=v=>{var H,D;if(!v)return;const b=Number(v.dataset.productId),A=v.dataset.entryId?Number(v.dataset.entryId):void 0,L=((H=v.querySelector("p.font-semibold"))==null?void 0:H.textContent)??"Produk",_=Number.parseInt(((D=v.querySelector("[data-mitra-stock]"))==null?void 0:D.textContent)??"0",10)||0,S=document.createElement("div");S.className="fixed inset-0 z-[140] flex items-center justify-center bg-slate-900/40 px-4 py-6 backdrop-blur transition opacity-0 translate-y-2",S.innerHTML=`
          <div class="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5">
            <div class="flex items-center justify-between px-6 pt-6">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wide text-primary-600">Ubah stok</p>
                <h3 class="text-lg font-semibold text-slate-900">${L}</h3>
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
                value="${_}"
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
        `;const k=S.querySelector("[data-mitra-modal-input]"),$=S.querySelector("[data-mitra-modal-save]"),M=()=>f(S);S.querySelectorAll("[data-mitra-modal-close]").forEach(R=>R.addEventListener("click",M)),S.addEventListener("click",R=>{R.target===S&&M()}),$==null||$.addEventListener("click",()=>{const R=(k==null?void 0:k.value)??"0",Y=Number.parseInt(R,10),T=Number.isFinite(Y)&&Y>0?Y:0;if(!b){ge({type:"error",title:"Gagal",message:"Produk tidak valid."});return}mt($,async()=>{try{const j=await G0({id:A,product_id:b,stok:T});console.info("[mitra-stock] saved",j),v.dataset.entryId=(j==null?void 0:j.productMitraId)??(j==null?void 0:j.id)??A??"";const O=a.items.findIndex(Z=>Z.productId===b),q=(j==null?void 0:j.updatedAt)??new Date().toISOString();O>=0&&(a.items[O]={...a.items[O],stock:Number.isFinite(j==null?void 0:j.stock)?j.stock:T,productMitraId:(j==null?void 0:j.productMitraId)??(j==null?void 0:j.id)??a.items[O].productMitraId,updatedAt:q}),l(),ge({type:"success",title:"Stok tersimpan",message:"Perubahan stok berhasil disimpan."}),M()}catch(j){console.error("[mitra-stock] save failed",j),ge({type:"error",title:"Gagal menyimpan",message:j.message??"Gagal menyimpan stok."})}})}),document.body.appendChild(S),requestAnimationFrame(()=>S.classList.remove("opacity-0","translate-y-2"))};console.info("[mitra-stock] init"),t.addEventListener("click",v=>{var S;if(v.target.closest("[data-mitra-search-button]")){v.preventDefault(),c();return}if(v.target.closest("[data-mitra-search-clear]")&&e.search){e.search.value="",r(),c();return}const L=v.target.closest("[data-mitra-page]");if(L&&!a.loading){const k=L.dataset.mitraPage,$=((S=a.meta)==null?void 0:S.total_pages)??1,M=k==="prev"?Math.max(1,a.page-1):Math.min($,a.page+1);M!==a.page&&(a.page=M,d());return}const _=v.target.closest("[data-mitra-stock-open]");if(_){v.preventDefault();const k=_.closest("[data-mitra-row]");g(k)}}),t.addEventListener("change",v=>{const b=v.target.closest("[data-mitra-filter]");b&&(a.filter=b.value,a.page=1,d())}),(w=e.search)==null||w.addEventListener("input",r),(p=e.search)==null||p.addEventListener("keypress",v=>{v.key==="Enter"&&(v.preventDefault(),c())}),r(),d()}}}function Ag(){return{html:`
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
            ${iu()}
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-600" data-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const t=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member").toLowerCase();if(!["admin_kga","super_admin"].includes(t)){const g=document.querySelector("[data-stock-shell]");g&&(g.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}const e=document.querySelector("[data-table-container]"),a=document.querySelector("[data-pagination]"),r=document.querySelector("[data-search-form]"),n=document.querySelector("[data-search-input]"),s={items:[],meta:null,page:1,perPage:10,search:""};async function o(){e&&(e.innerHTML=iu());try{const g=await wf("mitra",{page:s.page,per_page:s.perPage,search:s.search});s.items=Array.isArray(g.items)?g.items:[],s.meta=g.meta??null,l(),d()}catch(g){console.error("[manajemen-stok-kga] load failed",g),e&&(e.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat data.</div>'),ge({title:"Gagal",message:(g==null?void 0:g.message)??"Tidak dapat memuat produk.",type:"error"})}}function l(){if(!e)return;if(!s.items.length){e.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada produk.</div>';return}const g=`
          <div class="hidden md:grid grid-cols-[2fr,1fr,120px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama</span>
            <span class="text-right">Stok</span>
            <span class="text-right">Aksi</span>
          </div>
        `,w=s.items.map(p=>{const v=p.name??"-",b=p.stok??0;return`
              <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[2fr,1fr,120px] md:items-center">
                <div>
                  <p class="font-semibold text-slate-900">${v}</p>
                  <p class="text-xs text-slate-500">${p.slug??""}</p>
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
                    data-name="${v}"
                    data-stok="${b}"
                  >
                    Update Stok
                  </button>
                </div>
              </div>
            `}).join("");e.innerHTML=g+'<div class="space-y-3">'+w+"</div>",e.querySelectorAll('[data-action="edit-stock"]').forEach(p=>{p.addEventListener("click",()=>{const v=p.getAttribute("data-id"),b=p.getAttribute("data-name")??"",A=Number(p.getAttribute("data-stok")??"0");c({productId:v,productName:b,productStok:A})})})}function d(){if(!a)return;const g=s.meta;if(!g){a.innerHTML="";return}const w=g.page??s.page,p=g.total_pages??1,v=g.total??0,b=w>1?w-1:null,A=w<p?w+1:null;a.innerHTML=`
          <div class="flex items-center gap-2">
            <button ${b?"":"disabled"} data-page="${b??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Prev</button>
            <span>Hal ${w} / ${p} · ${v} data</span>
            <button ${A?"":"disabled"} data-page="${A??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Next</button>
          </div>
        `}function c({productId:g,productName:w,productStok:p}){Ue({title:"Update Stok",message:`
            <div class="space-y-3 text-sm text-slate-700">
              <p class="font-semibold text-slate-900">${w}</p>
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
          `,confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const v=document.querySelector("#modal-root"),b=v==null?void 0:v.querySelector("[data-modal-stok]"),A=Number.parseInt((b==null?void 0:b.value)??"0",10);if(!Number.isFinite(A)||A<0){ge({title:"Perhatian",message:"Stok tidak valid.",type:"warning"});return}const L=v==null?void 0:v.querySelector("[data-modal-confirm]");await _g(L,async()=>{await f(g,A),await o()})}})}async function f(g,w){try{const p=await kf("mitra",g),v={name:p.name,slug:p.slug,type:p.type??"mitra",sku:p.sku,description:p.description,thumbnail:p.thumbnail,harga_mitra:p.harga_mitra??p.hargaMitra??0,harga_kga:p.harga_kga??p.hargaKga??0,stok:w};await vd("mitra",g,v,"PUT"),ge({title:"Berhasil",message:"Stok diperbarui.",type:"success"})}catch(p){throw console.error("[manajemen-stok-kga] update stok gagal",p),ge({title:"Gagal",message:(p==null?void 0:p.message)??"Tidak dapat memperbarui stok.",type:"error"}),p}}a==null||a.addEventListener("click",g=>{const w=g.target.closest("[data-page]");if(!w||!w.dataset.page)return;const p=Number(w.dataset.page);Number.isFinite(p)&&p>0&&p!==s.page&&(s.page=p,o())}),r==null||r.addEventListener("submit",g=>{g.preventDefault(),s.search=(n==null?void 0:n.value.trim())??"",s.page=1,o()}),await o()}}}function iu(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}async function _g(t,e){if(!t){await e();return}const a=t.innerHTML;t.setAttribute("disabled","disabled"),t.innerHTML='<span class="loader mr-2 h-4 w-4"></span>Memproses...';try{await e()}finally{t.innerHTML=a,t.removeAttribute("disabled")}}const ou={success:"border-emerald-200 bg-emerald-50 text-emerald-700",warning:"border-amber-200 bg-amber-50 text-amber-700",danger:"border-red-200 bg-red-50 text-red-700",info:"border-primary-200 bg-primary-50 text-primary-700",neutral:"border-slate-200 bg-slate-50 text-slate-600",muted:"border-slate-200 bg-slate-100 text-slate-500"};function Ia(t,e="neutral"){let a=t;if(typeof t=="number")switch(t){case 0:a="Belum Aktif";break;case 1:a="Aktif";break;case 2:a="Suspend";break;default:a=t}return`<span class="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${ou[e]??ou.neutral}">${a}</span>`}function Dr(t=3,e="h-6 rounded-2xl"){return Array.from({length:t}).map(()=>`<div class="skeleton ${e}"></div>`).join("")}function lr(t){return`
    <div class="rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-8 text-center text-sm text-slate-500">
      <p class="font-semibold text-slate-700">${t??"Belum ada data."}</p>
    </div>
  `}function Ma(t=""){let e=t;if(typeof t=="number"){if(t===0)return"muted";switch(t){case 1:e="aktif";break;case 2:e="suspend";break;default:e=t.toString()}}const a=e.toLowerCase();return a.includes("aktif")||a.includes("selesai")?"success":a.includes("menunggu")||a.includes("butuh")||a.includes("perlu")||a.includes("belum_verifikasi")?"warning":a.includes("suspend")||a.includes("risk")||a.includes("bidding")?"danger":a.includes("draft")||a.includes("onboarding")?"neutral":"info"}function Pg({params:t}){const e=(t==null?void 0:t.taxonomy)??"informasi",a=$g(e),r=(t==null?void 0:t.id)??null;return{html:`
      <section class="space-y-6" data-taxonomy-detail-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Taxonomy / ${a}</p>
              <h1 class="text-2xl font-semibold text-slate-900">Edit "${a}"</h1>
              <p class="text-sm text-slate-500">Perbarui nama, slug, deskripsi, dan relasi parent.</p>
            </div>
            <a
              href="/taxonomy/${e}"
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
            ${Dr(4,"h-6")}
          </div>
        </div>
      </section>
    `,afterRender:()=>Ng(e,r)}}async function Ng(t,e){const a=document.querySelector("[data-taxonomy-detail-root]"),r=a==null?void 0:a.querySelector("[data-taxonomy-detail-body]");if(r){if(!e){r.innerHTML=lr("ID taxonomy tidak valid.");return}r.innerHTML=Dr(4,"h-6");try{let L=function(S){f&&(S?(f.setAttribute("disabled","disabled"),f.setAttribute("aria-busy","true"),g==null||g.classList.remove("hidden"),w==null||w.classList.add("opacity-70")):(f.removeAttribute("disabled"),f.removeAttribute("aria-busy"),g==null||g.classList.add("hidden"),w==null||w.classList.remove("opacity-70")))},_=function(S){if(p){if(!S){p.innerHTML=`
          <div class="flex h-full flex-col items-center justify-center gap-1">
            <i class="ri-image-line text-lg"></i>
            <p>Belum ada thumbnail</p>
          </div>
        `;return}p.innerHTML=`<img src="${mi(S)}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />`}};const[n,s]=await Promise.all([eg(t,e),Vo(t,{page:1,per_page:100})]);if(!n)throw new Error("Detail taxonomy tidak ditemukan.");r.innerHTML=`
      <form class="space-y-6" data-taxonomy-detail-form>
        <div class="grid gap-4 md:grid-cols-2">
          <article class="rounded-2xl border border-slate-100 p-4 text-sm">
            <p class="text-xs uppercase tracking-wide text-slate-400">ID</p>
            <p class="text-lg font-semibold text-slate-900">#${n.id}</p>
            <p class="text-xs text-slate-500">Slug saat ini: /${t}/${n.slug}</p>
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
              value="${mi(n.name??"")}"
              class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </label>
          <label class="space-y-2 text-sm text-slate-700">
            <span>Slug</span>
            <input
              name="slug"
              type="text"
              autocomplete="off"
              value="${mi(n.slug??"")}"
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
            >${mi(n.description??"")}</textarea>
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
              value="${mi(n.thumbnail??"")}"
            />
            <button
              type="button"
              data-taxonomy-detail-thumbnail-button
              class="w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-600"
            >
              Ubah thumbnail
            </button>
          </label>
          <input type="hidden" name="parent" data-taxonomy-detail-parent value="0" />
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
            href="/taxonomy/${t}"
            data-link
            class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-700"
          >
            Batal
          </a>
        </div>
      </form>
    `;const o=r.querySelector("[data-taxonomy-detail-form]"),l=o==null?void 0:o.querySelector('input[name="name"]'),d=o==null?void 0:o.querySelector('input[name="slug"]'),c=o==null?void 0:o.querySelector('textarea[name="description"]'),f=o==null?void 0:o.querySelector("[data-taxonomy-detail-submit]"),g=f==null?void 0:f.querySelector("[data-taxonomy-detail-spinner]"),w=f==null?void 0:f.querySelector("[data-taxonomy-detail-button-text]"),p=o==null?void 0:o.querySelector("[data-taxonomy-detail-thumbnail-preview]"),v=o==null?void 0:o.querySelector("[data-taxonomy-detail-thumbnail-input]"),b=o==null?void 0:o.querySelector("[data-taxonomy-detail-thumbnail-button]"),A=Wo();d==null||d.setAttribute("data-manually-edited","true"),l==null||l.addEventListener("input",()=>{(d==null?void 0:d.getAttribute("data-manually-edited"))!=="true"&&d&&(d.value=Tg(l.value))}),d==null||d.addEventListener("input",()=>{d.setAttribute("data-manually-edited","true")}),b==null||b.addEventListener("click",()=>{const S=(v==null?void 0:v.value)??"";A.open({type:"image",url:S,onSelect:k=>{v&&(v.value=k.url),_(k.url)}})}),_(n.thumbnail??""),o==null||o.addEventListener("submit",async S=>{var $,M,H;if(S.preventDefault(),!f)return;const k={name:(($=l==null?void 0:l.value)==null?void 0:$.trim())??"",slug:((M=d==null?void 0:d.value)==null?void 0:M.trim())??"",description:((H=c==null?void 0:c.value)==null?void 0:H.trim())??"",parent:0,thumbnail:(v==null?void 0:v.value)??""};if(!k.name){ge({title:"Form",message:"Nama taxonomy wajib diisi.",type:"warning"});return}L(!0);try{await Af(t,n.id,k),ge({title:"Taxonomy",message:"Taxonomy berhasil diperbarui.",type:"success"}),d==null||d.setAttribute("data-manually-edited","true")}catch(D){ge({title:"Taxonomy",message:D.message??"Gagal menyimpan perubahan.",type:"error"})}finally{L(!1)}})}catch(n){r.innerHTML=lr(n.message??"Detail taxonomy tidak dapat dimuat.")}}}function mi(t=""){return t.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $g(t){return t.toString().replace(/[-_]+/g," ").replace(/\b\w/g,e=>e.toUpperCase()).trim()}function Tg(t=""){return t.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function Fl({params:t}){const e=(t==null?void 0:t.taxonomy)??"informasi",a=yi(e);return{html:`
      <section class="space-y-6" data-taxonomy-root>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">Taxonomy</p>
              <h1 class="text-2xl font-semibold text-slate-900">${a}</h1>
              <p class="text-sm text-slate-500"></p>
            </div>
            <a
              href="/taxonomy/${e}"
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
              <input type="hidden" data-taxonomy-parent value="0" />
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
                ${Dr(3,"h-24")}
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
    `,afterRender:()=>Eg(e)}}function Eg(t){const e=document.querySelector("[data-taxonomy-root]");if(!e)return;const a=e.querySelector("[data-taxonomy-form]"),r=e.querySelector("[data-taxonomy-name]"),n=e.querySelector("[data-taxonomy-slug]"),s=e.querySelector("[data-taxonomy-description]"),o=e.querySelector("[data-taxonomy-submit]"),l=o==null?void 0:o.querySelector("[data-taxonomy-submit-spinner]"),d=o==null?void 0:o.querySelector("[data-taxonomy-submit-button-text]"),c=e.querySelector("[data-taxonomy-reset]"),f=e.querySelector("[data-taxonomy-form-title]"),g=e.querySelector("[data-taxonomy-items]"),w=e.querySelector("[data-taxonomy-search-input]"),p=e.querySelector("[data-taxonomy-search-button]"),v=e.querySelector("[data-taxonomy-prev]"),b=e.querySelector("[data-taxonomy-next]"),A=e.querySelector("[data-taxonomy-page-info]"),L=Wo(),_=e.querySelector("[data-taxonomy-thumbnail-preview]"),S=e.querySelector("[data-taxonomy-thumbnail-input]"),k=e.querySelector("[data-taxonomy-thumbnail-button]"),$={taxonomy:t,page:1,perPage:6,search:"",totalPages:1,editing:null,items:[],loading:!1};r==null||r.addEventListener("input",()=>{n.dataset.manuallyEdited!=="true"&&(n.value=jg(r.value))}),n==null||n.addEventListener("input",()=>{n.dataset.manuallyEdited="true"}),k==null||k.addEventListener("click",()=>{const q=(S==null?void 0:S.value)??"";L.open({type:"image",url:q,onSelect:Z=>{S&&(S.value=Z.url),O(Z.url)}})}),a==null||a.addEventListener("submit",async q=>{q.preventDefault(),await H()}),c==null||c.addEventListener("click",D),p==null||p.addEventListener("click",()=>{var q;$.search=((q=w==null?void 0:w.value)==null?void 0:q.trim())??"",$.page=1,Y()}),w==null||w.addEventListener("keydown",q=>{q.key==="Enter"&&(q.preventDefault(),p==null||p.click())}),v==null||v.addEventListener("click",()=>{$.page<=1||($.page-=1,Y())}),b==null||b.addEventListener("click",()=>{$.page>=$.totalPages||($.page+=1,Y())}),e.addEventListener("click",async q=>{const Z=q.target.closest("[data-taxonomy-action]");if(!Z)return;q.preventDefault();const se=Z.dataset.taxonomyAction,ce=Z.dataset.taxonomyId;if(ce){if(se==="edit"){const Q=$.items.find(pe=>String(pe.id)===String(ce));Q&&($.editing=Q,R(Q));return}se==="delete"&&Ue({title:"Konfirmasi hapus",message:"Yakin ingin menghapus taxonomy ini?",confirmLabel:"Hapus",cancelLabel:"Batal",onConfirm:async()=>{try{await tg(t,ce),ge({title:"Taxonomy",message:"Item berhasil dihapus.",type:"success"}),$.page=1,D(),await Y()}catch(Q){ge({title:"Taxonomy",message:Q.message??"Gagal menghapus item.",type:"error"})}}})}}),D(),Y();function M(q){o&&(q?(o.setAttribute("disabled","disabled"),o.setAttribute("aria-busy","true"),l==null||l.classList.remove("hidden"),d==null||d.classList.add("opacity-70")):(o.removeAttribute("disabled"),o.removeAttribute("aria-busy"),l==null||l.classList.add("hidden"),d==null||d.classList.remove("opacity-70")))}async function H(){var Q,pe,ae;const q=((Q=r==null?void 0:r.value)==null?void 0:Q.trim())??"",Z=((pe=n==null?void 0:n.value)==null?void 0:pe.trim())??"",se=((ae=s==null?void 0:s.value)==null?void 0:ae.trim())??"";if(!q){ge({title:"Form",message:"Nama taxonomy wajib diisi.",type:"warning"});return}const ce={name:q,slug:Z,description:se,parent:0,thumbnail:(S==null?void 0:S.value)??""};M(!0);try{$.editing?(await Af(t,$.editing.id,ce),ge({title:"Taxonomy",message:"Taxonomy berhasil diperbarui.",type:"success"})):(await Hd(t,ce),ge({title:"Taxonomy",message:"Taxonomy berhasil ditambahkan.",type:"success"})),D(),$.page=1,await Y()}catch(ne){ge({title:"Taxonomy",message:ne.message??"Gagal menyimpan taxonomy.",type:"error"})}finally{M(!1)}}function D(){$.editing=null,a==null||a.reset(),n.dataset.manuallyEdited="false",S&&(S.value=""),O(""),f.textContent=`Tambah ${yi(t)}`,d&&(d.textContent=`Tambah ${yi(t)}`)}function R(q){r.value=q.name,n.value=q.slug,n.dataset.manuallyEdited="true",s.value=q.description??"",S&&(S.value=q.thumbnail??""),O(q.thumbnail??""),f.textContent=`Perbarui ${yi(t)}`,d&&(d.textContent=`Perbarui ${yi(t)}`)}async function Y(){var q,Z;$.loading=!0,T();try{const se=await Vo(t,{page:$.page,per_page:$.perPage,search:$.search});$.items=se.items??[],$.totalPages=((q=se.meta)==null?void 0:q.total_pages)??1,$.page=((Z=se.meta)==null?void 0:Z.page)??$.page,$.loading=!1,T(),j()}catch(se){$.loading=!1,g.innerHTML=lr(se.message??"Gagal memuat taxonomy.")}finally{$.loading=!1}}function T(){if(g){if($.loading){g.innerHTML=Dr(3,"h-24");return}if(!$.items.length){const q=$.search?`Tidak ada taxonomy yang cocok dengan "${$.search}".`:"Belum ada taxonomy yang tersedia.";g.innerHTML=lr(q);return}g.innerHTML=$.items.map(q=>`
          <article class="flex flex-col gap-3 rounded-2xl border border-slate-100 p-4 transition hover:border-primary-200">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="flex items-start gap-3">
                <div class="h-12 w-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  ${q.thumbnail?`<img src="${lu(q.thumbnail)}" alt="Thumbnail ${lu(q.name??"")}" class="h-full w-full object-cover" loading="lazy" />`:'<div class="flex h-full flex-col items-center justify-center text-[10px] text-slate-400"><i class="ri-image-line text-base"></i><span>Belum ada</span></div>'}
                </div>
                <div>
                  <p class="text-base font-semibold text-slate-900 line-clamp-2">${$o(q.name??"")}</p>
                  <p class="text-xs text-slate-500">/${t}/${$o(q.slug??"")}</p>
                </div>
              </div>
            </div>
            
            <p class="text-sm text-slate-600">${q.description??"Tidak ada deskripsi."}</p>
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                data-taxonomy-action="edit"
                data-taxonomy-id="${q.id}"
                class="rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-300 hover:text-primary-600"
              >
                Edit
              </button>
              <button
                type="button"
                data-taxonomy-action="delete"
                data-taxonomy-id="${q.id}"
                class="rounded-2xl border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 transition hover:border-red-300"
              >
                Hapus
              </button>
              <a
                href="/taxonomy/${t}/${q.id}"
                data-link
                class="rounded-2xl border border-primary-100 px-3 py-1 text-xs font-semibold text-primary-600 transition hover:border-primary-300"
                aria-label="Edit taxonomy ${q.name}"
              >
                Edit
              </a>
            </div>
          </article>
        `).join("")}}function j(){A&&(A.textContent=`Halaman ${$.page} dari ${$.totalPages}`),v&&(v.disabled=$.page<=1),b&&(b.disabled=$.page>=$.totalPages)}function O(q){if(_){if(!q){_.innerHTML=`
        <div class="flex h-full flex-col items-center justify-center gap-1">
          <i class="ri-image-line text-lg"></i>
          <p>Belum ada thumbnail</p>
        </div>
      `;return}_.innerHTML=`<img src="${$o(q)}" alt="Thumbnail" class="h-full w-full object-cover rounded-2xl" loading="lazy" />`}}}function yi(t){const e=(t==null?void 0:t.toString())??"",a=Ch(`/taxonomy/${e}`);return a||e.replace(/[-_]+/g," ").replace(/\b\w/g,r=>r.toUpperCase()).trim()}function jg(t=""){return t.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")}function $o(t=""){return t.toString().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function lu(t=""){return $o(t)}function un(t=600){return new Promise(e=>setTimeout(e,t))}async function Cg(t,e={}){return console.log(`[rest/kga] ${t}`,e),await un(700),{success:!0,action:t,timestamp:new Date().toISOString()}}async function Pf(t,e="GET",a=null){const r=`/user/${t}`,n={method:e};a&&(e==="POST"||e==="PUT")&&(n.body=JSON.stringify(a));try{console.log(`[rest/kga] API call to ${e} ${r}`,{payload:a}),await un(700);const{response:s,payload:o}=await Te(r,n);if(!s.ok)throw new Error((o==null?void 0:o.message)??`HTTP error! status: ${s.status}`);if((o==null?void 0:o.status)!=="success")throw new Error((o==null?void 0:o.message)||"Gagal memproses permintaan user");return console.log("[rest/kga] API response:",o),o}catch(s){return s instanceof SyntaxError&&s.message.includes("JSON")?(console.error(`[rest/kga] Invalid JSON response from ${e} ${r}`,s),{status:"error",message:"Server returned invalid JSON response"}):(console.error(`[rest/kga] Network or other error calling ${e} ${r}`,s),(s.isAuthError||s.message&&s.message.includes("Akses tidak sah"))&&(ue.logout(),window.location.hash="/login"),{status:"error",message:s.message||"Network error occurred"})}}function qg(t){return Cg("user-action",t)}async function Ig(t,e){const a=`/user/${t}/${e}/activate`,r={type:t,id:e};try{console.log(`[rest/kga] Activating user ${e} of type ${t}`),await un(700);const{response:n,payload:s}=await Te(a,{method:"POST",body:JSON.stringify(r)});if(!n.ok)throw new Error((s==null?void 0:s.message)??`HTTP error! status: ${n.status}`);if((s==null?void 0:s.status)!=="success")throw new Error((s==null?void 0:s.message)||"Gagal memproses permintaan aktivasi");return console.log("[rest/kga] User activation successful:",s),s}catch(n){return n instanceof SyntaxError&&n.message.includes("JSON")?(console.error("[rest/kga] Invalid JSON response from activation request",n),{status:"error",message:"Server returned invalid JSON response"}):(console.error("[rest/kga] Network or other error calling activation endpoint",n),(n.isAuthError||n.message&&n.message.includes("Akses tidak sah"))&&(ue.logout(),window.location.hash="/login"),{status:"error",message:n.message||"Network error occurred"})}}async function Mg(t,e){const a=`/user/${t}/${e}/suspend`,r={type:t,id:e};try{console.log(`[rest/kga] Suspending user ${e} of type ${t}`),await un(700);const{response:n,payload:s}=await Te(a,{method:"POST",body:JSON.stringify(r)});if(!n.ok)throw new Error((s==null?void 0:s.message)??`HTTP error! status: ${n.status}`);if((s==null?void 0:s.status)!=="success")throw new Error((s==null?void 0:s.message)||"Gagal memproses permintaan suspensi");return console.log("[rest/kga] User suspension successful:",s),s}catch(n){return n instanceof SyntaxError&&n.message.includes("JSON")?(console.error("[rest/kga] Invalid JSON response from suspension request",n),{status:"error",message:"Server returned invalid JSON response"}):(console.error("[rest/kga] Network or other error calling suspension endpoint",n),(n.isAuthError||n.message&&n.message.includes("Akses tidak sah"))&&(ue.logout(),window.location.hash="/login"),{status:"error",message:n.message||"Network error occurred"})}}function Dg(t,e={}){const a=new URLSearchParams;Object.keys(e).forEach(s=>{let o=e[s];s==="status"&&(o==="suspend"?o=2:o==="aktif"?o=1:o==="menunggu"&&(o=0)),o!=null&&a.append(s,o)});const r=a.toString(),n=t?`${t}${r?"?"+r:""}`:`?${r}`;return Pf(n,"GET")}function Fg(t,e){return Pf(`${t}/${e}`,"GET")}const du={admin_kga:"Admin KGA",super_admin:"Super Admin",admin_kwarda:"Admin Kwarda",anggota:"Anggota",mitra:"Mitra Produksi"},Rl=t=>t!=null&&t!==""?String(t):"-",cu=(t="")=>{if(!t)return"-";const e=t.split(",").map(a=>a.trim()).filter(Boolean);return e.length?e.length<=3?e.join(", "):e.slice(-3).join(", "):"-"},Jo={anggota:{title:"Manajemen Anggota",description:"",columns:["Nama","Wilayah","Status"],renderRow:t=>{const e=t.meta??{},a=t.kwarda_name||e.nama_kwarda||"Belum ditentukan",r=Ma(t.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${a}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Ia(t.status??0,r)}</td>
      `},renderMobile:t=>{const e=t.meta??{},a=t.kwarda_name||e.nama_kwarda||"Belum ditentukan",r=Ma(t.status??0);return`
        <div>
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Wilayah:</span> ${a}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Tingkat:</span> ${Rl(e.tingkat_keanggotaan)}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">NIP:</span> ${Rl(e.nip_pramuka)}
        </div>
        <div>${Ia(t.status??0,r)}</div>
      `}},mitra:{title:"Manajemen Akun Mitra",description:"",columns:["Nama Entitas","Lokasi","Status"],renderRow:t=>{const e=t.meta??{},a=cu(e.alamat_perusahaan||e.alamat_gudang||""),r=Ma(t.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.telepon_perusahaan??t.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${a}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Ia(t.status??0,r)}</td>
      `},renderMobile:t=>{const e=t.meta??{},a=Ma(t.status??0),r=cu(e.alamat_perusahaan||e.alamat_gudang||""),n=[e.nama_pic,e.telepon_pic].filter(Boolean).join(" - ");return`
        <div>
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${e.telepon_perusahaan??t.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Lokasi:</span> ${r}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">PIC:</span> ${n||"-"}
        </div>
        <div>${Ia(t.status??0,a)}</div>
      `}},kwarda:{title:"Manajemen Admin Kwarda",description:"",columns:["Nama","Wilayah","Status"],renderRow:t=>{const e=t.kwarda_name||"Wilayah belum diatur",a=Ma(t.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${e}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Ia(t.status??0,a)}</td>
      `},renderMobile:t=>{const e=t.meta??{},a=t.kwarda_name||"Wilayah belum diatur",r=Ma(t.status??0);return`
        <div>
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Wilayah:</span> ${a}
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">NIP:</span> ${Rl(e.nip_pramuka)}
        </div>
        <div>${Ia(t.status??0,r)}</div>
      `}},admin:{title:"Manajemen Admin KGA",description:"",columns:["Nama","Peran","Status"],renderRow:t=>{const e=du[t.role]||t.role||"Admin",a=Ma(t.status??0);return`
        <td class="hidden sm:table-cell px-4 py-4">
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.email??""}</p>
        </td>
        <td class="hidden sm:table-cell px-4 py-4">${e}</td>
        <td class="hidden sm:table-cell px-4 py-4">${Ia(t.status??0,a)}</td>
      `},renderMobile:t=>{const e=Ma(t.status??0),a=du[t.role]||t.role||"Admin";return`
        <div>
          <p class="font-semibold text-slate-900">${t.name??"Tanpa nama"}</p>
          <p class="text-xs text-slate-500">${t.email??""}</p>
        </div>
        <div class="text-sm text-slate-600">
          <span class="font-semibold text-slate-900">Peran:</span> ${a}
        </div>
        <div>${Ia(t.status??0,e)}</div>
      `}}},Kd=Jo.kwarda,Rg=()=>Yo("anggota"),Bg=()=>Yo("mitra"),Og=()=>Yo("kwarda"),Ug=()=>Yo("admin");function Yo(t){const e=Jo[t]||Kd;return{html:Hg(),afterRender:()=>Kg(t,e)}}function Hg(){return`
    <section class="space-y-6" data-user-section>
      <header class="rounded-2xl bg-white p-3 shadow-sm" data-user-header>
        <div class="skeleton h-6 w-40"></div>
        <div class="mt-2 space-y-3">${Dr(2)}</div>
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
              <tr><td class="px-4 py-6">${Dr(3)}</td></tr>
            </tbody>
            </table>
          </div>
          <div data-user-mobile-list class="space-y-4 px-4 py-4 sm:hidden"></div>
        </div>
        <div data-user-pagination class="mt-4"></div>
      </div>
    </section>
  `}function Kg(t,e){const a=document.querySelector("[data-user-header]"),r=document.querySelector("[data-user-search]"),n=document.querySelector("[data-user-search-button]"),s=document.querySelector("[data-user-status]"),o=document.querySelector("[data-user-head]"),l=document.querySelector("[data-user-body]"),d=document.querySelector("[data-user-mobile-list]"),c=document.querySelector("[data-user-pagination]");let f=1;const g=10;async function w(v=1){var S,k;const b=((S=r==null?void 0:r.value)==null?void 0:S.trim())??"",A=(s==null?void 0:s.value)??"",L={page:v,per_page:g};b&&(L.search=b),A&&A!=="semua"&&(L.status=A);const _=(((k=e.columns)==null?void 0:k.length)??3)+1;if(l&&(l.innerHTML=`<tr><td class="px-4 py-6 text-center" colspan="${_}">${Dr(3)}</td></tr>`),d){const $=`
        <div class="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4">
          ${Dr(3,"h-3 rounded-xl")}
        </div>
      `;d.innerHTML=`${$}${$}`}a&&(a.innerHTML=Gg({title:e.title,description:e.description}));try{const $=await Dg(t,L);if($.status==="success"&&$.data){const{items:M=[],pagination:H={page:v,per_page:g,total:M.length}}=$.data;f=H.page??v,o&&(o.innerHTML=zg(e.columns)),l&&(l.innerHTML=Wg(t,M)),c&&(c.innerHTML=Jg(H,f)),d&&(d.innerHTML=Vg(t,M)),p()}else l&&(l.innerHTML=`<tr><td class="px-4 py-6" colspan="${_}">${lr("Tidak ada data akun.")}</td></tr>`,d&&(d.innerHTML=`
            <div class="px-4 py-4">
              ${lr("Tidak ada data akun.")}
            </div>
          `))}catch($){l&&(l.innerHTML=`<tr><td class="px-4 py-6" colspan="${_}">${lr("Terjadi kesalahan saat memuat data.")}</td></tr>`),d&&(d.innerHTML=`
          <div class="px-4 py-4">
            ${lr("Terjadi kesalahan saat memuat data.")}
          </div>
        `),ge({title:"Gagal memuat",message:$.message||"Tidak dapat mengambil data.",type:"error"})}}function p(){document.querySelectorAll("[data-user-action]").forEach(v=>{v.addEventListener("click",async b=>{b.preventDefault();const A=v.dataset.userAction,L=v.dataset.userId;if(!A||!L)return;v.disabled=!0,v.classList.add("opacity-50");let _;try{switch(A){case"activate":case"approve":{_=await Ig(t==="kwarda"?"kwarda":t,L);break}case"suspend":{_=await Mg(t==="kwarda"?"kwarda":t,L);break}case"approve":case"reset":case"change-role":default:_=await qg({type:t,action:A,targetId:L});break}if((_==null?void 0:_.status)==="success")ge({title:"Aksi tersimpan",message:"Perubahan status akun berhasil disimpan."}),await w(f);else throw new Error((_==null?void 0:_.message)||"Terjadi kesalahan saat memproses aksi.")}catch(S){ge({title:"Gagal",message:S.message||"Tidak dapat memproses aksi.",type:"error"})}finally{v.disabled=!1,v.classList.remove("opacity-50")}})})}n==null||n.addEventListener("click",()=>w(1)),s==null||s.addEventListener("change",()=>w(1)),document.addEventListener("pagination:change",v=>{var L,_;const b=((L=v.detail)==null?void 0:L.page)??f;f=b;const A=(((_=e.columns)==null?void 0:_.length)??3)+1;l&&(l.innerHTML=`<tr><td class="px-4 py-6 text-center" colspan="${A}">${Dr(3)}</td></tr>`),w(b)}),w(f)}function Gg(t={}){return`
    <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">${t.title??"Manajemen Akun"}</p>
    <h1 class="mt-1 text-2xl font-semibold text-slate-900">${t.description??""}</h1>
  `}function zg(t=[]){return t.length?`
    <tr>
      ${t.map(e=>`<th class="hidden sm:table-cell px-4 py-3 font-semibold">${e}</th>`).join("")}
      <th class="px-4 py-3 text-center font-semibold">Aksi</th>
    </tr>
  `:'<tr><th class="px-4 py-3">Tidak ada kolom</th></tr>'}function Wg(t,e=[]){var r;const a=Jo[t]||Kd;return e.length?e.map(n=>`
      <tr class="text-sm text-slate-600 sm:table-row">
        ${a.renderRow(n)}
        <td class="px-4 py-4 text-right">
          ${Nf(t,n)}
        </td>
      </tr>
    `).join(""):`<tr><td class="px-4 py-6" colspan="${(((r=a.columns)==null?void 0:r.length)??3)+1}">${lr("Belum ada data akun.")}</td></tr>`}function Vg(t,e=[]){const a=Jo[t]||Kd;return e.length?e.map(r=>`
      <article class="rounded-2xl border border-slate-100 bg-white px-4 py-4 shadow-sm">
        <div class="text-xs font-semibold uppercase tracking-wide text-slate-500">Aksi</div>
        <div class="mt-3 space-y-3 text-sm text-slate-600">
          ${a.renderMobile(r)}
        </div>
        <div class="mt-4">
          ${Nf(t,r)}
        </div>
      </article>
    `).join(""):lr("Belum ada data akun.")}function Nf(t,e){const a=[],r=`<a href="/dashboard/user/${t}/${e.id}" data-link class="inline-flex items-center gap-1 rounded-full border border-primary-500 bg-primary-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-700"><i class="ri-eye-line text-base"></i><span>Lihat</span></a>`;return a.push(r),t==="mitra"?(a.push(As({label:"Verifikasi",action:"approve",id:e.id,tone:"success",icon:"ri-check-line"})),a.push(As({label:"Suspend",action:"suspend",id:e.id,tone:"danger",icon:"ri-shield-user-line"}))):t==="kwarda"||t==="anggota"?(a.push(As({label:"Aktivasi",action:"activate",id:e.id,tone:"success",icon:"ri-checkbox-circle-line"})),a.push(As({label:"Suspend",action:"suspend",id:e.id,tone:"danger",icon:"ri-shield-user-line"}))):t==="admin"&&(a.push(As({label:"Aktivasi",action:"activate",id:e.id,tone:"success",icon:"ri-checkbox-circle-line"})),a.push(As({label:"Suspend",action:"suspend",id:e.id,tone:"danger",icon:"ri-shield-user-line"}))),`<div class="flex flex-wrap justify-start gap-2 sm:justify-end">${a.join("")}</div>`}function As({label:t,action:e,id:a,tone:r="primary",icon:n}){let s="bg-blue-600 text-white hover:bg-blue-700";switch(r){case"danger":s="bg-red-600 text-white hover:bg-red-700";break;case"success":s="bg-emerald-600 text-white hover:bg-emerald-700";break;case"warning":s="bg-amber-600 text-white hover:bg-amber-700";break}return`
    <button
      type="button"
      class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition ${s}"
      data-user-action="${e}"
      data-user-id="${a}"
    >
      ${n?`<i class="${n} text-base"></i>`:""}
      ${t}
    </button>
  `}function Jg(t,e){const a=t.total||0,r=t.per_page||1,n=Math.max(1,Math.ceil(a/r));if(n<=1)return"";const s=e>1,o=e<n;let l="";for(let f=1;f<=n;f+=1)f===1||f===n||f>=e-2&&f<=e+2?l+=`
        <button
          type="button"
          class="relative inline-flex items-center px-4 py-2 text-xs font-semibold ${f===e?"z-10 bg-primary-600 text-white":"text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"} pagination-btn"
          onclick="handlePaginationClick(${f}, this)"
          data-page="${f}"
        >
          <span class="btn-text">${f}</span>
        </button>
      `:(f===e-3||f===e+3)&&(l+=`
        <span class="relative inline-flex items-center px-4 py-2 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-300">...</span>
      `);const d=a?Math.min(((t.page||e)-1)*r+1,a):0,c=a?Math.min((t.page||e)*r,a):0;return`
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
            onclick="handlePaginationClick(${e-1}, this)"
            ${s?"":"disabled"}
            data-page="${e-1}"
          >
            <i class="ri-arrow-left-s-line"></i>
          </button>
          <div class="flex flex-wrap items-center gap-1">
            ${l}
          </div>
          <button
            type="button"
            class="rounded-full border border-slate-300 bg-white p-2 text-slate-600 hover:bg-slate-50 flex-shrink-0 pagination-btn ${o?"":"opacity-50 cursor-not-allowed"}"
            onclick="handlePaginationClick(${e+1}, this)"
            ${o?"":"disabled"}
            data-page="${e+1}"
          >
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    </div>
  `}typeof window.handlePaginationClick!="function"&&(window.handlePaginationClick=function(e,a){if(!a||a.disabled||document.querySelectorAll(".pagination-btn.loading").length)return;a.classList.add("loading"),a.disabled=!0;const n=a.querySelector(".btn-text");n&&n.classList.add("hidden"),document.dispatchEvent(new CustomEvent("pagination:change",{detail:{page:e}}))});const $f={pre_title:"Selamat datang",title:"Platform Kolaborasi Anggota Pramuka",description:"Eksplorasi katalog produk resmi, kelola proses registrasi, dan akses informasi terbaru kegiatan."},Tf={source:"options",kwarda_id:null,nama:"",kode:"",alamat:"",email:"",phone:"",bank_name:"",bank_account:"",bank_holder:""};async function Yg(){const{response:t,payload:e}=await Te("/settings/home-hero",{method:"GET"});if(!t.ok)throw new Error((e==null?void 0:e.message)??"Gagal mengambil pengaturan hero.");return e.data??$f}async function Xg(t={}){const{response:e,payload:a}=await Te("/settings/home-hero",{method:"PUT",body:JSON.stringify(t)});if(!e.ok)throw new Error((a==null?void 0:a.message)??"Gagal menyimpan pengaturan hero.");return a.data??$f}async function Zg(){const{response:t,payload:e}=await Te("/settings/organization",{method:"GET"});if(!t.ok)throw new Error((e==null?void 0:e.message)??"Gagal mengambil pengaturan organisasi.");return{...Tf,...e.data??{}}}async function Qg(t={}){const{response:e,payload:a}=await Te("/settings/organization",{method:"PUT",body:JSON.stringify(t)});if(!e.ok)throw new Error((a==null?void 0:a.message)??"Gagal menyimpan pengaturan organisasi.");return{...Tf,...a.data??{}}}function eb(){return{html:`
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
    `,afterRender:()=>{const t=document.querySelector("[data-home-hero-form]");if(!t)return;const e=t.querySelector("[data-home-hero-pretitle]"),a=t.querySelector("[data-home-hero-title]"),r=t.querySelector("[data-home-hero-description]"),n=t.querySelector("[data-home-hero-submit]");async function s(){try{const o=await Yg();e&&(e.value=o.pre_title??""),a&&(a.value=o.title??""),r&&(r.value=o.description??"")}catch(o){console.error("[settings/home-hero] Failed loading settings",o),ge({title:"Gagal mengambil data",message:o.message||"Tidak dapat memuat pengaturan hero.",type:"error"})}}t.addEventListener("submit",async o=>{if(o.preventDefault(),!!n){n.disabled=!0;try{const l={pre_title:(e==null?void 0:e.value)??"",title:(a==null?void 0:a.value)??"",description:(r==null?void 0:r.value)??""};await Xg(l),ge({title:"Berhasil disimpan",message:"Teks hero berhasil diperbarui.",type:"success"})}catch(l){console.error("[settings/home-hero] Save failed",l),ge({title:"Gagal menyimpan",message:l.message||"Tidak dapat menyimpan pengaturan hero.",type:"error"})}finally{n.disabled=!1}}}),s()}}}function tb(){return{html:`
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
    `,afterRender:()=>{const t=document.querySelector("[data-org-form]");if(!t)return;const e={alamat:t.querySelector("[data-org-alamat]"),email:t.querySelector("[data-org-email]"),phone:t.querySelector("[data-org-phone]"),bank_name:t.querySelector("[data-org-bank-name]"),bank_account:t.querySelector("[data-org-bank-account]"),bank_holder:t.querySelector("[data-org-bank-holder]")},a=t.querySelector("[data-org-submit]"),r=a==null?void 0:a.querySelector("[data-org-submit-spinner]"),n=a==null?void 0:a.querySelector("[data-org-submit-text]"),s=t.querySelector("[data-org-scope]");function o(f){a&&(f?(a.setAttribute("disabled","disabled"),a.setAttribute("aria-busy","true"),r==null||r.classList.remove("hidden"),n==null||n.classList.add("opacity-70")):(a.removeAttribute("disabled"),a.removeAttribute("aria-busy"),r==null||r.classList.add("hidden"),n==null||n.classList.remove("opacity-70")))}function l(f){s&&(f==="kwarda"?(s.textContent="Data wilayah",s.classList.remove("bg-slate-200"),s.classList.add("bg-emerald-100","text-emerald-700")):(s.textContent="Data pusat",s.classList.remove("bg-emerald-100","text-emerald-700"),s.classList.add("bg-slate-200","text-slate-700")))}function d(f){f&&(e.alamat&&(e.alamat.value=f.alamat??""),e.email&&(e.email.value=f.email??""),e.phone&&(e.phone.value=f.phone??""),e.bank_name&&(e.bank_name.value=f.bank_name??""),e.bank_account&&(e.bank_account.value=f.bank_account??""),e.bank_holder&&(e.bank_holder.value=f.bank_holder??""),l(f.source))}async function c(){o(!0);try{const f=await Zg();d(f)}catch(f){console.error("[settings/organization] Failed loading settings",f),ge({title:"Gagal mengambil data",message:f.message||"Tidak dapat memuat pengaturan organisasi.",type:"error"})}finally{o(!1)}}t.addEventListener("submit",async f=>{var w,p,v,b,A,L;if(f.preventDefault(),!a)return;o(!0);const g={alamat:((w=e.alamat)==null?void 0:w.value)??"",email:((p=e.email)==null?void 0:p.value)??"",phone:((v=e.phone)==null?void 0:v.value)??"",bank_name:((b=e.bank_name)==null?void 0:b.value)??"",bank_account:((A=e.bank_account)==null?void 0:A.value)??"",bank_holder:((L=e.bank_holder)==null?void 0:L.value)??""};try{const _=await Qg(g);d(_),ge({title:"Berhasil disimpan",message:"Data organisasi berhasil diperbarui.",type:"success"})}catch(_){console.error("[settings/organization] Save failed",_),ge({title:"Gagal menyimpan",message:_.message||"Tidak dapat menyimpan data organisasi.",type:"error"})}finally{o(!1)}}),c()}}}function ab(){return{html:`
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
            ${uu()}
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-600" data-pagination></div>
        </div>
      </section>
    `,afterRender:async()=>{const t=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member").toLowerCase();if(!["admin_kga","super_admin"].includes(t)){const _=document.querySelector("[data-kwarda-shell]");_&&(_.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}const e=document.querySelector("[data-table-container]"),a=document.querySelector("[data-pagination]"),r=document.querySelector("[data-search-form]"),n=document.querySelector("[data-search-input]"),s=document.querySelector('[data-action="new-kwarda"]'),o={items:[],filtered:[],page:1,perPage:10,search:""};async function l(){e&&(e.innerHTML=uu());try{const{response:_,payload:S}=await Te("/kwarda",{method:"GET"});if(!_.ok||(S==null?void 0:S.status)!=="success")throw new Error((S==null?void 0:S.message)??"Gagal memuat data.");const k=(S==null?void 0:S.data)??[],$=Array.isArray(k==null?void 0:k.items)?k.items:Array.isArray(k)?k:[];o.items=$,d()}catch(_){console.error("[kwarda] load failed",_),e&&(e.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat kwarda.</div>'),ge({title:"Gagal",message:(_==null?void 0:_.message)??"Tidak dapat memuat kwarda.",type:"error"})}}function d(){const _=o.search.toLowerCase();o.filtered=o.items.filter(S=>{const k=(S.nama_kwarda??"").toLowerCase(),$=(S.kode_kwarda??"").toLowerCase();return!_||k.includes(_)||$.includes(_)}),c(),f()}function c(){if(!e)return;const _=(o.page-1)*o.perPage,S=o.filtered.slice(_,_+o.perPage);if(!S.length){e.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada data.</div>';return}const k=`
          <div class="hidden md:grid grid-cols-[2fr,140px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama Kwarda</span>
            <span class="text-right">Aksi</span>
          </div>
        `,$=S.map(M=>`
              <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[2fr,140px] md:items-center">
                <div>
                  <p class="font-semibold text-slate-900">${M.nama_kwarda??"-"}</p>
                  <p class="text-xs text-slate-500">${M.kode_kwarda??""}</p>
                  <p class="text-xs text-slate-500">${M.email_kantor??""}</p>
                </div>
                <div class="flex flex-wrap gap-2 md:justify-end">
                  <button class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50" data-action="view" data-id="${M.id}">View</button>
                  <button class="rounded-full border border-primary-200 px-3 py-1 text-xs font-semibold text-primary-700 hover:bg-primary-50" data-action="edit" data-id="${M.id}">Edit</button>
                  <button class="rounded-full border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50" data-action="delete" data-id="${M.id}">Delete</button>
                </div>
              </div>
            `).join("");e.innerHTML=k+'<div class="space-y-3">'+$+"</div>",e.querySelectorAll('[data-action="view"]').forEach(M=>{M.addEventListener("click",()=>g(M.dataset.id,"view"))}),e.querySelectorAll('[data-action="edit"]').forEach(M=>{M.addEventListener("click",()=>g(M.dataset.id,"edit"))}),e.querySelectorAll('[data-action="delete"]').forEach(M=>{M.addEventListener("click",()=>A(M.dataset.id))})}function f(){if(!a)return;const _=o.filtered.length,S=Math.max(1,Math.ceil(_/o.perPage)),k=Math.min(o.page,S);o.page=k;const $=k>1?k-1:null,M=k<S?k+1:null;a.innerHTML=`
          <div class="flex items-center gap-2">
            <button ${$?"":"disabled"} data-page="${$??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Prev</button>
            <span>Hal ${k} / ${S} · ${_} data</span>
            <button ${M?"":"disabled"} data-page="${M??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Next</button>
          </div>
        `}async function g(_,S){try{const k=await b(_),$=w(k,S==="view");Ue({title:S==="edit"?"Edit Kwarda":"Detail Kwarda",message:`<div class="max-h-[70vh] overflow-y-auto pr-1 space-y-4 text-sm text-slate-700">${$}</div>`,confirmLabel:S==="edit"?"Simpan":"Tutup",cancelLabel:S==="edit"?"Batal":"",showIcon:!1,onConfirm:S==="edit"?async()=>p(k.id):()=>{}})}catch(k){ge({title:"Gagal",message:(k==null?void 0:k.message)??"Tidak dapat memuat kwarda.",type:"error"})}}function w(_={},S=!1){return[{key:"nama_kwarda",label:"Nama Kwarda"},{key:"kode_kwarda",label:"Kode Kwarda"},{key:"alamat_kantor",label:"Alamat Kantor"},{key:"email_kantor",label:"Email Kantor"},{key:"nomor_kontak",label:"Kontak"}].map($=>{const M=_[$.key]??"";return S?`<div><p class="text-[11px] uppercase tracking-wide text-slate-400">${$.label}</p><p class="font-semibold text-slate-900">${M||"-"}</p></div>`:`
                  <label class="block text-xs font-semibold text-slate-600">
                    ${$.label}
                    <input
                      type="text"
                      name="${$.key}"
                      value="${M}"
                      class="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                    />
                  </label>
                `}).join("")}async function p(_){const S=document.querySelector("#modal-root"),k={};["nama_kwarda","kode_kwarda","alamat_kantor","email_kantor","nomor_kontak"].forEach(M=>{var H,D;k[M]=((D=(H=S==null?void 0:S.querySelector(`[name="${M}"]`))==null?void 0:H.value)==null?void 0:D.trim())??""});const $=S==null?void 0:S.querySelector("[data-modal-confirm]");await Bl($,async()=>{await v(_,k),await l()})}async function v(_,S){const k=_?"PUT":"POST",$=_?`/kwarda/${_}`:"/kwarda",{response:M,payload:H}=await Te($,{method:k,body:JSON.stringify(S)});if(!M.ok||(H==null?void 0:H.status)!=="success")throw new Error((H==null?void 0:H.message)??"Gagal menyimpan data.");ge({title:"Berhasil",message:"Data kwarda disimpan.",type:"success"})}async function b(_){const{response:S,payload:k}=await Te(`/kwarda/${_}`,{method:"GET"});if(!S.ok||(k==null?void 0:k.status)!=="success")throw new Error((k==null?void 0:k.message)??"Data kwarda tidak ditemukan.");return(k==null?void 0:k.data)??{}}function A(_){Ue({title:"Hapus Kwarda",message:'<p class="text-sm text-slate-600">Data akan dinonaktifkan.</p>',confirmLabel:"Hapus",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const S=document.querySelector("#modal-root"),k=S==null?void 0:S.querySelector("[data-modal-confirm]");await Bl(k,async()=>{await L(_),await l()})}})}async function L(_){const{response:S,payload:k}=await Te(`/kwarda/${_}`,{method:"DELETE"});if(!S.ok||(k==null?void 0:k.status)!=="success")throw new Error((k==null?void 0:k.message)??"Gagal menghapus kwarda.");ge({title:"Berhasil",message:"Data kwarda dinonaktifkan.",type:"success"})}a==null||a.addEventListener("click",_=>{const S=_.target.closest("[data-page]");if(!S||!S.dataset.page)return;const k=Number(S.dataset.page);Number.isFinite(k)&&k>0&&k!==o.page&&(o.page=k,c(),f())}),r==null||r.addEventListener("submit",_=>{_.preventDefault(),o.search=(n==null?void 0:n.value.trim())??"",o.page=1,d()}),s==null||s.addEventListener("click",()=>{Ue({title:"Buat Kwarda Baru",message:`<div class="max-h-[70vh] overflow-y-auto pr-1 space-y-4 text-sm text-slate-700">${w({},!1)}</div>`,confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const _=document.querySelector("#modal-root"),S={};["nama_kwarda","kode_kwarda","alamat_kantor","email_kantor","nomor_kontak"].forEach($=>{var M,H;S[$]=((H=(M=_==null?void 0:_.querySelector(`[name="${$}"]`))==null?void 0:M.value)==null?void 0:H.trim())??""});const k=_==null?void 0:_.querySelector("[data-modal-confirm]");await Bl(k,async()=>{await v(null,S),await l()})}})}),await l()}}}function uu(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}async function Bl(t,e){if(!t){await e();return}const a=t.innerHTML;t.setAttribute("disabled","disabled"),t.innerHTML='<span class="loader mr-2 h-4 w-4"></span>Memproses...';try{await e()}finally{t.innerHTML=a,t.removeAttribute("disabled")}}const Ef={admin_kga:"Admin KGA",super_admin:"Super Admin",admin_kwarda:"Admin Kwarda",anggota:"Anggota",mitra:"Mitra Produksi"},rb=["anggota","mitra","kwarda","admin"],nb=new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short"}),Lt=t=>t!=null&&t!==""?String(t):"-";function sb({params:t}){const e=t==null?void 0:t.id,a=t==null?void 0:t.type;return{html:`
      <section class="space-y-6" data-user-detail>
        <header class="rounded-3xl bg-white p-6 shadow-sm">
          <div class="skeleton h-6 w-48"></div>
          <div class="mt-2 flex items-center gap-3">
            ${Dr(2)}
          </div>
        </header>
      </section>
    `,afterRender:()=>ib(a,e)}}async function ib(t,e){const a=document.querySelector("[data-user-detail]");if(a){if(!e||!t||!rb.includes(t)){a.innerHTML=lr("Tipe atau ID pengguna tidak valid.");return}try{const r=await Fg(t,e);if((r==null?void 0:r.status)!=="success"||!r.data)throw new Error("Detail pengguna tidak ditemukan.");a.innerHTML=ob(t,r.data),mb(a)}catch(r){a.innerHTML=lr(r.message||"Detail pengguna tidak dapat ditemukan.")}}}function ob(t,e){const a=e.meta??{};return`
    <section class="space-y-6" data-user-detail>
      <header class="rounded-3xl bg-white p-6 shadow-sm">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">${Ef[e.role]||e.role||"Pengguna"}</p>
            <h1 class="mt-1 text-2xl font-semibold text-slate-900">${e.name??"-"}</h1>
            <p class="text-sm text-slate-500">${e.email??"-"}</p>
            <div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
              ${Ia(e.status??0,Ma(e.status??0))}
              <span class="rounded-full border border-slate-200 px-3 py-1 text-slate-500">Terdaftar: ${dr(e.registered_at)}</span>
              ${e.last_login?`<span class="rounded-full border border-slate-200 px-3 py-1 text-slate-500">Login terakhir: ${dr(e.last_login)}</span>`:""}
              <span class="rounded-full border border-slate-200 px-3 py-1 text-slate-500">Email ${e.verified_email?"terverifikasi":"belum terverifikasi"}</span>
            </div>
          </div>
          <a href="/users/${t}" data-link class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Kembali</a>
        </div>
      </header>
      <div class="grid gap-6 lg:grid-cols-3">
        ${lb(t,e,a)}
      </div>
    </section>
  `}function lb(t,e,a){switch(t){case"anggota":return`${db(e,a)}${pu(a)}`;case"mitra":return`${cb(e,a)}${pu(a)}`;case"kwarda":return ub(e,a);case"admin":return pb(e,a);default:return fb(e)}}function db(t,e){return`
    ${Da("Informasi Identitas",[Xe("NIP Pramuka",Lt(e.nip_pramuka)),Xe("Tingkat Keanggotaan",Lt(e.tingkat_keanggotaan)),Xe("Tanggal Lahir",Lt(e.tanggal_lahir)),Xe("NIK",Lt(e.nik))])}
    ${Da("Wilayah & Kontak",[Xe("Kwarda",Lt(t.kwarda_name)),Xe("ID Kwarda",Lt(e.kwarda_id)),Xe("Alamat Lengkap",Lt(e.alamat_lengkap)),Xe("Email Login",Lt(t.email))])}
    ${Da("Riwayat & Status",[Xe("Terdaftar sejak",dr(t.registered_at)),Xe("Login terakhir",t.last_login?dr(t.last_login):"-"),Xe("Status Akun",Ia(t.status??0,Ma(t.status??0)))])}
  `}function cb(t,e){return`
    ${Da("Data Perusahaan",[Xe("Nama Entitas",Lt(t.name)),Xe("Alamat Perusahaan",Lt(e.alamat_perusahaan)),Xe("Alamat Gudang",Lt(e.alamat_gudang)),Xe("Email Perusahaan",Lt(e.email_perusahaan)),Xe("Telepon",Lt(e.telepon_perusahaan))])}
    ${Da("Kontak PIC",[Xe("Nama PIC",Lt(e.nama_pic)),Xe("No. KTP PIC",Lt(e.no_ktp)),Xe("Alamat PIC",Lt(e.alamat_pic)),Xe("Telepon PIC",Lt(e.telepon_pic))])}
    ${Da("Status & Dokumen",[Xe("Terdaftar sejak",dr(t.registered_at)),Xe("Login terakhir",t.last_login?dr(t.last_login):"-"),Xe("Status Akun",Ia(t.status??0,Ma(t.status??0)))])}
  `}function ub(t,e){return`
    ${Da("Profil Admin Kwarda",[Xe("Nama",Lt(t.name)),Xe("Kwarda",Lt(t.kwarda_name)),Xe("NIP Pramuka",Lt(e.nip_pramuka)),Xe("Tanggal Lahir",Lt(e.tanggal_lahir)),Xe("Alamat",Lt(e.alamat_lengkap))])}
    ${Da("Kontak & Validasi",[Xe("Email",Lt(t.email)),Xe("Email terverifikasi",t.verified_email?"Ya":"Belum"),Xe("Status Akun",Ia(t.status??0,Ma(t.status??0)))])}
    ${Da("Riwayat",[Xe("Terdaftar sejak",dr(t.registered_at)),Xe("Login terakhir",t.last_login?dr(t.last_login):"-"),Xe("Catatan Peran",Lt(e.tingkat_keanggotaan))])}
  `}function pb(t,e){return`
    ${Da("Profil Internal",[Xe("Nama",Lt(t.name)),Xe("Peran",Ef[t.role]||t.role||"Admin"),Xe("NIK",Lt(e.nik)),Xe("Alamat",Lt(e.alamat)),Xe("Tanggal Lahir",Lt(e.tanggal_lahir))])}
    ${Da("Kontak",[Xe("Email",Lt(t.email)),Xe("Telepon",Lt(e.telepon)),Xe("Email terverifikasi",t.verified_email?"Ya":"Belum")])}
    ${Da("Aktivitas",[Xe("Terdaftar sejak",dr(t.registered_at)),Xe("Login terakhir",t.last_login?dr(t.last_login):"-"),Xe("Status Akun",Ia(t.status??0,Ma(t.status??0)))])}
  `}function fb(t,e){return`
    ${Da("Informasi Dasar",[Xe("Nama",Lt(t.name)),Xe("Email",Lt(t.email)),Xe("Status Akun",Ia(t.status??0,Ma(t.status??0)))])}
    ${Da("Riwayat",[Xe("Terdaftar sejak",dr(t.registered_at)),Xe("Login terakhir",t.last_login?dr(t.last_login):"-")])}
  `}function pu(t){const a=[{key:"nib_url",label:"NIB"},{key:"npwp_url",label:"NPWP"}].filter(r=>typeof(t==null?void 0:t[r.key])=="string"&&t[r.key].trim()!=="");return a.length?`
    <article class="rounded-3xl bg-white p-6 shadow-sm lg:col-span-3">
      <h2 class="text-lg font-semibold text-slate-900 mb-4">Dokumen Legal</h2>
      <div class="flex flex-wrap gap-3">
        ${a.map(r=>`
              <button
                type="button"
                class="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-primary-600 transition hover:border-primary-400 hover:bg-primary-50"
                data-doc-url="${t[r.key]}"
                data-doc-label="${r.label}"
              >
                ${r.label}
              </button>
            `).join("")}
      </div>
    </article>
  `:""}function mb(t){t&&t.addEventListener("click",e=>{const a=e.target.closest("[data-doc-url]");if(!a)return;e.preventDefault();const r=a.getAttribute("data-doc-url"),n=a.getAttribute("data-doc-label")??"Dokumen";r&&hb({title:n,url:r})})}function hb({title:t,url:e}){const a=document.createElement("div");a.className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 p-4",a.innerHTML=`
    <div class="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
      <div class="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <p class="text-sm font-semibold text-slate-500">Dokumen</p>
          <h2 class="text-lg font-semibold text-slate-900">${t}</h2>
        </div>
        <button type="button" class="text-slate-500 transition hover:text-slate-900" data-modal-close>
          <i class="ri-close-line text-2xl"></i>
        </button>
      </div>
      <div class="h-[80vh] bg-slate-900">
        <iframe class="h-full w-full" src="${e}" frameborder="0"></iframe>
      </div>
    </div>
  `,document.body.appendChild(a);const r=()=>{a.remove()};a.querySelector("[data-modal-close]").addEventListener("click",r),a.addEventListener("click",n=>{n.target===a&&r()})}function Da(t,e){return`
    <article class="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">
      <h2 class="text-lg font-semibold text-slate-900 mb-4">${t}</h2>
      <div class="grid gap-4 md:grid-cols-2">
        ${e.join("")}
      </div>
    </article>
  `}function Xe(t,e){return`
    <div>
      <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">${t}</p>
      <p class="text-sm font-semibold text-slate-900">${e}</p>
    </div>
  `}function dr(t){if(!t)return"-";const e=new Date(t);return Number.isNaN(e.getTime())?t:nb.format(e)}function gb(){return{html:`
      <section class="space-y-6">
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Produk Kwarda</p>
          <h1 class="text-2xl font-semibold text-slate-900">Laporan Stok</h1>
          <p class="text-sm text-slate-500">Pantau stok produk Kwarda berdasarkan wilayah Anda.</p>
        </header>

        <div data-report-body class="rounded-3xl bg-white p-6 shadow-xl">
          ${bb()}
        </div>
      </section>
    `,afterRender:async()=>{const t=document.querySelector("[data-report-body]");if(!t)return;const e=typeof ue.getKwarda=="function"?ue.getKwarda():null,a=(e==null?void 0:e.id)??null;if(!a){t.innerHTML=fu("Akun tidak terhubung ke Kwarda.");return}try{const n=((await Lf({kwarda_id:a,per_page:200})).items??[]).filter(s=>Number(s.stokAkhir??s.stok_akhir??s.stok??0)>0);if(!n.length){t.innerHTML='<p class="text-sm text-slate-500">Tidak ada stok produk.</p>';return}t.innerHTML=xb(n)}catch(r){console.error("[product-kwarda-stock-report] load failed",r),t.innerHTML=fu(r.message||"Tidak dapat memuat laporan stok."),ge({title:"Gagal memuat",message:r.message||"Tidak dapat mengambil data stok.",type:"error"})}}}}function bb(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>`
            <div class="skeleton h-14 rounded-2xl"></div>
          `).join("")}
    </div>
  `}function fu(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function xb(t=[]){return`
    <div class="space-y-3">
      <div class="hidden grid-cols-[60px,1fr,120px] items-center rounded-2xl bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid">
        <span>No</span>
        <span>Nama Produk</span>
        <span class="text-right">Stok</span>
      </div>
      ${t.map((a,r)=>{const n=a.product_name??a.name??"-",s=Number(a.stokAkhir??a.stok_akhir??a.stok??0),o=r+1;return`
        <div class="grid gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow">
          <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-400 sm:hidden">
            <span>Data</span>
            <span class="text-slate-500">#${o}</span>
          </div>
          <div class="grid gap-2 sm:grid-cols-[60px,1fr,120px] sm:items-center sm:gap-4">
            <div class="hidden text-sm font-semibold text-slate-500 sm:block">#${o}</div>
            <div>
              <p class="text-sm font-semibold text-slate-900">${n}</p>
            </div>
            <div class="text-sm font-semibold text-primary-700 sm:text-right">Stok: ${s}</div>
          </div>
        </div>
      `}).join("")}
    </div>
  `}const mu="pramuka-app:cart",Oo=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function yb(){return{html:`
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
            ${kb(2)}
          </div>
        </div>
        <aside class="flex flex-col gap-4">
          <div class="rounded-3xl bg-white p-6 shadow-xl" data-cart-summary>
            ${Sb()}
          </div>
        </aside>
      </section>
    `,afterRender:async({navigate:t})=>{const e=document.querySelector("[data-cart-items]"),a=document.querySelector("[data-cart-summary]"),r=document.querySelector("[data-cart-count]"),n={items:[],updatedAt:null};function s(){if(typeof window>"u")return{items:[]};try{return JSON.parse(window.localStorage.getItem(mu))??{items:[]}}catch{return{items:[]}}}function o(){typeof window>"u"||window.localStorage.setItem(mu,JSON.stringify(n))}function l(){const v=n.items.reduce((b,A)=>b+A.price*A.quantity,0);return{subtotal:v,total:v}}function d(){if(r){const v=n.items.reduce((b,A)=>b+A.quantity,0);r.textContent=`${v} item`}e&&(n.items.length?e.innerHTML=n.items.map(v=>vb(v)).join(""):e.innerHTML=Lb()),a&&(a.innerHTML=wb(l()),c())}function c(){const v=a==null?void 0:a.querySelector('[data-action="sync-cart"]'),b=a==null?void 0:a.querySelector('[data-action="clear-cart"]'),A=a==null?void 0:a.querySelector('[data-action="go-checkout"]');v&&v.addEventListener("click",()=>{mt(v,async()=>{await un(400),ge({title:"Keranjang diperbarui",message:"Perubahan tersimpan di lokalstorage.",type:"success"})})}),b&&b.addEventListener("click",()=>{Ue({title:"Kosongkan keranjang?",message:"Tindakan ini akan menghapus semua item dari keranjang.",confirmLabel:"Kosongkan",onConfirm:()=>{n.items=[],o(),d()}})}),A&&A.addEventListener("click",L=>{if(L.preventDefault(),!n.items.length){ge({title:"Keranjang masih kosong",message:"Tambahkan produk sebelum melanjutkan.",type:"warning"});return}t("/checkout")})}function f(v,b){return v==null?!1:(v.id!=null?String(v.id):"")===String(b??"")}function g(v,b){const A=n.items.find(_=>f(_,v));if(!A)return;const L=A.quantity+b;if(L<1){ge({title:"Jumlah minimal 1",message:"Kurangi item menggunakan tombol hapus jika tidak ingin membeli.",type:"info"});return}A.quantity=L,o(),d()}function w(v,b,A){const L=n.items.find(S=>f(S,v));if(!L)return;const _=Number.parseInt(b,10);if(!Number.isInteger(_)||_<1){ge({title:"Jumlah tidak valid",message:"Masukkan angka minimal 1.",type:"warning"}),A&&(A.value=L.quantity);return}L.quantity=_,o(),d()}function p(v){const b=n.items.find(A=>f(A,v));b&&Ue({title:`Hapus ${b.name}?`,message:"Item akan dihapus dari keranjang. Lanjutkan?",confirmLabel:'<i class="ri-delete-bin-line text-base"></i><span class="ml-2">Hapus</span>',cancelLabel:'<i class="ri-close-line text-base"></i><span class="ml-2">Batal</span>',onConfirm:()=>{n.items=n.items.filter(A=>!f(A,v)),o(),d()}})}e==null||e.addEventListener("click",v=>{const b=v.target.closest('[data-action="remove-item"]');if(b){v.preventDefault(),p(b.dataset.itemId);return}const A=v.target.closest('[data-action="increase"]'),L=v.target.closest('[data-action="decrease"]');A&&(v.preventDefault(),g(A.dataset.itemId,1)),L&&(v.preventDefault(),g(L.dataset.itemId,-1))}),e==null||e.addEventListener("change",v=>{const b=v.target.closest("input[data-quantity-input]");b&&w(b.dataset.itemId,b.value,b)});try{const v=s();n.items=Array.isArray(v.items)?v.items:[],n.updatedAt=v.updatedAt??null,d()}catch(v){console.error("Gagal memuat keranjang lokal",v),e&&(e.innerHTML=hu("Keranjang tidak dapat dimuat. Coba lagi nanti.")),a&&(a.innerHTML=hu("Ringkasan tidak tersedia."))}}}}function vb(t){return`
      <article class="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div class="flex items-start gap-4">
          <div class="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
            <img src="${t.image}" alt="${t.name}" class="h-full w-full object-cover" loading="lazy" />
          </div>
          <div class="flex-1 space-y-1">
            <p class="text-sm font-semibold text-slate-900">${t.name}</p>
            ${Array.isArray(t.categories)&&t.categories.length?`<div class="flex flex-wrap gap-2">${t.categories.slice(0,2).map(e=>`<span class="text-[11px] font-medium uppercase tracking-wide text-slate-500">#${e}</span>`).join("")}</div>`:""}
            <p class="text-sm font-medium text-primary-600">${Oo.format(t.price)}</p>
          </div>
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-red-300 hover:text-red-600"
            data-action="remove-item"
            data-item-id="${t.id}"
            aria-label="Hapus ${t.name}"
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
              data-item-id="${t.id}"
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
              data-item-id="${t.id}"
              value="${t.quantity}"
            />
            <button
              type="button"
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-600 text-lg text-white transition hover:bg-primary-500"
              data-action="increase"
              data-item-id="${t.id}"
            >
              <i class="ri-add-line"></i>
            </button>
          </div>
        </div>
        <div class="text-right">
          <p class="text-xs text-slate-400">Subtotal</p>
          <p class="text-base font-semibold text-slate-900">${Oo.format(t.price*t.quantity)}</p>
        </div>
      </div>
    </article>
  `}function wb(t){return`
    <header class="flex flex-col gap-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Ringkasan</p>
      <h2 class="text-xl font-semibold text-slate-900">Total Pembayaran</h2>
    </header>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      <div class="flex items-center justify-between">
        <dt>Subtotal</dt>
        <dd class="font-medium text-slate-700">${Oo.format(t.subtotal)}</dd>
      </div>
      <div class="h-px bg-slate-100"></div>
      <div class="flex items-center justify-between text-base font-semibold text-slate-900">
        <dt>Total</dt>
        <dd>${Oo.format(t.total)}</dd>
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
  `}function kb(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-32 rounded-3xl"></div>').join("")}function Sb(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-5 w-28"></div>
      <div class="skeleton h-8 w-3/4"></div>
      <div class="skeleton h-24 rounded-2xl"></div>
      <div class="skeleton h-12 rounded-full"></div>
      <div class="skeleton h-12 rounded-full"></div>
      <div class="skeleton h-12 rounded-full"></div>
    </div>
  `}function Lb(){return`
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
  `}function hu(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function jf(t,e){if(!t.ok||(e==null?void 0:e.status)!=="success"){const a=(e==null?void 0:e.message)??"Gagal memuat data checkout.";throw new Error(a)}return(e==null?void 0:e.data)??{}}async function Ab(){const t=await Te("/checkout/info");return jf(t.response,t.payload)}async function _b(t){const e=await Te("/checkout/order",{method:"POST",body:JSON.stringify(t)});return jf(e.response,e.payload)}const gu=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),Pb="pramuka-app:cart";function Nb(){if(typeof window>"u")return{items:[]};try{return JSON.parse(window.localStorage.getItem(Pb))??{items:[]}}catch{return{items:[]}}}function $b(t){const e=(t??[]).reduce((a,r)=>{const n=Number.isFinite(Number(r.quantity??r.qty??0))?Number(r.quantity??r.qty??0):0,s=Number.isFinite(Number(r.price??r.harga??0))?Number(r.price??r.harga??0):0;return a+n*s},0);return{subtotal:e,total:e}}function Tb(){return{html:`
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
              ${qb()}
            </div>
            <div class="mt-6 grid gap-3" data-address-list>
              ${Eb(2)}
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
          ${jb()}
        </aside>
      </section>
    `,afterRender:async({navigate:t})=>{var p,v;const e=document.querySelector("[data-checkout-form]"),a=document.querySelector("[data-address-list]"),r=document.querySelector("[data-checkout-summary]"),n=document.querySelector("[data-checkout-heading]"),s=document.querySelector("[data-checkout-description]"),o=document.querySelector("[data-kwarda-location]"),l={cart:{items:[]},addresses:[],selectedAddressId:null,kwarda:null,userRole:"anggota"};function d(){return $b(l.cart.items??[])}function c(b){return b.length?b.map(A=>{const L=l.selectedAddressId?l.selectedAddressId===A.id:A.isDefault;L&&!l.selectedAddressId&&(l.selectedAddressId=A.id);const _=[A.recipient,A.phone].filter(Boolean).join(" • "),S=bu(A)||"Detail alamat belum tersedia.",k=A.type==="pickup"?"Pengambilan":"Pengiriman";return`
              <label class="flex cursor-pointer items-start gap-4 rounded-3xl border ${L?"border-primary-200 bg-primary-50":"border-slate-200 bg-white"} p-4 transition hover:border-primary-200">
                <input
                  type="radio"
                  name="address"
                  value="${A.id}"
                  class="mt-1"
                  ${L?"checked":""}
                />
                <div>
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-semibold text-slate-900">${A.label}</p>
                    ${A.isDefault?'<span class="rounded-full bg-primary-600 px-2 py-0.5 text-[10px] font-semibold text-white">Utama</span>':""}
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">${k}</span>
                  </div>
                  ${_?`<p class="text-xs text-slate-500">${_}</p>`:""}
                  <p class="mt-1 text-xs text-slate-500">${S}</p>
                  ${A.notes?`<p class="mt-2 rounded-2xl bg-white/70 px-3 py-1 text-xs text-slate-500">${A.notes}</p>`:""}
                </div>
              </label>
            `}).join(""):`
              <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-8 text-center">
                <p class="text-sm font-medium text-slate-600">Belum ada lokasi yang tersimpan.</p>
                <p class="mt-2 text-xs text-slate-500">Tambahkan minimal satu lokasi untuk melanjutkan.</p>
              </div>
            `}function f(b){const A=l.addresses.find(k=>k.id===l.selectedAddressId)??null,L=A?bu(A)||"Detail alamat belum tersedia.":"Pilih salah satu opsi di atas untuk melanjutkan.",_=A!=null&&A.notes?`<p class="mt-2 rounded-xl bg-white px-3 py-2 text-xs text-slate-500">Catatan: ${A.notes}</p>`:"",S=l.userRole==="mitra"?"Alamat Pengiriman":"Lokasi Pengambilan";return`
        <div class="flex flex-col gap-2">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Ringkasan</p>
          <h2 class="text-xl font-semibold text-slate-900">Detail Pembayaran</h2>
          <p class="text-xs text-slate-500">Harga akhir mengikuti kesepakatan dengan petugas.</p>
        </div>
        <dl class="mt-4 space-y-2 text-sm text-slate-600">
              <div class="flex items-center justify-between">
                <dt>Subtotal Produk</dt>
                <dd class="font-medium text-slate-700">${gu.format(b.subtotal)}</dd>
              </div>
              <div class="h-px bg-slate-100"></div>
              <div class="flex items-center justify-between text-base font-semibold text-slate-900">
                <dt>Total Dibayar</dt>
                <dd>${gu.format(b.total)}</dd>
              </div>
            </dl>
            <div class="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">${S}</p>
                <p class="text-sm font-semibold text-slate-900">${A?A.label:"Belum dipilih"}</p>
                <p class="text-xs text-slate-500">${L}</p>
                ${A?`<p class="mt-1 text-xs text-slate-500">${A.recipient} • ${A.phone}</p>`:""}
                ${_}
              </div>
            </div>
            <div class="rounded-2xl bg-amber-50/70 px-4 py-3 text-xs text-amber-700 mt-3">
              Biaya pengantaran atau layanan kurir disepakati di luar sistem dan tidak ditagihkan di halaman ini.
            </div>
          `}function g(b){n&&(b==="mitra"?(n.textContent="Alamat Pengiriman",s&&(s.textContent="Pilih salah satu alamat perusahaan, gudang, atau PIC yang terdaftar.")):(n.textContent="Pengambilan Pesanan",s&&(s.textContent="Silakan pilih titik pengambilan atau alamat pengantaran.")))}function w(){if(!r)return;const b=d();r.innerHTML=f(b)}a==null||a.addEventListener("change",b=>{b.target.name==="address"&&(l.selectedAddressId=b.target.value,w())}),e==null||e.addEventListener("submit",b=>{b.preventDefault();const A=e.querySelector('button[type="submit"]');A&&mt(A,async()=>{if(!l.selectedAddressId){ge({title:"Lokasi belum dipilih",message:"Pilih salah satu lokasi pengambilan terlebih dahulu.",type:"warning"});return}if(!l.cart.items.length){ge({title:"Keranjang kosong",message:"Tambahkan produk ke keranjang sebelum checkout.",type:"warning"});return}const L=d(),_=new FormData(e).get("orderNotes")??"";try{await _b({addressId:l.selectedAddressId,notes:_,items:l.cart.items,totals:L,paymentMethod:"transfer"}),ge({title:"Checkout berhasil",message:"Pesanan sudah dikirim ke sistem. Lihat status di halaman pesanan.",type:"success"}),t("/dashboard/orders")}catch(S){ge({title:"Gagal konfirmasi",message:(S==null?void 0:S.message)??"Terjadi kesalahan saat mengirim pesanan.",type:"error"})}})});try{const b=await Ab(),A=Nb();l.cart.items=Array.isArray(A.items)?A.items:[],l.addresses=Array.isArray(b.addresses)?b.addresses:[],l.userRole=b.userRole??"anggota",g(l.userRole),l.kwarda=l.userRole==="mitra"?null:b.kwarda??null,l.selectedAddressId=((p=l.addresses.find(L=>L.isDefault))==null?void 0:p.id)??((v=l.addresses[0])==null?void 0:v.id)??null,a&&(a.innerHTML=c(l.addresses)),o&&(o.innerHTML=Cb(l.kwarda,l.userRole==="mitra")),w()}catch(b){console.error("Gagal memuat data checkout",b),r&&(r.innerHTML=Ol("Ringkasan checkout tidak dapat dimuat.")),a&&(a.innerHTML=Ol("Lokasi pengambilan tidak tersedia.")),o&&(o.innerHTML=Ol("Informasi Kwarda tidak dapat dimuat."))}}}}function Eb(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-24 rounded-3xl"></div>').join("")}function jb(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-4 w-24"></div>
      <div class="skeleton h-6 w-44"></div>
      <div class="skeleton h-32 rounded-2xl"></div>
      <div class="skeleton h-28 rounded-2xl"></div>
    </div>
  `}function Cb(t,e=!1){return e?`
      <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-600">
        <p class="text-sm font-semibold text-slate-900">Pengiriman Mitra</p>
        <p class="mt-1 text-xs text-slate-500">Gunakan alamat perusahaan, gudang, atau PIC yang tersedia di atas untuk pengiriman langsung.</p>
      </div>
    `:t?`
    <div class="rounded-3xl border border-primary-100 bg-primary-50/70 p-4">
      <div class="flex items-center gap-3">
        <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary-600">
          <i class="ri-map-pin-line text-xl"></i>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-primary-500">Kwarda Anda</p>
          <p class="text-base font-semibold text-slate-900">${t.officeName??`Kwarda ${t.nama}`}</p>
          <p class="text-xs text-slate-500">${t.contactPerson??""}</p>
        </div>
      </div>
      <div class="mt-3 space-y-1 text-xs text-slate-600">
        <p>${t.address}</p>
        ${t.phone?`<p>Telp: ${t.phone}</p>`:""}
        ${t.email?`<p>Email: ${t.email}</p>`:""}
        ${t.serviceHours?`<p>Jam layanan: ${t.serviceHours}</p>`:""}
      </div>
      ${t.mapLink?`<a href="${t.mapLink}" target="_blank" rel="noreferrer" class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-500">
              Lihat peta
              <i class="ri-external-link-line text-xs"></i>
            </a>`:""}
    </div>
  `:`
      <div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/40 p-4 text-sm text-slate-500">
        Informasi Kwarda belum tersedia.
      </div>
    `}function qb(){return`
    <div class="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-4">
      <div class="skeleton h-12 w-12 rounded-2xl"></div>
      <div class="flex-1 space-y-2">
        <div class="skeleton h-3 w-24"></div>
        <div class="skeleton h-4 w-40"></div>
        <div class="skeleton h-3 w-32"></div>
      </div>
    </div>
  `}function Ol(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function bu(t){return t?[t.detail,t.city,t.province,t.postalCode].filter(Boolean).join(", "):""}const _i={"Content-Type":"application/json"};async function Ib({email:t,password:e}){if(console.log("[rest/auth] login payload",{email:t,password:e}),!t||!e)return{success:!1,error:"Email dan password wajib diisi.",data:null};try{const a=await fetch(`${Fr}/auth/login`,{method:"POST",headers:_i,body:JSON.stringify({email:t,password:e})});if(!a.ok){let n;try{n=await a.json()}catch{return{success:!1,error:`Gagal masuk. Kode error: ${a.status}`,data:null}}const s=n.message||"Gagal masuk. Silakan coba lagi.";return console.warn("[rest/auth] Login response error:",s),{success:!1,error:s,data:null}}const r=await a.json();return r.status!=="success"?{success:!1,error:r.message||"Gagal masuk. Silakan coba lagi.",data:null}:{success:!0,error:null,data:r.data}}catch(a){return console.error("[rest/auth] Login error:",a),{success:!1,error:a.message||"Terjadi kesalahan saat login.",data:null}}}async function Cf(t){console.log("[rest/auth] forgot password request for:",t);try{const e=await fetch(`${Fr}/auth/forgot-password`,{method:"POST",headers:_i,body:JSON.stringify({email:t})});if(!e.ok){let r;try{r=await e.json()}catch{return{success:!1,error:`Gagal mengirim link reset password. Kode error: ${e.status}`,data:null}}return{success:!1,error:r.message||"Gagal mengirim link reset password. Silakan coba lagi.",data:null}}const a=await e.json();return a.status!=="success"?{success:!1,error:a.message||"Gagal mengirim link reset password. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}}catch(e){return console.error("[rest/auth] Forgot password error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat mengirim link reset password.",data:null}}}async function Mb(t,e){console.log("[rest/auth] reset password request",t);try{const a=await fetch(`${Fr}/auth/reset-password`,{method:"POST",headers:_i,body:JSON.stringify({token:t,password:e})});if(!a.ok){let n;try{n=await a.json()}catch{return{success:!1,error:`Gagal mereset password. Kode error: ${a.status}`,data:null}}return{success:!1,error:n.message||"Gagal mereset password. Silakan coba lagi.",data:null}}const r=await a.json();return r.status!=="success"?{success:!1,error:r.message||"Gagal mereset password. Silakan coba lagi.",data:null}:{success:!0,error:null,data:r.data}}catch(a){return console.error("[rest/auth] Reset password error:",a),{success:!1,error:a.message||"Terjadi kesalahan saat mereset password.",data:null}}}async function Db(){console.log("[rest/auth] logout request");const t=ue.getToken(),e=typeof ue.getRefreshToken=="function"?ue.getRefreshToken():null;if(!t||!e)return console.warn("[rest/auth] Missing access/refresh token, skipping API logout"),{success:!1,error:"Token logout tidak tersedia.",data:null,skipped:!0};try{const{response:a,payload:r}=await Te("/auth/logout",{method:"POST",body:JSON.stringify({refresh_token:e})}),n=a.ok&&(r==null?void 0:r.status)==="success";return{success:n,error:n?null:(r==null?void 0:r.message)??`Logout gagal. Kode: ${a.status}`,data:(r==null?void 0:r.data)??!0}}catch(a){return console.error("[rest/auth] Logout error:",a),a.isAuthError?{success:!1,error:a.message,data:null}:{success:!1,error:a.message||"Terjadi kesalahan saat logout.",data:null}}}async function qf(){console.log("[rest/auth] get user profile");try{const{response:t,payload:e}=await Te("/auth/profile",{method:"GET"});return t.ok?e.status!=="success"?{success:!1,error:e.message||"Gagal mengambil profil. Silakan coba lagi.",data:null}:{success:!0,error:null,data:e.data}:{success:!1,error:e.message??"Gagal mengambil profil. Silakan coba lagi.",data:null}}catch(t){return console.error("[rest/auth] Get profile error:",t),{success:!1,error:t.message||"Terjadi kesalahan saat mengambil profil.",data:null}}}async function Fb(t={}){console.log("[rest/auth] update user profile",t);try{const{response:e,payload:a}=await Te("/auth/profile",{method:"PUT",body:JSON.stringify(t)});return e.ok?a.status!=="success"?{success:!1,error:a.message||"Gagal memperbarui profil. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}:{success:!1,error:a.message||"Gagal memperbarui profil. Silakan coba lagi.",data:null}}catch(e){return console.error("[rest/auth] Update profile error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat memperbarui profil.",data:null}}}async function Rb(t){console.log("[rest/auth] resend verification email for:",t);try{const e=await fetch(`${Fr}/auth/resend-verification`,{method:"POST",headers:_i,body:JSON.stringify({email:t})});if(!e.ok){let r;try{r=await e.json()}catch{return{success:!1,error:`Gagal mengirim ulang email verifikasi. Kode error: ${e.status}`,data:null}}return{success:!1,error:r.message||"Gagal mengirim ulang email verifikasi. Silakan coba lagi.",data:null}}const a=await e.json();return a.status!=="success"?{success:!1,error:a.message||"Gagal mengirim ulang email verifikasi. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}}catch(e){return console.error("[rest/auth] Resend verification email error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat mengirim ulang email verifikasi.",data:null}}}async function Bb(t){console.log("[rest/auth] check latest status for:",t);try{const e=await fetch(`${Fr}/auth/check-status`,{method:"POST",headers:_i,body:JSON.stringify({email:t})});if(!e.ok){let r;try{r=await e.json()}catch{return{success:!1,error:`Gagal memeriksa status. Kode error: ${e.status}`,data:null}}return{success:!1,error:r.message||"Gagal memeriksa status. Silakan coba lagi.",data:null}}const a=await e.json();return a.status!=="success"?{success:!1,error:a.message||"Gagal memeriksa status. Silakan coba lagi.",data:null}:{success:!0,error:null,data:a.data}}catch(e){return console.error("[rest/auth] Check status error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat memeriksa status.",data:null}}}const Ob=[];Ob.reduce((t,e)=>(t[e.role]=e,t),{});const Ub=[["expires_at"],["tokens","expires_at"],["data","expires_at"],["data","tokens","expires_at"],["data","data","expires_at"],["data","data","tokens","expires_at"]],Hb=[["expires_in"],["tokens","expires_in"],["data","expires_in"],["data","tokens","expires_in"],["data","data","expires_in"],["data","data","tokens","expires_in"]];function xu(t,e){let a=t;for(const r of e){if(a==null)return null;a=a[r]}return a??null}function Kb(t){if(!t)return null;for(const e of Ub){const a=xu(t,e);if(a!==null)return{value:a,relative:!1}}for(const e of Hb){const a=xu(t,e);if(a!==null)return{value:a,relative:!0}}return null}function Gb(t={}){return{html:`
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
    `,afterRender:({navigate:e,auth:a})=>{const r=document.querySelector('[data-form="login"]');document.querySelectorAll("[data-quick-login]"),r&&r.addEventListener("submit",n=>{n.preventDefault();const s=new FormData(r),o=Object.fromEntries(s.entries()),l=r.querySelector('button[type="submit"]');mt(l,async()=>{var d,c,f,g,w,p,v,b,A,L,_,S,k,$,M,H,D,R,Y,T,j,O,q,Z,se,ce,Q,pe,ae;try{const ne=await Ib(o);if(!(ne!=null&&ne.success)||!(ne!=null&&ne.data))throw(d=ne==null?void 0:ne.error)!=null&&d.includes("ditangguhkan")||(c=ne==null?void 0:ne.error)!=null&&c.includes("suspended")?new Error("Akun Anda telah ditangguhkan. Silakan hubungi administrator untuk informasi lebih lanjut."):new Error((ne==null?void 0:ne.error)||"Gagal masuk. Silakan coba lagi.");console.log("[pages/login] login API success");let y=null;(f=ne.data)!=null&&f.token?y=ne.data.token:(w=(g=ne.data)==null?void 0:g.tokens)!=null&&w.access_token?y=ne.data.tokens.access_token:(p=ne.data)!=null&&p.access_token?y=ne.data.access_token:(b=(v=ne.data)==null?void 0:v.data)!=null&&b.token?y=ne.data.data.token:(_=(L=(A=ne.data)==null?void 0:A.data)==null?void 0:L.tokens)!=null&&_.access_token&&(y=ne.data.data.tokens.access_token);const B=((k=(S=ne.data)==null?void 0:S.tokens)==null?void 0:k.refresh_token)??(($=ne.data)==null?void 0:$.refresh_token)??((D=(H=(M=ne.data)==null?void 0:M.data)==null?void 0:H.tokens)==null?void 0:D.refresh_token)??null;y&&(a.setToken(y),console.log("[pages/login] access token stored in Auth")),B&&typeof a.setRefreshToken=="function"&&(a.setRefreshToken(B),console.log("[pages/login] refresh token stored in Auth"));const W=Kb(ne);if(W){const Le=a.setTokenExpiry(W.value,{relative:W.relative});Le&&console.log("[pages/login] token expiry stored",new Date(Le).toISOString())}const J=await qf();if(!(J!=null&&J.success)||!(J!=null&&J.data))throw(R=J==null?void 0:J.error)!=null&&R.includes("ditangguhkan")||(Y=J==null?void 0:J.error)!=null&&Y.includes("suspended")?new Error("Akun Anda telah ditangguhkan. Silakan hubungi administrator untuk informasi lebih lanjut."):new Error((J==null?void 0:J.error)||"Gagal mengambil data profil.");const V=J.data;if((V==null?void 0:V.user_status)===2)throw new Error("Akun Anda telah ditangguhkan. Silakan hubungi administrator untuk informasi lebih lanjut.");const re=(V==null?void 0:V.email_verified)??(V==null?void 0:V.verified_email)??((T=V==null?void 0:V.meta)==null?void 0:T.email_verified)??((j=V==null?void 0:V.meta)==null?void 0:j.verified_email)??!0,fe=(V==null?void 0:V.role)??((q=(O=ne.data)==null?void 0:O.user)==null?void 0:q.role)??"member",me=(V==null?void 0:V.approved)??((Z=V==null?void 0:V.meta)==null?void 0:Z.approved)??((se=V==null?void 0:V.meta)!=null&&se.approval_status?V.meta.approval_status==="approved":void 0)??(typeof(V==null?void 0:V.status)=="number"?V.status===1:void 0)??!0,be={role:fe,name:((Q=(ce=ne.data)==null?void 0:ce.user)==null?void 0:Q.name)??(V==null?void 0:V.name)??"Anggota Pramuka",email:((ae=(pe=ne.data)==null?void 0:pe.user)==null?void 0:ae.email)??(V==null?void 0:V.email)??o.email,profile:{kwardaId:(V==null?void 0:V.kwarda_id)??ql.id,kwardaName:(V==null?void 0:V.kwarda_name)??ql.nama,kwarda:(V==null?void 0:V.kwarda_name)??ql.nama,approved:me}};if(console.log("[pages/login] profile fetched",{role:be.role,emailVerified:re,approved:me}),a.login(be),a.setApproved(me),!re){console.log("[pages/login] email not verified, redirecting to /verify-email"),e("/verify-email");return}if(fe!=="member"&&!me){console.log("[pages/login] user not approved, redirecting to /waiting-approval"),e("/waiting-approval");return}console.log("[pages/login] login complete, redirecting to dashboard"),ge({title:"Berhasil masuk",message:"Selamat datang kembali.",type:"success"}),e("/dashboard")}catch(ne){try{Ue({title:"Gagal Masuk",message:ne.message??"Terjadi kesalahan saat memproses permintaan."})}catch(y){console.error("Error showing modal:",y),ge({title:"Gagal Masuk",message:ne.message??"Terjadi kesalahan saat memproses permintaan.",type:"error"})}}})})}}}async function If({navigate:t,redirectDelay:e=600,silentToast:a=!1}={}){const r=typeof ue.getToken=="function"?ue.getToken():null,n=typeof ue.getRefreshToken=="function"?ue.getRefreshToken():null;console.log("[logout-flow] perform logout",{hasAccessToken:!!r,hasRefreshToken:!!n});try{const s=await Db();!(s!=null&&s.success)&&!(s!=null&&s.skipped)?console.warn("[logout-flow] API logout failed:",s==null?void 0:s.error):s!=null&&s.skipped&&console.info("[logout-flow] API logout skipped:",s==null?void 0:s.error)}catch(s){console.error("[logout-flow] API logout error:",s)}ue.logout(),console.log("[logout-flow] local auth cleared"),a||ge({title:"Berhasil keluar",message:"Sampai jumpa kembali.",type:"info"});try{await un(e)}catch{}typeof t=="function"?t("/login",{replace:!0}):window.location.href="/login"}function zb(t={}){return{html:`
      <section class="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl">
        <div class="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <i class="ri-logout-circle-line text-2xl"></i>
        </div>
        <h1 class="text-xl font-semibold text-slate-900">Keluar dari sesi</h1>
        <p class="text-sm text-slate-600">Menutup sesi akun Anda dan mengarahkan ke halaman masuk.</p>
      </section>
    `,afterRender:async({navigate:e})=>{await If({navigate:e})}}}function Wb(t={}){return{html:`
      <section class="space-y-10">
        <header class="text-center">
          <h1 class="text-3xl font-semibold text-slate-900">Pilih Jenis Akun</h1>
          <p class="mt-3 text-sm text-slate-600">Registrasi sesuai peran untuk mendapatkan akses yang tepat.</p>
        </header>
        <div class="grid gap-6 md:grid-cols-2">
          ${[{icon:"ri-shield-user-line",title:"Admin KGA",description:"Kelola admin KGA dan monitoring anggota.",path:"/register/kga"},{icon:"ri-community-line",title:"Admin Kwarda",description:"Akses penuh data wilayah dan validasi anggota.",path:"/register/kwarda"},{icon:"ri-store-2-line",title:"Mitra Produksi",description:"Kolaborasi produksi dan distribusi merchandise resmi.",path:"/register/mitra"},{icon:"ri-user-add-line",title:"Anggota",description:"Akses katalog produk dan informasi kegiatan.",path:"/register/anggota"}].map(a=>`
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
    `}}const Gd={"Content-Type":"application/json"};async function Vb(t){console.log("[rest/registration] register Anggota",t);try{const e=await fetch(`${Fr}/auth/register/anggota`,{method:"POST",headers:Gd,body:JSON.stringify({email:t.email,password:t.password,nama_lengkap:t.fullName,nip_pramuka:t.nip,tingkat_keanggotaan:t.membershipLevel,alamat_lengkap:t.address,tanggal_lahir:t.birthDate,nik:t.nik,kwarda_id:t.kwarda})});if(!e.ok){let r;try{r=await e.json()}catch{return{success:!1,error:`Gagal mendaftar anggota. Kode error: ${e.status}`,data:null}}return{success:!1,error:r.message||"Gagal mendaftar anggota. Silakan coba lagi.",data:null}}const a=await e.json();if(a.status!=="success")throw new Error(a.message||"Gagal mendaftar anggota. Silakan coba lagi.");return a.data}catch(e){return console.error("[rest/registration] Register Anggota error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat registrasi anggota.",data:null}}}async function Jb(t){console.log("[rest/registration] register Mitra",t);try{const e=new FormData;e.append("nama_perusahaan",t.entityName||""),e.append("alamat_perusahaan",t.companyAddress||""),e.append("alamat_gudang",t.warehouseAddress||""),e.append("telepon_perusahaan",t.companyPhone||""),e.append("email_perusahaan",t.companyEmail||""),e.append("rekening",t.rekening||""),t.nibDocument instanceof File?e.append("nibDocument",t.nibDocument):t.nibDocument&&typeof t.nibDocument=="object"&&"files"in t.nibDocument&&t.nibDocument.files[0]&&e.append("nibDocument",t.nibDocument.files[0]),t.npwpDocument instanceof File?e.append("npwpDocument",t.npwpDocument):t.npwpDocument&&typeof t.npwpDocument=="object"&&"files"in t.npwpDocument&&t.npwpDocument.files[0]&&e.append("npwpDocument",t.npwpDocument.files[0]),e.append("nama_pic",t.picName||""),e.append("no_ktp",t.picIdNumber||""),e.append("alamat_pic",t.picAddress||""),e.append("telepon_pic",t.picPhone||""),e.append("email",t.picEmail||""),e.append("password",t.password||"");const a=await fetch(`${Fr}/auth/register/mitra`,{method:"POST",body:e});if(!a.ok){let n;try{n=await a.json()}catch{throw new Error(`Gagal mendaftar mitra. Kode error: ${a.status}`)}throw new Error(n.message||"Gagal mendaftar mitra. Silakan coba lagi.")}const r=await a.json();if(r.status!=="success")throw new Error(r.message||"Gagal mendaftar mitra. Silakan coba lagi.");return{success:!0,message:r.message??"Registrasi berhasil.",data:r.data}}catch(e){return console.error("[rest/registration] Register Mitra error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat registrasi mitra.",data:null}}}async function Yb(t){console.log("[rest/registration] register Kwarda",t);try{const e=await fetch(`${Fr}/auth/register/kwarda`,{method:"POST",headers:Gd,body:JSON.stringify({email:t.email,password:t.password,nama_lengkap:t.fullName,nip_pramuka:t.nip,alamat_lengkap:t.address,tanggal_lahir:t.birthDate,nik:t.nik,kwarda_id:t.kwarda})});if(!e.ok){const r={success:!1};let n;try{n=await e.json(),r.error=n.message||"Gagal mendaftar admin kwarda. Silakan coba lagi."}catch{r.error=`Gagal mendaftar admin kwarda. Kode error: ${e.status}`}return r}const a=await e.json();return a.status!=="success"?(a.success=!1,a.error=a.message):a.success=!0,a}catch(e){return console.error("[rest/registration] Register Kwarda error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat registrasi admin kwarda.",data:null}}}async function Xb(t){console.log("[rest/registration] register KGA",t);try{const e=await fetch(`${Fr}/auth/register/kga`,{method:"POST",headers:Gd,body:JSON.stringify({email:t.email,password:t.password,nama_lengkap:t.fullName,tanggal_lahir:t.birthDate,alamat:t.address,nik:t.nik})});if(!e.ok){let r;try{r=await e.json()}catch{throw new Error(`Gagal mendaftar admin kga. Kode error: ${e.status}`)}throw new Error(r.message||"Gagal mendaftar admin kga. Silakan coba lagi.")}const a=await e.json();if(a.status!=="success")throw new Error(a.message||"Gagal mendaftar admin kga. Silakan coba lagi.");return{success:!0,message:a.message??"Registrasi berhasil.",data:a.data}}catch(e){return console.error("[rest/registration] Register KGA error:",e),{success:!1,error:e.message||"Terjadi kesalahan saat registrasi admin kga.",data:null}}}function Pi(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",yu):yu()}function yu(){const t=window.location.pathname;t.includes("/register/kga")?Zb():t.includes("/register/kwarda")?Qb():t.includes("/register/mitra")?e2():t.includes("/register/anggota")&&t2()}function Zb(){const t=document.querySelector('[data-form="register-kga"]');if(!t)return;Object.entries({email:"kga.demo@example.com",password:"DemoPassword123!",fullName:"Administrator KGA Demo",birthDate:"1985-05-15",address:"Jl. Pramuka No. 1, Jakarta Pusat",nik:"3273123456789012"}).forEach(([a,r])=>{const n=t.querySelector(`[name="${a}"]`);n&&(n.value=r)})}function Qb(){const t=document.querySelector('[data-form="register-kwarda"]');if(!t)return;Object.entries({email:"kwarda.demo@example.com",password:"DemoPassword123!",fullName:"Administrator Kwarda Demo",nip:"KWARD-2023-001",membershipLevel:"KWARDA",address:"Jl. Kwarda No. 1, Semarang",birthDate:"1980-07-22",nik:"3374012345678901"}).forEach(([r,n])=>{const s=t.querySelector(`[name="${r}"]`);s&&s.type!=="file"&&(s.value=n)});const a=t.querySelector('select[name="kwarda"]');a&&a.options.length>1&&(a.selectedIndex=1)}function e2(){const t=document.querySelector('[data-form="register-mitra"]');if(!t)return;Object.entries({entityName:"CV. Demo Mitra Produksi",companyPhone:"+6281234567890",companyAddress:"Jl. Industri No. 123, Bandung",warehouseAddress:"Gudang Demo, Jl. Gudang No. 45, Bandung",companyEmail:"demo@mitraproduksi.com",picName:"PIC Demo Perusahaan",picIdNumber:"3273012345678901",picAddress:"Rumah PIC Demo, Jl. PIC No. 78, Bandung",picPhone:"+6282123456789",picEmail:"pic@demo.com"}).forEach(([a,r])=>{const n=t.querySelector(`[name="${a}"]`);n&&n.type!=="file"&&(n.value=r)})}function t2(){const t=document.querySelector('[data-form="register-anggota"]');if(!t)return;Object.entries({email:"anggota.demo@example.com",password:"DemoPassword123!",fullName:"Anggota Pramuka Demo",nip:"ANG-2023-001",address:"Jl. Anggota No. 10, Surabaya",birthDate:"2000-03-10",nik:"3578012345678901"}).forEach(([n,s])=>{const o=t.querySelector(`[name="${n}"]`);o&&o.type!=="file"&&(o.value=s)});const a=t.querySelector('select[name="membershipLevel"]');a&&(a.value="GUDEP");const r=t.querySelector('select[name="kwarda"]');r&&r.options.length>1&&(r.selectedIndex=1)}Pi();const a2=[{name:"email",label:"Email",type:"email",autocomplete:"email",required:!0},{name:"password",label:"Password",type:"password",autocomplete:"new-password",required:!0},{name:"fullName",label:"Nama Lengkap",type:"text",autocomplete:"name",required:!0},{name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0},{name:"address",label:"Alamat",type:"text",required:!0},{name:"nik",label:"Nomor NIK (opsional)",type:"text",required:!1}];function r2(t={}){return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Admin KGA</h1>
          <p class="text-sm text-slate-600">Isi data berikut untuk mengajukan akses sebagai Admin KGA.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-kga">
          ${n2(a2)}
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Admin KGA
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:e})=>{Pi();const a=document.querySelector('[data-form="register-kga"]');a&&a.addEventListener("submit",r=>{r.preventDefault();const n=new FormData(a),s=Object.fromEntries(n.entries()),o=a.querySelector('button[type="submit"]');mt(o,async()=>{try{const l=await Xb(s);if(!l.success){Ue({title:"Registrasi gagal",message:l.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Permohonan Admin KGA menunggu verifikasi.",type:"success"}),e("/verify-email?email="+encodeURIComponent(s.email))}catch(l){Ue({title:"Registrasi gagal",message:l.message??"Terjadi kendala saat mengirim data."})}})})}}}function n2(t){return t.map(e=>`
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-slate-700" for="${e.name}">${e.label}${e.required?" *":""}</label>
          <input
            id="${e.name}"
            name="${e.name}"
            type="${e.type}"
            ${e.autocomplete?`autocomplete="${e.autocomplete}"`:""}
            ${e.required?"required":""}
            class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
      `).join("")}async function zd(t={}){const a=`/kwarda?status=${t.status||"aktif"}`;try{console.log("[rest/kwarda] fetch kwarda list",{endpoint:a,params:t}),await un(700);const{response:r,payload:n}=await Te(a,{method:"GET"});if(!r.ok)throw new Error((n==null?void 0:n.message)??`HTTP error! status: ${r.status}`);if((n==null?void 0:n.status)!=="success")throw new Error((n==null?void 0:n.message)||"Gagal mengambil data kwarda");if(console.log("result : ",n),n.data&&Array.isArray(n.data))return n.data.map(s=>({id:s.id,nama:s.nama_kwarda||s.nama}));if(n.data&&n.data.items&&Array.isArray(n.data.items))return n.data.items.map(s=>({id:s.id,nama:s.nama_kwarda||s.nama}));throw new Error("Format data kwarda tidak dikenal")}catch(r){throw console.error("[rest/kwarda] Error fetching kwarda list:",r),r}}async function s2(t={}){let e=[];try{e=await zd()}catch(r){console.error("Error fetching kwarda list:",r),ge({title:"Gagal memuat data",message:"Tidak dapat memuat daftar Kwarda, coba lagi nanti.",type:"error"})}Array.isArray(e)||(e=[]);const a=new Map(e.map(r=>[r.id,r.nama]));return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Admin Kwarda</h1>
          <p class="text-sm text-slate-600">Data ini akan diverifikasi oleh tim pusat sebelum akun aktif.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-kwarda">
          ${Tn({name:"email",label:"Email",type:"email",required:!0,autocomplete:"email"})}
          ${Tn({name:"password",label:"Password",type:"password",required:!0,autocomplete:"new-password"})}
          ${Tn({name:"fullName",label:"Nama Lengkap",type:"text",required:!0,autocomplete:"name"})}
          ${Tn({name:"nip",label:"NIP Pramuka",type:"text",required:!0})}
          ${Tn({name:"membershipLevel",label:"Tingkat Keanggotaan",type:"text",required:!0,value:"KWARDA",readonly:!0})}
          ${Tn({name:"address",label:"Alamat Lengkap",type:"text",required:!0,autocomplete:"street-address"})}
          ${Tn({name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0})}
          ${Tn({name:"nik",label:"NIK (opsional)",type:"text"})}
          <div class="md:col-span-2 flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="kwarda">Pilih Kwarda *</label>
            <select id="kwarda" name="kwarda" required class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200">
              <option value="">Pilih wilayah</option>
              ${Array.isArray(e)?e.map(r=>`<option value="${r.id}">${r.nama}</option>`).join(""):""}
            </select>
          </div>
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Admin Kwarda
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:r})=>{Pi();const n=document.querySelector('[data-form="register-kwarda"]');n&&n.addEventListener("submit",s=>{s.preventDefault();const o=new FormData(n),l=Object.fromEntries(o.entries());l.kwarda&&(l.kwardaName=a.get(l.kwarda)??"");const d=n.querySelector('button[type="submit"]');mt(d,async()=>{try{const c=await Yb(l);if(!c.success){console.log("register-kwarda.js gaga : ",c),Ue({title:"Registrasi gagal",message:c.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Permohonan Admin Kwarda sedang diproses.",type:"success"}),r("/verify-email?email="+encodeURIComponent(l.email))}catch(c){Ue({title:"Registrasi gagal",message:c.message??"Terjadi kendala saat mengirim data."})}})})}}}function Tn({name:t,label:e,type:a,required:r,autocomplete:n,value:s,readonly:o}){return`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${t}">${e}${r?" *":""}</label>
      <input
        id="${t}"
        name="${t}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${r?"required":""}
        ${s?`value="${s}"`:""}
        ${o?"readonly":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${o?"bg-slate-50 text-slate-500":""}"
      />
    </div>
  `}function i2(t={}){return{html:`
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
              ${qa({name:"entityName",label:"Nama Entitas / Perusahaan",type:"text",required:!0})}
              ${qa({name:"companyPhone",label:"No. Telp Perusahaan",type:"tel",required:!0})}
              <div class="md:col-span-2">
                ${qa({name:"companyAddress",label:"Alamat Perusahaan",type:"textarea",required:!0,placeholder:"Tuliskan alamat kantor pusat atau domisili usaha."})}
              </div>
              <div class="md:col-span-2">
                ${qa({name:"warehouseAddress",label:"Alamat Gudang",type:"textarea",required:!0,placeholder:"Cantumkan lokasi gudang penyimpanan utama."})}
              </div>
              ${qa({name:"companyEmail",label:"Email Perusahaan",type:"email",required:!0})}
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Lampiran / Dokumen Perusahaan</h2>
              <p class="text-sm text-slate-500">Unggah dokumen legal perusahaan dalam format PDF atau gambar.</p>
            </div>
            <div class="grid gap-6 md:grid-cols-2">
              ${qa({name:"nibDocument",label:"NIB (Nomor Induk Berusaha)",type:"file",required:!0,accept:".pdf,.jpg,.jpeg,.png",hint:"Maksimal 5 MB, format PDF/JPG/PNG."})}
              ${qa({name:"npwpDocument",label:"NPWP",type:"file",required:!0,accept:".pdf,.jpg,.jpeg,.png",hint:"Maksimal 5 MB, format PDF/JPG/PNG."})}
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Penanggung Jawab / PIC</h2>
              <p class="text-sm text-slate-500">Data kontaktor utama yang akan berkoordinasi dengan tim kami.</p>
            </div>
            <div class="grid gap-6 md:grid-cols-2">
              ${qa({name:"picName",label:"Nama PIC",type:"text",required:!0})}
              ${qa({name:"picIdNumber",label:"No KTP",type:"text",required:!0})}
              <div class="md:col-span-2">
                ${qa({name:"picAddress",label:"Alamat PIC",type:"textarea",required:!0,placeholder:"Tuliskan alamat domisili lengkap penanggung jawab."})}
              </div>
              ${qa({name:"picPhone",label:"Nomor telepon PIC",type:"tel",required:!0})}
              ${qa({name:"picEmail",label:"Email PIC",type:"email",required:!0})}
              ${qa({name:"password",label:"Password Akun",type:"password",required:!0,autocomplete:"new-password"})}
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold text-slate-900">Rekening Pembayaran</h2>
              <p class="text-sm text-slate-500">Digunakan untuk transaksi pencairan hasil produksi.</p>
            </div>
            <div class="md:col-span-2">
              ${qa({name:"rekening",label:"Nomor Rekening & Bank",type:"textarea",required:!0,placeholder:"Contoh: Bank Mandiri 1234567890 a.n. PT Maju Jaya"})}
            </div>
          </div>

          <div>
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Kirim Pengajuan Mitra
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:e})=>{Pi();const a=document.querySelector('[data-form="register-mitra"]');a&&a.addEventListener("submit",r=>{r.preventDefault();const n=new FormData(a),s=Object.fromEntries(n.entries()),o=a.querySelector('button[type="submit"]');mt(o,async()=>{try{const l=await Jb(s);if(!l.success){Ue({title:"Registrasi gagal",message:l.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Mitra akan dihubungi setelah verifikasi.",type:"success"}),e("/verify-email?email="+encodeURIComponent(s.picEmail||s.companyEmail))}catch(l){Ue({title:"Registrasi gagal",message:l.message??"Terjadi kendala saat mengirim data."})}})})}}}function qa({name:t,label:e,type:a="text",required:r,autocomplete:n,placeholder:s,accept:o,hint:l}){const d=" *",c="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200";return a==="textarea"?`
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" for="${t}">${e}${d}</label>
        <textarea
          id="${t}"
          name="${t}"
          rows="3"
          required
          ${s?`placeholder="${s}"`:""}
          class="${c} h-28 resize-none"
        ></textarea>
        ${l?`<p class="text-xs text-slate-500">${l}</p>`:""}
      </div>
    `:a==="file"?`
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" for="${t}">${e}${d}</label>
        <input
          id="${t}"
          name="${t}"
          type="file"
          ${o?`accept="${o}"`:""}
          required
          class="block w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-primary-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
        />
        ${l?`<p class="text-xs text-slate-500">${l}</p>`:""}
      </div>
    `:`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${t}">${e}${d}</label>
      <input
        id="${t}"
        name="${t}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${s?`placeholder="${s}"`:""}
        required
        class="${c}"
      />
      ${l?`<p class="text-xs text-slate-500">${l}</p>`:""}
    </div>
  `}const o2=["GUDEP","KWARAN","KWARCAB","KWARDA","KWARNAS"];async function l2(t={}){let e=[];try{e=await zd()}catch(r){console.error("Error fetching kwarda list:",r),ge({title:"Gagal memuat data",message:"Tidak dapat memuat daftar Kwarda, coba lagi nanti.",type:"error"})}Array.isArray(e)||(e=[]);const a=new Map(e.map(r=>[r.id,r.nama]));return{html:`
      <section class="mx-auto flex max-w-3xl flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <header class="space-y-2">
          <h1 class="text-2xl font-semibold text-slate-900">Registrasi Anggota</h1>
          <p class="text-sm text-slate-600">Masukkan data lengkap untuk keperluan verifikasi keanggotaan.</p>
        </header>
        <form class="grid gap-6 md:grid-cols-2" data-form="register-anggota">
          ${Qn({name:"email",label:"Email",type:"email",required:!0,autocomplete:"email"})}
          ${Qn({name:"password",label:"Password",type:"password",required:!0,autocomplete:"new-password"})}
          ${Qn({name:"fullName",label:"Nama Lengkap",type:"text",required:!0,autocomplete:"name"})}
          ${Qn({name:"nip",label:"NIP Pramuka",type:"text",required:!0})}
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="membershipLevel">Tingkat Keanggotaan *</label>
            <select id="membershipLevel" name="membershipLevel" required class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200">
              <option value="">Pilih tingkat</option>
              ${o2.map(r=>`<option value="${r}">${r}</option>`).join("")}
            </select>
          </div>
          ${Qn({name:"address",label:"Alamat Lengkap",type:"text",required:!0,autocomplete:"street-address"})}
          ${Qn({name:"birthDate",label:"Tanggal Lahir",type:"date",required:!0})}
          ${Qn({name:"nik",label:"NIK (opsional)",type:"text",required:!1})}
          <div class="md:col-span-2 flex flex-col gap-2">
            <label class="text-sm font-medium text-slate-700" for="kwarda">Pilih Kwarda *</label>
            <select id="kwarda" name="kwarda" required class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200">
              <option value="">Pilih wilayah</option>
              ${Array.isArray(e)?e.map(r=>`<option value="${r.id}">${r.nama}</option>`).join(""):""}
            </select>
          </div>
          <div class="md:col-span-2">
            <button type="submit" class="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2">
              Daftar Anggota
            </button>
          </div>
        </form>
      </section>
    `,afterRender:({navigate:r})=>{Pi();const n=document.querySelector('[data-form="register-anggota"]');n&&n.addEventListener("submit",s=>{s.preventDefault();const o=new FormData(n),l=Object.fromEntries(o.entries());l.kwarda&&(l.kwardaName=a.get(l.kwarda)??"");const d=n.querySelector('button[type="submit"]');mt(d,async()=>{try{const c=await Vb(l);if(!c.success){Ue({title:"Registrasi gagal",message:c.error??"Terjadi kendala saat mengirim data."});return}ge({title:"Registrasi dikirim",message:"Akun Anda menunggu approval dari Kwarda.",type:"success"}),r("/verify-email?email="+encodeURIComponent(l.email))}catch(c){Ue({title:"Registrasi gagal",message:c.message??"Terjadi kendala saat mengirim data."})}})})}}}function Qn({name:t,label:e,type:a,required:r,autocomplete:n}){return`
    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium text-slate-700" for="${t}">${e}${r?" *":""}</label>
      <input
        id="${t}"
        name="${t}"
        type="${a}"
        ${n?`autocomplete="${n}"`:""}
        ${r?"required":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
      />
    </div>
  `}function d2(t={}){return{html:`
      <section class="mx-auto flex max-w-lg flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <i class="ri-mail-check-line text-2xl"></i>
        </div>
        <h1 class="text-2xl font-semibold text-slate-900">Verifikasi Email</h1>
        <p class="text-sm text-slate-600">Kami telah mengirim email verifikasi ke <span class="font-semibold" id="email-display">${t.searchParams.get("email")||"email@anda.com"}</span>. Silakan cek inbox atau folder spam untuk menyelesaikan proses aktivasi akun.</p>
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
    `,afterRender:({params:e,searchParams:a})=>{const r=document.querySelector('[data-action="resend-email"]');if(!r)return;let s=a.get("email");if(!s){const l=ue.getProfile();s=l==null?void 0:l.email}if(!s){ge({title:"Email tidak ditemukan",message:"Silakan login kembali atau daftar ulang.",type:"error"});return}const o=document.getElementById("email-display");o&&(o.textContent=s),r.addEventListener("click",()=>{mt(r,async()=>{try{await Rb(s),ge({title:"Email dikirim ulang",message:"Periksa kotak masuk Anda dalam beberapa menit.",type:"success"})}catch(l){ge({title:"Gagal mengirim ulang email",message:l.message,type:"error"})}})})}}}function c2(t={}){return{html:`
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
    `,afterRender:()=>{const e=document.querySelector('[data-action="refresh-status"]');e&&e.addEventListener("click",()=>{mt(e,async()=>{try{const a=ue.getProfile(),r=a==null?void 0:a.email;if(!r)throw new Error("Email tidak ditemukan. Silakan login kembali.");const n=await Bb(r);if(!n.success)throw new Error(n.error??"Tidak dapat memeriksa status akun.");const s=n.data??{};if(s.approved){ge({title:"Akun aktif",message:"Status Anda sudah aktif. Anda akan diarahkan ke dashboard.",type:"success"}),setTimeout(()=>{window.location.href="/dashboard"},1200);return}Ue({title:"Status Akun",message:s.message??"Akun Anda belum aktif. Silakan tunggu persetujuan dari administrator.",actions:[{label:"Tutup",type:"default"}]})}catch(a){Ue({title:"Gagal memeriksa status",message:a.message??"Terjadi kesalahan saat memeriksa status akun."})}})})}}}function u2(t={}){return{html:`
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
    `,afterRender:()=>{const e=document.querySelector('[data-form="forgot-password"]');e&&e.addEventListener("submit",a=>{a.preventDefault();const r=new FormData(e),n=Object.fromEntries(r.entries()),s=e.querySelector('button[type="submit"]');mt(s,async()=>{var o;try{const l=(n.email??"").trim();if(!l)throw new Error("Email wajib diisi.");const d=await Cf(l);if(!d.success)throw new Error(d.error??"Tidak dapat mengirim link reset password.");Ue({title:"Cek Email",message:((o=d.data)==null?void 0:o.message)??"Kami telah mengirimkan tautan reset password. Silakan cek kotak masuk atau folder spam.",actions:[{label:"Tutup",type:"default"}]}),e.reset()}catch(l){Ue({title:"Permintaan gagal",message:l.message??"Tidak dapat memproses permintaan reset."})}})})}}}const p2=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function f2(t={}){const a=((t==null?void 0:t.searchParams)instanceof URLSearchParams?t.searchParams:new URLSearchParams(window.location.search)).get("token")??"",r=!!a;return{html:`
      <section class="mx-auto flex max-w-md flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <div class="space-y-2 text-center">
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <i class="ri-lock-password-line text-2xl"></i>
          </div>
          <h1 class="text-2xl font-semibold text-slate-900">Reset Password</h1>
          <p class="text-sm text-slate-600">${r?"Masukkan password baru yang kuat untuk akun Anda.":"Permintaan reset password tidak valid. Silakan kirim ulang tautan melalui formulir yang tersedia."}</p>
        </div>
        <form class="flex flex-col gap-4" data-form="reset-password">
          <input type="hidden" name="token" value="${p2(a)}" />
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
    `,afterRender:()=>{const s=document.querySelector('[data-form="reset-password"]');if(!s)return;const o=s.querySelector('button[type="submit"]');if(!r){Ue({title:"Token tidak tersedia",message:"Link reset password tidak valid atau telah kedaluwarsa. Silakan kirim ulang permintaan melalui halaman reset password."}),o==null||o.setAttribute("disabled","disabled");return}s.addEventListener("submit",l=>{var f,g;l.preventDefault();const d=(((f=s.elements.password)==null?void 0:f.value)??"").trim(),c=(((g=s.elements.confirm_password)==null?void 0:g.value)??"").trim();mt(o,async()=>{var w;try{if(d.length<8)throw new Error("Password minimal 8 karakter.");if(d!==c)throw new Error("Password dan konfirmasi tidak cocok.");const p=await Mb(a,d);if(!p.success)throw new Error(p.error??"Gagal mereset password.");ge({title:"Password berhasil diperbarui",message:((w=p.data)==null?void 0:w.message)??"Anda bisa masuk menggunakan password baru Anda.",type:"success"}),s.reset(),setTimeout(()=>{window.location.href="/login"},1500)}catch(p){Ue({title:"Reset gagal",message:p.message??"Tidak dapat memproses reset password."})}})})}}}function m2(t={}){return{html:`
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
    `}}function Wd(t){const e=(t.categories??[]).slice(0,3),a=t.thumbnail||t.image||"/dummy/products/seragam.svg",r=t.slug?`/product/${t.slug}`:"#",n=Fd(t);return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <a href="${r}" data-link class="relative block h-48 w-full overflow-hidden bg-slate-100">
        <img src="${a}" alt="${t.name}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
      </a>
      <div class="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-400">Produk</p>
          <h3 class="text-xl font-semibold text-slate-900">${t.name}</h3>
        </div>
        <div class="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-slate-500">
          ${e.length?e.map(s=>`<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">${s}</span>`).join(""):'<span class="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">- Belum ada kategori</span>'}
        </div>
        <p class="text-2xl font-bold text-primary-600">${Rd(n)}</p>
        <a href="${r}" data-link class="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Lihat detail
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function h2(t={}){const e=new URLSearchParams;Object.entries(t).forEach(([r,n])=>{n==null||n===""||e.set(r,String(n))});const a=e.toString();return a?`?${a}`:""}async function Vd(t={}){const{response:e,payload:a}=await Te(`/categories${h2(t)}`,{method:"GET"});if(!e.ok)throw new Error(a.message??"Gagal memuat daftar kategori.");return a.data??{items:[],meta:{}}}const g2="product",To="product_mitra",Mf=new Set(["admin_kga","super_admin"]);function ds(t){return t?t.toString().toLowerCase():typeof ue.getRole=="function"?(ue.getRole()??"anggota").toString().toLowerCase():"anggota"}function b2(t){const e=(t??"").toString().toLowerCase();return e==="mitra"||Mf.has(e)}function Jd(t,e){const a=ds(t);return(e??"").toString().toLowerCase()===To||a==="mitra"?"mitra":null}function Ni(t,e){const a=ds(t);return(e??"").toString().toLowerCase()===To&&b2(a)||a==="mitra"?To:Mf.has(a)?null:g2}function x2(t={}){return{html:`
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
            ${v2(3)}
          </div>
        </section>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-slate-900">Semua Produk</h2>
            <span class="text-sm text-slate-500"></span>
          </div>
          <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-product-grid>
            ${y2(6)}
          </div>
        </section>
      </section>
    `,afterRender:async({searchParams:e,navigate:a})=>{const r=document.querySelector("[data-product-search]");r&&r.addEventListener("submit",c=>{c.preventDefault();const g=(new FormData(r).get("q")??"").toString().trim(),w=r.querySelector('button[type="submit"]');mt(w,async()=>{await un(300),g&&a(`/product/search?q=${encodeURIComponent(g)}`)})});const n=document.querySelector("[data-category-chips]"),s=document.querySelector("[data-product-grid]"),o=ds(),l=((e==null?void 0:e.get("taxonomy"))??"").toString().trim(),d=Ni(o,l);try{const[c,f]=await Promise.all([Vd(L2(d)),Ud(S2(o,d))]),g=Array.isArray(c==null?void 0:c.items)?c.items:[],w=Array.isArray(f==null?void 0:f.items)?f.items:[];w2(n,g),k2(s,w)}catch(c){console.error("[productsPage] Failed to load products or categories",c),n&&(n.innerHTML='<div class="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">Kategori tidak dapat dimuat.</div>'),s&&(s.innerHTML='<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Gagal memuat produk. Silakan coba lagi nanti.</div>')}}}}function y2(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-80"></div>').join("")}function v2(t){return Array.from({length:t}).map(()=>`
        <div class="skeleton h-24"></div>
      `).join("")}function w2(t,e){if(t){if(!e.length){t.innerHTML='<div class="text-sm text-slate-500">Belum ada kategori.</div>';return}t.innerHTML=e.map(a=>{const r=a.taxonomy?`?taxonomy=${encodeURIComponent(a.taxonomy)}`:"";return`
          <a
            href="/product-category/${a.slug}${r}"
            data-link
            class="group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4 transition hover:border-primary-200 hover:shadow-md"
          >
            <div class="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100">
              <img src="${a.image||"https://1toko.my.id/media/1.png"}" alt="${a.name}" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="flex-1">
              <p class="text-sm font-semibold text-slate-900">${a.name}</p>
              <p class="text-xs text-slate-500">${a.description||"Deskripsi belum tersedia."}</p>
            </div>
            <i class="ri-arrow-right-line text-lg text-slate-400 transition group-hover:text-primary-500"></i>
          </a>
        `}).join("")}}function k2(t,e){if(t){if(!e.length){t.innerHTML='<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Belum ada produk dalam katalog.</div>';return}t.innerHTML=e.map(a=>Wd(a)).join("")}}function S2(t,e){const a={search:"",per_page:24};e&&(a.taxonomy=e);const r=Jd(t,e);r&&(a.type=r);const n=A2();return n&&["anggota","admin_kwarda"].includes(t)&&(a.kwarda_id=n),a}function L2(t){const e={per_page:6};return t&&(e.taxonomy=t),e}function A2(){if(typeof ue.getKwarda=="function"){const t=ue.getKwarda();return(t==null?void 0:t.id)??null}return null}function Rr(t=[]){if(!Array.isArray(t)||t.length===0)return"";const e=t.length-1;return`
    <nav class="text-sm text-slate-500" aria-label="Breadcrumb">
      <ol class="flex flex-wrap items-center gap-2">
        ${t.map((a,r)=>{const n=r===e,s=a.label??"";return s?n||!a.href?`<li class="flex items-center gap-2">
                <span class="font-medium text-slate-700">${s}</span>
              </li>`:`<li class="flex items-center gap-2">
              <a href="${a.href}" data-link class="text-slate-500 transition hover:text-primary-600">${s}</a>
              <i class="ri-arrow-right-s-line text-xs text-slate-400"></i>
            </li>`:""}).join("")}
      </ol>
    </nav>
  `}const Df="pramuka-app:cart";function _2(t={}){return{html:`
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
    `,afterRender:async({params:e,navigate:a,auth:r})=>{const n=e==null?void 0:e.slug;if(!n){Ue({title:"Produk tidak ditemukan",message:"Slug produk tidak valid."}),a("/products");return}const s=typeof(r==null?void 0:r.getRole)=="function"?r.getRole():ds(),o=Ni(s,""),l=Jd(s,o),d=await Ud(P2(n,o,l)),c=((d==null?void 0:d.items)??[]).find(R=>R.slug===n)??null;if(!c){Ue({title:"Produk tidak ditemukan",message:"Data produk mungkin telah dihapus."}),a("/products");return}const f=Array.isArray(c.categories)?c.categories:[],g=f.length?f.slice(0,3).join(", "):"Belum ditentukan",w=Fd(c,{role:s}),p=N2(s,c),v=f.slice(0,3).map(R=>`<span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">${R}</span>`).join(""),b=Ff(s),A=C2(b,c.type),L=document.querySelector("[data-product-detail]");if(!L)return;const _=[{label:"Beranda",href:"/"},{label:"Katalog Produk",href:"/products"},{label:c.name}];L.innerHTML=`
        ${Rr(_)}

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
              <div class="flex flex-wrap gap-2">${v||'<span class="text-xs text-slate-400">- Kategori belum tersedia</span>'}</div>
            </div>

            <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div class="space-y-2">
                <p class="text-xs font-semibold uppercase tracking-wide text-primary-600">${p}</p>
                <p class="text-3xl font-semibold text-primary-600">${Rd(w)}</p>
              </div>

              <dl class="mt-6 space-y-3 text-sm text-slate-600">
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-slate-500">SKU</dt>
                  <dd class="font-semibold text-slate-900">${c.sku||"Belum tersedia"}</dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-slate-500">Kategori</dt>
                  <dd class="font-semibold text-slate-900">${g}</dd>
                </div>
                <div class="flex items-center justify-between gap-3">
                  <dt class="text-slate-500">Status</dt>
                  <dd class="font-semibold text-slate-900">${c.status??"Draft"}</dd>
                </div>
              </dl>

              ${A?`<div class="mt-6 flex flex-wrap items-center gap-3">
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
          ${Array.isArray(c.description)?c.description.map(R=>`<p class="text-sm text-slate-600">${R}</p>`).join(""):`<p class="text-sm text-slate-600">${c.description??"Deskripsi belum tersedia."}</p>`}
        </div>
      `;const S=L.querySelector("[data-product-quantity-input]"),k=L.querySelector('[data-action="decrease-qty"]'),$=L.querySelector('[data-action="increase-qty"]');let M=1;function H(R){const Y=Number.parseInt(R,10),T=Number.isInteger(Y)&&Y>=1?Y:1;return M=T,S&&(S.value=T),T}k==null||k.addEventListener("click",R=>{R.preventDefault(),H(M-1)}),$==null||$.addEventListener("click",R=>{R.preventDefault(),H(M+1)}),S==null||S.addEventListener("change",R=>{H(R.target.value)});const D=L.querySelector('[data-action="add-to-cart"]');D&&D.addEventListener("click",()=>{const R=H((S==null?void 0:S.value)??M),Y={id:c.id,slug:c.slug,name:c.name,price:w,image:c.thumbnail||c.image||"/dummy/products/seragam.svg",quantity:R,categories:f,type:c.type},T=E2(Y);j2(T,a)})}}}function P2(t,e,a){const r={search:t,per_page:5};return e&&(r.taxonomy=e),a&&(r.type=a),r}function N2(t,e){const a=(t??"").toString().toLowerCase();return["mitra","admin_kga","super_admin"].includes(a)||(e==null?void 0:e.type)==="mitra"?"Harga Mitra":["anggota","admin_kwarda"].includes(a)?"Harga Kwarda":"Harga"}function $2(){if(typeof window>"u")return{items:[]};try{return JSON.parse(window.localStorage.getItem(Df))??{items:[]}}catch{return{items:[]}}}function T2(t){typeof window>"u"||window.localStorage.setItem(Df,JSON.stringify(t))}function E2(t){const e=$2(),a=e.items.find(n=>n.id===t.id);let r;return a?(a.quantity=Math.max(1,a.quantity+t.quantity),r={...a}):(e.items.push({...t}),r={...t}),T2(e),r}function j2(t,e){if(!t)return;const a=t.image||"/dummy/products/seragam.svg";Ue({message:`
      <div class="flex items-start gap-4">
        <div class="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
          <img src="${a}" alt="${t.name}" class="h-full w-full object-cover" loading="lazy" />
        </div>
        <div class="flex-1 space-y-1">
          <p class="text-base font-semibold text-slate-900">${t.name}</p>
          <p class="text-sm text-slate-500">Produk telah ditambahkan ke keranjang (${t.quantity??1}x).</p>
        </div>
      </div>
    `,confirmLabel:'<i class="ri-shopping-cart-2-line text-base"></i><span class="ml-2">Lihat Keranjang</span>',cancelLabel:'<i class="ri-refresh-line text-base"></i><span class="ml-2">Beli Lagi</span>',showIcon:!1,onConfirm:()=>{typeof e=="function"&&e("/keranjang")}})}function Ff(t){const e=(t??"").toString().toLowerCase();return e==="member"?"anggota":e}function C2(t,e){const a=Ff(t),r=(e??"").toLowerCase();return["anggota","mitra"].includes(a)?a===r:!1}function q2(t={}){return{html:`
      <section class="space-y-10" data-product-category>
        <div class="skeleton h-8 w-64"></div>
        <div class="skeleton h-40 w-full rounded-3xl"></div>
        <div class="skeleton h-80 w-full rounded-3xl"></div>
      </section>
    `,afterRender:async({params:e,searchParams:a,navigate:r})=>{const n=e==null?void 0:e.slug;if(!n){Ue({title:"Kategori tidak ditemukan",message:"Slug kategori produk tidak valid."}),r("/products");return}let s;try{const c=ds(),f=((a==null?void 0:a.get("taxonomy"))??"").toString().trim(),g=Ni(c,f);console.log("[productCategoryPage] fetch params",{slug:n,role:c,taxonomy:g}),s=await B0(n,I2({taxonomy:g}))}catch(c){Ue({title:"Kategori tidak ditemukan",message:(c==null?void 0:c.message)??"Kategori belum tersedia."}),r("/categories");return}const o=(s==null?void 0:s.category)??null;if(!o){Ue({title:"Kategori tidak ditemukan",message:"Kategori tidak tersedia."}),r("/categories");return}const l=Array.isArray(s==null?void 0:s.items)?s.items:[],d=document.querySelector("[data-product-category]");d&&(d.innerHTML=`
        ${Rr([{label:"Beranda",href:"/"},{label:"Katalog Produk",href:"/products"},{label:o.name}])}

        <header class="grid gap-6 rounded-3xl bg-white p-8 shadow-xl lg:grid-cols-[1.6fr_1fr]">
          <div class="space-y-4">
            <h1 class="text-3xl font-semibold text-slate-900">${o.name}</h1>
            <p class="text-sm text-slate-600">${o.description}</p>
            <div class="flex flex-wrap gap-2">
              ${l.slice(0,4).map(c=>{var f;return`<span class="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">#${((f=c.tags)==null?void 0:f[0])??"produk"}</span>`}).join("")}
            </div>
          </div>
          <div class="overflow-hidden rounded-3xl bg-slate-100">
            <img src="${o.image??o.thumbnail??"https://1toko.my.id/media/11.png"}" alt="${o.name}" class="h-full w-full object-cover" loading="lazy" />
          </div>
        </header>

        <section class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-semibold text-slate-900">Produk dalam kategori ini</h2>
            <a href="/products" data-link class="text-sm font-medium text-primary-600 hover:text-primary-500">Kembali ke katalog</a>
          </div>
            ${l.length?`<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    ${l.map(c=>Wd(c)).join("")}
                </div>`:`<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Belum ada produk pada kategori ini.
                </div>`}
        </section>

      `)}}}function I2({taxonomy:t}={}){const e={per_page:24};return t&&(e.taxonomy=t),e}function M2(t={}){return{html:`
      <section class="space-y-8" data-categories>
        <div class="skeleton h-8 w-48"></div>
        <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          ${D2(6)}
        </div>
      </section>
    `,afterRender:async({searchParams:e})=>{const a=document.querySelector("[data-categories]");if(a)try{const r=ds(),n=((e==null?void 0:e.get("taxonomy"))??"").toString().trim(),s=Ni(r,n),o=await Vd(O2(s)),l=Array.isArray(o==null?void 0:o.items)?o.items:[];a.innerHTML=F2(l)}catch(r){console.error("[categoriesPage] Failed to load categories",r),a.innerHTML=B2()}}}}function D2(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-72"></div>').join("")}function F2(t){const e=t.length?t.map(a=>R2(a)).join(""):`<div class="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Belum ada kategori tersedia untuk ditampilkan.
      </div>`;return`
    ${Rr([{label:"Beranda",href:"/"},{label:"Kategori Produk"}])}
    <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      ${e}
    </section>
  `}function R2(t){const e=t.thumbnail||"https://1toko.my.id/media/1.png",a=t.description||"Deskripsi belum tersedia.",r=t.name||"Kategori",n=t.slug||"#",s=t.taxonomy?`?taxonomy=${encodeURIComponent(t.taxonomy)}`:"";return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div class="h-40 w-full overflow-hidden bg-slate-100">
        <img src="${e}" alt="${r}" class="h-full w-full object-cover" loading="lazy" />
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
  `}function B2(){return`
    ${Rr([{label:"Beranda",href:"/"},{label:"Kategori Produk"}])}
    <section class="rounded-3xl border border-dashed border-red-200 bg-red-50 p-8 text-center text-sm font-semibold text-red-700">
      Gagal memuat kategori. Silakan coba lagi nanti.
    </section>
  `}function O2(t){const e={per_page:24};return t&&(e.taxonomy=t),e}function U2(t={}){return t.searchParams??new URLSearchParams,{html:`
      <section class="space-y-8" data-product-search-result>
        <div class="skeleton h-8 w-64"></div>
        <div class="skeleton h-32 w-full rounded-3xl"></div>
      </section>
    `,afterRender:async({searchParams:e,navigate:a})=>{const r=(e.get("q")??"").toString().trim();if(!r){a("/products");return}const n=document.querySelector("[data-product-search-result]");if(!n)return;const s=ds(),o=((e==null?void 0:e.get("taxonomy"))??"").toString().trim(),l=Ni(s,o);console.log("[productSearchPage] query params",{currentQuery:r,role:s,taxonomy:l});try{const[d,c]=await Promise.all([Ud(G2(r,l,s)),Vd(z2(l))]),f=Array.isArray(d==null?void 0:d.items)?d.items:[],g=Array.isArray(c==null?void 0:c.items)?c.items:[];console.log("[productSearchPage] search result counts",{resultList:f.length,categoryList:g.length}),n.innerHTML=H2(f,g,r)}catch(d){console.error("[productSearchPage] Failed to fetch search results",d),n.innerHTML=K2(r)}}}}function H2(t,e,a){const r=Rf(a);return`
    ${Rr([{label:"Beranda",href:"/"},{label:"Katalog Produk",href:"/products"},{label:`Pencarian: ${r}`}])}

    <header class="rounded-3xl bg-white px-6 py-6 shadow-sm">
      <h1 class="text-2xl font-semibold text-slate-900">Hasil pencarian produk</h1>
      <p class="mt-2 text-sm text-slate-600">Menampilkan ${t.length} hasil untuk kata kunci "<span class="font-semibold text-primary-600">${r}</span>".</p>
    </header>

    ${t.length?`<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            ${t.map(n=>Wd(n)).join("")}
          </div>`:`<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center">
            <p class="text-base font-semibold text-slate-700">Tidak menemukan produk yang cocok.</p>
            <p class="mt-2 text-sm text-slate-500">Coba gunakan kata kunci lain atau telusuri kategori populer di bawah ini.</p>
          </div>`}

    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-semibold text-slate-900">Kategori rekomendasi</h2>
      </div>
      <div class="flex flex-wrap gap-3">
        ${e.length?e.map(n=>{const s=n.taxonomy?`?taxonomy=${encodeURIComponent(n.taxonomy)}`:"";return`
                      <a href="/product-category/${n.slug}${s}" data-link class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
                        <i class="ri-layout-grid-line"></i>
                        ${n.name}
                      </a>
                    `}).join(""):'<span class="text-sm text-slate-500">Belum ada kategori rekomendasi.</span>'}
      </div>
    </section>
  `}function K2(t){return`
    <header class="rounded-3xl bg-white px-6 py-6 shadow-sm">
      <h1 class="text-2xl font-semibold text-slate-900">Hasil pencarian produk</h1>
      <p class="mt-2 text-sm text-slate-600">Tidak dapat memproses pencarian untuk "<span class="font-semibold text-primary-600">${Rf(t)}</span>". Silakan coba lagi nanti.</p>
    </header>
    <div class="rounded-3xl border border-red-200 bg-red-50 p-10 text-center text-sm font-semibold text-red-700">
      Gagal memuat hasil pencarian. Silakan coba lagi dalam beberapa saat.
    </div>
  `}function G2(t,e,a){const r={search:t,per_page:24};e&&(r.taxonomy=e);const n=Jd(a,e);return n&&(r.type=n),r}function z2(t){const e={per_page:6};return t&&(e.taxonomy=t),e}function Rf(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[e]??e)}function Bf(t={}){const e=new URLSearchParams;Object.entries(t).forEach(([r,n])=>{n==null||n===""||e.set(r,String(n))});const a=e.toString();return a?`?${a}`:""}async function W2(t={}){const{response:e,payload:a}=await Te(`/topics${Bf(t)}`,{method:"GET"});if(!e.ok)throw new Error(a.message??"Gagal memuat topik.");return a.data??{items:[],meta:{}}}async function V2(t,e={}){const a=`/topics/${encodeURIComponent(t)}/posts${Bf(e)}`,{response:r,payload:n}=await Te(a,{method:"GET"});if(!r.ok)throw new Error(n.message??"Gagal memuat artikel topik.");return n.data??{topic:null,posts:[],meta:{}}}function J2(t={}){return{html:`
      <section class="space-y-8" data-topics>
        <div class="skeleton h-8 w-48"></div>
        <div class="grid gap-6 md:grid-cols-2">
          ${Y2(4)}
        </div>
      </section>
    `,afterRender:async()=>{const e=document.querySelector("[data-topics]");if(e)try{const{items:a=[]}=await W2({per_page:12});e.innerHTML=X2(Array.isArray(a)?a:[])}catch(a){console.error("[topicsPage] Failed to load topics",a),e.innerHTML=Q2()}}}}function Y2(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-72"></div>').join("")}function X2(t){const e=t.length?t.map(a=>Z2(a)).join(""):`<div class="col-span-full rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Belum ada topik untuk ditampilkan.
      </div>`;return`
    ${Rr([{label:"Beranda",href:"/"},{label:"Topik Artikel"}])}
    <section class="grid gap-6 md:grid-cols-2">
      ${e}
    </section>
  `}function Z2(t){const e=t.thumbnail||"https://1toko.my.id/media/11.png",a=t.name||"Topik",r=t.description||"Deskripsi belum tersedia.",n=t.slug||"#";return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div class="h-40 w-full overflow-hidden bg-slate-100">
        <img src="${e}" alt="${a}" class="h-full w-full object-cover" loading="lazy" />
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
  `}function Q2(){return`
    ${Rr([{label:"Beranda",href:"/"},{label:"Topik Artikel"}])}
    <section class="rounded-3xl border border-dashed border-red-200 bg-red-50 p-8 text-center text-sm font-semibold text-red-700">
      Gagal memuat topik. Silakan coba lagi nanti.
    </section>
  `}function Yd(t,{topicLabel:e}={}){const a=t.image??"/dummy/articles/marketplace.svg",r=`/informasi/${t.slug}`;return`
    <article class="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <a href="${r}" data-link class="relative block h-44 w-full overflow-hidden bg-slate-100">
        <img src="${a}" alt="${t.title}" class="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" loading="lazy" />
        <span class="sr-only">Baca ${t.title}</span>
      </a>
      <div class="flex flex-1 flex-col gap-4 p-6">
        <div class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          ${e?`<span class="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500">${e}</span>`:""}
          <span>${ex(t.publishedAt)}</span>
          ${t.readTime?`<span>&bull; ${t.readTime}</span>`:""}
        </div>
        <h3 class="text-lg font-semibold text-slate-900">
          <a href="${r}" data-link class="text-slate-900 transition hover:text-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white">
            ${t.title}
          </a>
        </h3>
        <p class="flex-1 text-sm text-slate-600">${t.excerpt}</p>
        <a href="${r}" data-link class="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-500">
          Baca artikel
          <i class="ri-arrow-right-up-line"></i>
        </a>
      </div>
    </article>
  `}function ex(t){return t?new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(t)):""}function tx(t={}){return{html:`
      <section class="space-y-8" data-topic-detail>
        <div class="skeleton h-8 w-56"></div>
        <div class="skeleton h-36 w-full rounded-3xl"></div>
        <div class="skeleton h-72 w-full rounded-3xl"></div>
      </section>
    `,afterRender:async({params:e,navigate:a})=>{const r=e==null?void 0:e.slug;if(!r){Ue({title:"Topik tidak ditemukan",message:"Slug topik tidak valid."}),a("/topik");return}let n;try{n=await V2(r)}catch(f){Ue({title:"Topik tidak ditemukan",message:(f==null?void 0:f.message)??"Topik belum tersedia."}),a("/topik");return}const s=(n==null?void 0:n.topic)??null;if(!s){Ue({title:"Topik tidak ditemukan",message:"Topik belum tersedia."}),a("/topik");return}const o=Array.isArray(n==null?void 0:n.posts)?n.posts:[],l=(n==null?void 0:n.meta)??{},d=typeof l.total<"u"&&Number.isFinite(Number(l.total))?Number(l.total):o.length,c=document.querySelector("[data-topic-detail]");c&&(c.innerHTML=`
        ${Rr([{label:"Beranda",href:"/"},{label:"Topik Artikel",href:"/topik"},{label:s.name}])}

        <header class="grid gap-6 rounded-3xl bg-white p-8 shadow-xl lg:grid-cols-[1.4fr_1fr]">
          <div class="space-y-4">
            <h1 class="text-3xl font-semibold text-slate-900">${s.name}</h1>
            <p class="text-sm text-slate-600">${s.description}</p>
          </div>
          <div class="overflow-hidden rounded-3xl bg-slate-100">
            <img src="${s.image??"https://1toko.my.id/media/11.png"}" alt="${s.name}" class="h-full w-full object-cover" loading="lazy" />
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
          ${o.length?`<div class="grid gap-6 md:grid-cols-2">
                  ${o.map(f=>Yd(f,{topicLabel:s.name})).join("")}
                </div>`:`<div class="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Belum ada artikel yang dipublikasikan untuk topik ini.
                </div>`}
        </section>

      `)}}}function ax(t={}){return{html:`
      <section class="space-y-8" data-informasi>
        <div class="skeleton h-8 w-56"></div>
        <div class="skeleton h-40 w-full rounded-3xl"></div>
        <div class="grid gap-6 md:grid-cols-2">
          ${rx(4)}
        </div>
      </section>
    `,afterRender:async()=>{const[e,a]=await Promise.all([hf(),Rh()]),r=document.querySelector("[data-informasi]");if(!r)return;const n=new Map(a.map(s=>[s.slug,s.name]));r.innerHTML=`
        ${Rr([{label:"Beranda",href:"/"},{label:"Informasi Publik"}])}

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
          ${e.map(s=>Yd(s,{topicLabel:n.get(s.topicSlug)})).join("")}
        </section>
      `}}}function rx(t){return Array.from({length:t}).map(()=>'<div class="skeleton h-72"></div>').join("")}const nx=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"});function sx(t={}){return{html:`
      <article class="space-y-8" data-article-detail>
        <div class="skeleton h-8 w-56"></div>
        <div class="skeleton h-80 w-full rounded-3xl"></div>
        <div class="skeleton h-32 w-full rounded-3xl"></div>
      </article>
    `,afterRender:async({params:e,navigate:a})=>{const r=e==null?void 0:e.slug;if(!r){Ue({title:"Artikel tidak ditemukan",message:"Slug artikel tidak valid."}),a("/informasi");return}const[n,s]=await Promise.all([Oh(r),hf()]);if(!n){Ue({title:"Artikel tidak ditemukan",message:"Informasi mungkin telah diarsipkan."}),a("/informasi");return}const[o,l]=await Promise.all([Bh(n.topicSlug),Fh(n.categorySlug)]),d=s.filter(g=>g.slug!==r).slice(0,3),c=document.querySelector("[data-article-detail]");if(!c)return;const f=[{label:"Beranda",href:"/"},{label:"Informasi Publik",href:"/informasi"},o?{label:o.name,href:`/topik/${o.slug}`}:null,{label:n.title}].filter(Boolean);c.innerHTML=`
        ${Rr(f)}

        <header class="space-y-4 rounded-3xl bg-white p-8 shadow-xl">
          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            ${o?`<span class="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-primary-600">
                    <i class="ri-hashtag"></i>${o.name}
                  </span>`:""}
            <span>${nx.format(new Date(n.publishedAt))}</span>
            ${n.readTime?`<span>• ${n.readTime}</span>`:""}
            ${l?`<span>• ${l.name}</span>`:""}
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
          ${Array.isArray(n.body)?n.body.map(g=>`<p class="text-base leading-relaxed text-slate-700">${g}</p>`).join(""):`<p class="text-base leading-relaxed text-slate-700">${n.body??""}</p>`}
        </section>

        ${d.length?`<section class="space-y-4">
                <h2 class="text-xl font-semibold text-slate-900">Artikel terkait</h2>
                <div class="grid gap-6 md:grid-cols-3">
                  ${d.map(g=>Yd(g,{topicLabel:g.topicSlug===(o==null?void 0:o.slug)?o.name:null})).join("")}
                </div>
              </section>`:""}
      `}}}const ix=["GUDEP","KWARAN","KWARCAB","KWARDA","KWARNAS"],Of={anggota:"Anggota",admin_kwarda:"Admin Kwarda",admin_kga:"Admin KGA",mitra:"Mitra Produksi",super_admin:"Super Admin"},ox={0:"Menunggu Aktivasi",1:"Aktif",2:"Ditangguhkan"},St={fullName:{id:"fullName",label:"Nama Lengkap",type:"text",payloadKey:["display_name","user_nicename"],valueKey:"fullName",required:!0,autocomplete:"name"},email:{id:"email",label:"Email",type:"email",payloadKey:"user_email",valueKey:"email",required:!0,autocomplete:"email"},membershipLevel:{id:"membershipLevel",label:"Tingkat Keanggotaan",type:"select",payloadKey:"tingkat_keanggotaan",valueKey:"membershipLevel",required:!0,options:ix},membershipLevelReadonly:{id:"membershipLevel",label:"Tingkat Keanggotaan",type:"text",payloadKey:"tingkat_keanggotaan",valueKey:"membershipLevel",required:!0,disabled:!0},kwarda:{id:"kwarda",label:"Kwarda Terdaftar",type:"select",payloadKey:"kwarda_id",valueKey:"kwardaId",helper:"Ubah wilayah hanya dapat dilakukan oleh administrator.",disabled:!0},nip:{id:"nip",label:"NIP Pramuka",type:"text",payloadKey:"nip_pramuka",valueKey:"nip",required:!0},address:{id:"address",label:"Alamat Lengkap",type:"textarea",payloadKey:"alamat_lengkap",valueKey:"address",required:!0},birthDate:{id:"birthDate",label:"Tanggal Lahir",type:"date",payloadKey:"tanggal_lahir",valueKey:"birthDate",required:!0},nik:{id:"nik",label:"NIK (opsional)",type:"text",payloadKey:"nik",valueKey:"nik",required:!1,allowEmpty:!0},companyName:{id:"companyName",label:"Nama Entitas / Perusahaan",type:"text",payloadKey:["display_name","user_nicename","nama_perusahaan"],valueKey:"companyName",required:!0,autocomplete:"organization"},companyEmail:{id:"companyEmail",label:"Email Perusahaan",type:"email",payloadKey:"email_perusahaan",valueKey:"companyEmail",required:!0,autocomplete:"email"},companyPhone:{id:"companyPhone",label:"No. Telepon Perusahaan",type:"tel",payloadKey:"telepon_perusahaan",valueKey:"companyPhone",required:!0,autocomplete:"tel"},companyAddress:{id:"companyAddress",label:"Alamat Perusahaan",type:"textarea",payloadKey:"alamat_perusahaan",valueKey:"companyAddress",required:!0},warehouseAddress:{id:"warehouseAddress",label:"Alamat Gudang",type:"textarea",payloadKey:"alamat_gudang",valueKey:"warehouseAddress",required:!0},picName:{id:"picName",label:"Nama Penanggung Jawab (PIC)",type:"text",payloadKey:"nama_pic",valueKey:"picName",required:!0},picIdNumber:{id:"picIdNumber",label:"No. KTP",type:"text",payloadKey:"no_ktp",valueKey:"picIdNumber",required:!0},picAddress:{id:"picAddress",label:"Alamat PIC",type:"textarea",payloadKey:"alamat_pic",valueKey:"picAddress",required:!0},picPhone:{id:"picPhone",label:"Nomor Telepon PIC",type:"tel",payloadKey:"telepon_pic",valueKey:"picPhone",required:!0,autocomplete:"tel"},picEmail:{id:"picEmail",label:"Email PIC",type:"email",payloadKey:"user_email",valueKey:"picEmail",required:!0,autocomplete:"email"},companyRekening:{id:"companyRekening",label:"Rekening Perusahaan",type:"textarea",payloadKey:"rekening",valueKey:"companyRekening",required:!0,placeholder:"Contoh: Bank Mandiri 1234567890 a.n. PT Maju Jaya"}},Uo={anggota:{sections:[{title:"Informasi Dasar",description:"Perbarui nama, email, dan nomor identitas agar verifikasi berjalan lancar.",layout:"grid gap-5 md:grid-cols-2",fields:[St.fullName,St.email,St.membershipLevel,St.kwarda,St.nip,St.birthDate,St.address,St.nik]}]},admin_kwarda:{sections:[{title:"Profil Admin Kwarda",description:"Data ini digunakan untuk validasi wilayah dan otorisasi kegiatan kwarda.",layout:"grid gap-5 md:grid-cols-2",fields:[St.fullName,St.email,St.membershipLevelReadonly,St.kwarda,St.nip,St.birthDate,St.address,St.nik]}]},admin_kga:{sections:[{title:"Profil Admin KGA",description:"Kelola informasi pribadi untuk tetap terhubung dengan tim koordinasi pusat.",layout:"grid gap-5 md:grid-cols-2",fields:[St.fullName,St.email,St.address,St.birthDate,St.nik]}]},mitra:{sections:[{title:"Profil Perusahaan",description:"Perbarui identitas bisnis agar kanal distribusi dan logistik tetap sinkron.",layout:"grid gap-6",fields:[St.companyName,St.companyEmail,St.companyPhone,{...St.companyAddress,wrapperClass:"md:col-span-2"},{...St.warehouseAddress,wrapperClass:"md:col-span-2"},{...St.companyRekening,wrapperClass:"md:col-span-2"}]},{title:"Penanggung Jawab (PIC)",description:"Kontak utama yang akan melakukan koordinasi harian atas pesanan.",layout:"grid gap-6 md:grid-cols-2",fields:[St.picName,St.picIdNumber,{...St.picAddress,wrapperClass:"md:col-span-2"},St.picPhone,St.picEmail]}]}};Uo.super_admin=Uo.admin_kga;function lx(){return{html:`
      <section class="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <header>
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Profil Akun</p>
            <h1 class="text-2xl font-semibold text-slate-900">Data Identitas</h1>
            <p class="text-sm text-slate-500">Kelola informasi yang relevan dengan peran Anda di platform.</p>
          </header>
          <form class="mt-6 space-y-6" data-profile-form>
            ${xx()}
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
            ${yx()}
          </div>
        </aside>
      </section>
    `,afterRender:async({auth:t})=>{const e=document.querySelector("[data-profile-form]"),a=document.querySelector("[data-profile-summary]"),r=document.querySelector('[data-action="send-reset-link"]');let n=null,s=[],o=[],l=!1;const d=async b=>{if(b.preventDefault(),!e)return;const A=e.querySelector('button[type="submit"]');if(!A)return;const L=hx(new FormData(e),s);if(!Object.keys(L).length){ge({title:"Tidak ada perubahan",message:"Silakan ubah setidaknya satu nilai sebelum menyimpan.",type:"info"});return}mt(A,async()=>{try{const _=await Fb(L);if(!(_!=null&&_.success)||!(_!=null&&_.data))throw new Error((_==null?void 0:_.error)||"Tidak dapat menyimpan perubahan.");n=wu(_.data),Ul(n,e,s),g(n,a),ku(t,n),ge({title:"Profil disimpan",message:"Data pribadi berhasil diperbarui.",type:"success"})}catch(_){console.error("Update profil gagal",_),ge({title:"Gagal menyimpan",message:_.message||"Silakan coba lagi nanti.",type:"error"})}})};function c(){if(!e||l)return;const b=e.querySelector('[data-action="reset-form"]');b==null||b.addEventListener("click",()=>{n&&confirm("Kembalikan perubahan ke data semula?")&&Ul(n,e,s)}),e.addEventListener("submit",d),l=!0}function f(b){if(!e)return;const A=dx(b.role);s=A.sections.flatMap(L=>L.fields??[]),e.innerHTML=`
          ${cx(b,A,{kwardaOptions:o})}
          <div class="flex justify-end gap-3 pt-2">
            
            <button
              type="submit"
              class="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              Simpan Perubahan
              <i class="ri-save-3-line text-base"></i>
            </button>
          </div>
        `,Ul(b,e,s),c()}function g(b){a&&(a.innerHTML=gx(b))}async function w(){try{const b=await qf();if(!(b!=null&&b.success)||!(b!=null&&b.data))throw new Error((b==null?void 0:b.error)||"Gagal memuat data profil.");n=wu(b.data),f(n),g(n),ku(t,n)}catch(b){console.error("Gagal mengambil profil",b),e&&(e.innerHTML=vu("Profil tidak dapat dimuat saat ini.")),a&&(a.innerHTML=vu("Ringkasan profil tidak tersedia."))}}function p(b){b&&b.addEventListener("click",()=>{const A=(n==null?void 0:n.email)??"";if(!A){Ue({title:"Reset tidak tersedia",message:"Email tidak ditemukan."});return}mt(b,async()=>{var L;try{const _=await Cf(A);if(!(_!=null&&_.success))throw new Error((_==null?void 0:_.error)||"Gagal mengirim tautan reset.");Ue({title:"Cek Email",message:((L=_.data)==null?void 0:L.message)??"Kami telah mengirimkan tautan reset password. Silakan cek kotak masuk atau folder spam.",actions:[{label:"Tutup",type:"default"}]})}catch(_){console.error("Reset password gagal",_),Ue({title:"Permintaan gagal",message:_.message??"Silakan coba lagi nanti."})}})})}async function v(){try{const b=await zd();Array.isArray(b)&&(o=b)}catch(b){console.error("Gagal memuat daftar Kwarda",b),ge({title:"Data wilayah gagal dimuat",message:"Silakan coba lagi nanti.",type:"error"})}}await v(),await w(),p(r)}}}function dx(t){return Uo[t]??Uo.anggota}function cx(t,e,a={}){var r;return(r=e==null?void 0:e.sections)!=null&&r.length?e.sections.map(n=>{const s=n.layout??"grid gap-5 md:grid-cols-2";return`
        <section class="space-y-4">
          <div class="space-y-2">
            <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">${n.title}</p>
            ${n.description?`<p class="text-sm text-slate-500">${n.description}</p>`:""}
          </div>
          <div class="${s}">
            ${n.fields.map(o=>ux(o,t,a)).join("")}
          </div>
        </section>
      `}).join(""):'<div class="text-sm text-slate-500">Tidak ada konfigurasi formulir untuk peran ini.</div>'}function ux(t,e,a={}){const r=Uf(e,t),n={id:t.id,label:t.label,value:r,required:t.required,helper:t.helper,placeholder:t.placeholder,autocomplete:t.autocomplete,readonly:t.readonly,disabled:t.disabled,wrapperClass:t.wrapperClass??""};if(t.type==="textarea")return fx(n);if(t.type==="select"){const s=t.id==="kwarda"?a.kwardaOptions??[]:t.options??[];return mx({...n,options:s})}return px({...n,type:t.type??"text"})}function px({id:t,label:e,type:a="text",value:r="",required:n=!1,disabled:s=!1,readonly:o=!1,autocomplete:l,placeholder:d,helper:c,wrapperClass:f=""}){return`
    <div class="flex flex-col gap-2 ${f}">
      <label for="${t}" class="text-sm font-medium text-slate-600">
        ${e}${n?" *":""}
      </label>
      <input
        id="${t}"
        name="${t}"
        type="${a}"
        ${l?`autocomplete="${l}"`:""}
        ${d?`placeholder="${d}"`:""}
        ${n?"required":""}
        ${s?"disabled":""}
        ${o?"readonly":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${s||o?"cursor-not-allowed bg-slate-50 text-slate-500":""}"
        value="${r??""}"
      />
      ${c?`<p class="text-xs text-slate-400">${c}</p>`:""}
    </div>
  `}function fx({id:t,label:e,value:a="",required:r=!1,disabled:n=!1,readonly:s=!1,placeholder:o,helper:l,wrapperClass:d=""}){return`
    <div class="flex flex-col gap-2 ${d}">
      <label for="${t}" class="text-sm font-medium text-slate-600">
        ${e}${r?" *":""}
      </label>
      <textarea
        id="${t}"
        name="${t}"
        rows="3"
        ${r?"required":""}
        ${o?`placeholder="${o}"`:""}
        ${n?"disabled":""}
        ${s?"readonly":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${n||s?"cursor-not-allowed bg-slate-50 text-slate-500":""}"
      >${a??""}</textarea>
      ${l?`<p class="text-xs text-slate-400">${l}</p>`:""}
    </div>
  `}function mx({id:t,label:e,options:a=[],value:r,required:n=!1,disabled:s=!1,helper:o,wrapperClass:l=""}){const d=a.map(f=>{const g=String(f.id??f.value??f.nama??f.label??f),w=f.nama??f.label??g;return`<option value="${g}" ${g===String(r??"")?"selected":""}>${w}</option>`}).join(""),c=r&&a.every(f=>String(f.id??f.value??f.nama??f.label??f)!==String(r))?`<option value="${r}" selected>${r}</option>`:"";return`
    <div class="flex flex-col gap-2 ${l}">
      <label for="${t}" class="text-sm font-medium text-slate-600">
        ${e}${n?" *":""}
      </label>
      <select
        id="${t}"
        name="${t}"
        ${n?"required":""}
        ${s?"disabled":""}
        class="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 ${s?"cursor-not-allowed bg-slate-50 text-slate-500":""}"
      >
        <option value="">Pilih ${e.toLowerCase()}</option>
        ${c}
        ${d}
      </select>
      ${o?`<p class="text-xs text-slate-400">${o}</p>`:""}
    </div>
  `}function Uf(t,e){return t?e.valueKey&&t[e.valueKey]!==void 0?t[e.valueKey]:e.metaKey&&t.meta?t.meta[e.metaKey]??"":t[e.id]??"":""}function hx(t,e){const a={};return e.forEach(r=>{if(!r.payloadKey)return;const n=t.get(r.id);if(n===null)return;const s=typeof n=="string"?n.trim():n;if(s===""&&!r.allowEmpty)return;(Array.isArray(r.payloadKey)?r.payloadKey:[r.payloadKey]).forEach(l=>{a[l]=s})}),a}function Ul(t,e,a){!t||!e||a.forEach(r=>{const n=e.querySelector(`[name="${r.id}"]`);if(!n)return;const s=Uf(t,r)??"";if(n.tagName==="TEXTAREA"){n.value=s;return}n.value=s})}function gx(t){var n;const e=Of[t.role]??t.role??"Pengguna",a=ox[t.status]??"Status tidak diketahui",r=bx(t);return`
    <div class="flex flex-col items-center gap-3 text-center">
      <div class="flex h-20 w-20 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <i class="ri-user-3-line text-3xl"></i>
      </div>
      <div>
        <p class="text-base font-semibold text-slate-900">${t.fullName||"-"}</p>
        <p class="text-xs text-slate-500">${e}</p>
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
        <dd class="font-medium text-slate-700">${t.verifiedEmail?"Terverifikasi":"Belum terverifikasi"}</dd>
      </div>
    </dl>
  `}function bx(t){const e=[{label:"Email",value:t.email},{label:"Role",value:Of[t.role]??t.role}];return(t.role==="anggota"||t.role==="admin_kwarda")&&e.push({label:"NIP Pramuka",value:t.nip},{label:"Tingkat Keanggotaan",value:t.membershipLevel},{label:"Kwarda",value:t.kwardaName?`${t.kwardaName}`:"-"}),t.role==="mitra"&&(e.push({label:"Perusahaan",value:t.companyName}),e.push({label:"PIC",value:t.picName}),e.push({label:"Email PIC",value:t.picEmail}),e.push({label:"Rekening",value:t.companyRekening})),(t.role==="admin_kga"||t.role==="super_admin")&&e.push({label:"Tanggal Lahir",value:vx(t.birthDate)}),e.filter(a=>a.value!==void 0&&a.value!==null&&a.value!=="")}function xx(){return`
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
  `}function yx(){return`
    <div class="flex flex-col items-center gap-3">
      <div class="skeleton h-20 w-20 rounded-full"></div>
      <div class="skeleton h-5 w-36"></div>
      <div class="skeleton h-4 w-24"></div>
    </div>
    <div class="mt-4 space-y-2">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-4 w-full rounded-full"></div>').join("")}
    </div>
  `}function vu(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function wu(t){const e=(t==null?void 0:t.meta)??{};return{id:(t==null?void 0:t.id)??null,role:(t==null?void 0:t.role)??"anggota",email:(t==null?void 0:t.email)??"",picEmail:(t==null?void 0:t.email)??"",fullName:(t==null?void 0:t.name)??"",membershipLevel:(e==null?void 0:e.tingkat_keanggotaan)??"",kwardaId:(t==null?void 0:t.kwarda_id)??(e==null?void 0:e.kwarda_id)??"",kwardaName:(t==null?void 0:t.kwarda_name)??(e==null?void 0:e.kwarda_name)??"",nip:(e==null?void 0:e.nip_pramuka)??"",address:(e==null?void 0:e.alamat_lengkap)??"",birthDate:(e==null?void 0:e.tanggal_lahir)??"",nik:(e==null?void 0:e.nik)??"",status:(t==null?void 0:t.status)??0,verifiedEmail:(t==null?void 0:t.verified_email)??!1,companyName:(e==null?void 0:e.nama_perusahaan)??(t==null?void 0:t.name)??"",companyPhone:(e==null?void 0:e.telepon_perusahaan)??"",companyEmail:(e==null?void 0:e.email_perusahaan)??"",companyAddress:(e==null?void 0:e.alamat_perusahaan)??"",warehouseAddress:(e==null?void 0:e.alamat_gudang)??"",picName:(e==null?void 0:e.nama_pic)??"",picIdNumber:(e==null?void 0:e.no_ktp)??"",picAddress:(e==null?void 0:e.alamat_pic)??"",picPhone:(e==null?void 0:e.telepon_pic)??"",companyRekening:(e==null?void 0:e.rekening)??"",nibUrl:(e==null?void 0:e.nib_url)??"",npwpUrl:(e==null?void 0:e.npwp_url)??"",meta:e}}function ku(t,e){var a;(a=t==null?void 0:t.setProfile)==null||a.call(t,{name:e.fullName,email:e.email,kwardaId:e.kwardaId,kwardaName:e.kwardaName})}function vx(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(t))}catch(e){return console.error("Format tanggal gagal",e),t}}const wx="modulepreload",kx=function(t){return"/"+t},Su={},Hl=function(e,a,r){let n=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));n=Promise.allSettled(a.map(d=>{if(d=kx(d),d in Su)return;Su[d]=!0;const c=d.endsWith(".css"),f=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${f}`))return;const g=document.createElement("link");if(g.rel=c?"stylesheet":wx,c||(g.as="script"),g.crossOrigin="",g.href=d,l&&g.setAttribute("nonce",l),document.head.appendChild(g),c)return new Promise((w,p)=>{g.addEventListener("load",w),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return n.then(o=>{for(const l of o||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function jt(t){"@babel/helpers - typeof";return jt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},jt(t)}var wr=Uint8Array,Xa=Uint16Array,Xd=Int32Array,Zd=new wr([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qd=new wr([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Lu=new wr([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hf=function(t,e){for(var a=new Xa(31),r=0;r<31;++r)a[r]=e+=1<<t[r-1];for(var n=new Xd(a[30]),r=1;r<30;++r)for(var s=a[r];s<a[r+1];++s)n[s]=s-a[r]<<5|r;return{b:a,r:n}},Kf=Hf(Zd,2),Sx=Kf.b,wd=Kf.r;Sx[28]=258,wd[258]=28;var Lx=Hf(Qd,0),Au=Lx.r,kd=new Xa(32768);for(var Bt=0;Bt<32768;++Bt){var En=(Bt&43690)>>1|(Bt&21845)<<1;En=(En&52428)>>2|(En&13107)<<2,En=(En&61680)>>4|(En&3855)<<4,kd[Bt]=((En&65280)>>8|(En&255)<<8)>>1}var vi=function(t,e,a){for(var r=t.length,n=0,s=new Xa(e);n<r;++n)t[n]&&++s[t[n]-1];var o=new Xa(e);for(n=1;n<e;++n)o[n]=o[n-1]+s[n-1]<<1;var l;if(a){l=new Xa(1<<e);var d=15-e;for(n=0;n<r;++n)if(t[n])for(var c=n<<4|t[n],f=e-t[n],g=o[t[n]-1]++<<f,w=g|(1<<f)-1;g<=w;++g)l[kd[g]>>d]=c}else for(l=new Xa(r),n=0;n<r;++n)t[n]&&(l[n]=kd[o[t[n]-1]++]>>15-t[n]);return l},os=new wr(288);for(var Bt=0;Bt<144;++Bt)os[Bt]=8;for(var Bt=144;Bt<256;++Bt)os[Bt]=9;for(var Bt=256;Bt<280;++Bt)os[Bt]=7;for(var Bt=280;Bt<288;++Bt)os[Bt]=8;var Ho=new wr(32);for(var Bt=0;Bt<32;++Bt)Ho[Bt]=5;var Ax=vi(os,9,0),_x=vi(Ho,5,0),Gf=function(t){return(t+7)/8|0},Px=function(t,e,a){return(a==null||a>t.length)&&(a=t.length),new wr(t.subarray(e,a))},on=function(t,e,a){a<<=e&7;var r=e/8|0;t[r]|=a,t[r+1]|=a>>8},hi=function(t,e,a){a<<=e&7;var r=e/8|0;t[r]|=a,t[r+1]|=a>>8,t[r+2]|=a>>16},Kl=function(t,e){for(var a=[],r=0;r<t.length;++r)t[r]&&a.push({s:r,f:t[r]});var n=a.length,s=a.slice();if(!n)return{t:Wf,l:0};if(n==1){var o=new wr(a[0].s+1);return o[a[0].s]=1,{t:o,l:1}}a.sort(function($,M){return $.f-M.f}),a.push({s:-1,f:25001});var l=a[0],d=a[1],c=0,f=1,g=2;for(a[0]={s:-1,f:l.f+d.f,l,r:d};f!=n-1;)l=a[a[c].f<a[g].f?c++:g++],d=a[c!=f&&a[c].f<a[g].f?c++:g++],a[f++]={s:-1,f:l.f+d.f,l,r:d};for(var w=s[0].s,r=1;r<n;++r)s[r].s>w&&(w=s[r].s);var p=new Xa(w+1),v=Sd(a[f-1],p,0);if(v>e){var r=0,b=0,A=v-e,L=1<<A;for(s.sort(function(M,H){return p[H.s]-p[M.s]||M.f-H.f});r<n;++r){var _=s[r].s;if(p[_]>e)b+=L-(1<<v-p[_]),p[_]=e;else break}for(b>>=A;b>0;){var S=s[r].s;p[S]<e?b-=1<<e-p[S]++-1:++r}for(;r>=0&&b;--r){var k=s[r].s;p[k]==e&&(--p[k],++b)}v=e}return{t:new wr(p),l:v}},Sd=function(t,e,a){return t.s==-1?Math.max(Sd(t.l,e,a+1),Sd(t.r,e,a+1)):e[t.s]=a},_u=function(t){for(var e=t.length;e&&!t[--e];);for(var a=new Xa(++e),r=0,n=t[0],s=1,o=function(d){a[r++]=d},l=1;l<=e;++l)if(t[l]==n&&l!=e)++s;else{if(!n&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(n),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(n);s=1,n=t[l]}return{c:a.subarray(0,r),n:e}},gi=function(t,e){for(var a=0,r=0;r<e.length;++r)a+=t[r]*e[r];return a},zf=function(t,e,a){var r=a.length,n=Gf(e+2);t[n]=r&255,t[n+1]=r>>8,t[n+2]=t[n]^255,t[n+3]=t[n+1]^255;for(var s=0;s<r;++s)t[n+s+4]=a[s];return(n+4+r)*8},Pu=function(t,e,a,r,n,s,o,l,d,c,f){on(e,f++,a),++n[256];for(var g=Kl(n,15),w=g.t,p=g.l,v=Kl(s,15),b=v.t,A=v.l,L=_u(w),_=L.c,S=L.n,k=_u(b),$=k.c,M=k.n,H=new Xa(19),D=0;D<_.length;++D)++H[_[D]&31];for(var D=0;D<$.length;++D)++H[$[D]&31];for(var R=Kl(H,7),Y=R.t,T=R.l,j=19;j>4&&!Y[Lu[j-1]];--j);var O=c+5<<3,q=gi(n,os)+gi(s,Ho)+o,Z=gi(n,w)+gi(s,b)+o+14+3*j+gi(H,Y)+2*H[16]+3*H[17]+7*H[18];if(d>=0&&O<=q&&O<=Z)return zf(e,f,t.subarray(d,d+c));var se,ce,Q,pe;if(on(e,f,1+(Z<q)),f+=2,Z<q){se=vi(w,p,0),ce=w,Q=vi(b,A,0),pe=b;var ae=vi(Y,T,0);on(e,f,S-257),on(e,f+5,M-1),on(e,f+10,j-4),f+=14;for(var D=0;D<j;++D)on(e,f+3*D,Y[Lu[D]]);f+=3*j;for(var ne=[_,$],y=0;y<2;++y)for(var B=ne[y],D=0;D<B.length;++D){var W=B[D]&31;on(e,f,ae[W]),f+=Y[W],W>15&&(on(e,f,B[D]>>5&127),f+=B[D]>>12)}}else se=Ax,ce=os,Q=_x,pe=Ho;for(var D=0;D<l;++D){var J=r[D];if(J>255){var W=J>>18&31;hi(e,f,se[W+257]),f+=ce[W+257],W>7&&(on(e,f,J>>23&31),f+=Zd[W]);var V=J&31;hi(e,f,Q[V]),f+=pe[V],V>3&&(hi(e,f,J>>5&8191),f+=Qd[V])}else hi(e,f,se[J]),f+=ce[J]}return hi(e,f,se[256]),f+ce[256]},Nx=new Xd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Wf=new wr(0),$x=function(t,e,a,r,n,s){var o=s.z||t.length,l=new wr(r+o+5*(1+Math.ceil(o/7e3))+n),d=l.subarray(r,l.length-n),c=s.l,f=(s.r||0)&7;if(e){f&&(d[0]=s.r>>3);for(var g=Nx[e-1],w=g>>13,p=g&8191,v=(1<<a)-1,b=s.p||new Xa(32768),A=s.h||new Xa(v+1),L=Math.ceil(a/3),_=2*L,S=function(He){return(t[He]^t[He+1]<<L^t[He+2]<<_)&v},k=new Xd(25e3),$=new Xa(288),M=new Xa(32),H=0,D=0,R=s.i||0,Y=0,T=s.w||0,j=0;R+2<o;++R){var O=S(R),q=R&32767,Z=A[O];if(b[q]=Z,A[O]=q,T<=R){var se=o-R;if((H>7e3||Y>24576)&&(se>423||!c)){f=Pu(t,d,0,k,$,M,D,Y,j,R-j,f),Y=H=D=0,j=R;for(var ce=0;ce<286;++ce)$[ce]=0;for(var ce=0;ce<30;++ce)M[ce]=0}var Q=2,pe=0,ae=p,ne=q-Z&32767;if(se>2&&O==S(R-ne))for(var y=Math.min(w,se)-1,B=Math.min(32767,R),W=Math.min(258,se);ne<=B&&--ae&&q!=Z;){if(t[R+Q]==t[R+Q-ne]){for(var J=0;J<W&&t[R+J]==t[R+J-ne];++J);if(J>Q){if(Q=J,pe=ne,J>y)break;for(var V=Math.min(ne,J-2),re=0,ce=0;ce<V;++ce){var fe=R-ne+ce&32767,me=b[fe],be=fe-me&32767;be>re&&(re=be,Z=fe)}}}q=Z,Z=b[q],ne+=q-Z&32767}if(pe){k[Y++]=268435456|wd[Q]<<18|Au[pe];var Le=wd[Q]&31,$e=Au[pe]&31;D+=Zd[Le]+Qd[$e],++$[257+Le],++M[$e],T=R+Q,++H}else k[Y++]=t[R],++$[t[R]]}}for(R=Math.max(R,T);R<o;++R)k[Y++]=t[R],++$[t[R]];f=Pu(t,d,c,k,$,M,D,Y,j,R-j,f),c||(s.r=f&7|d[f/8|0]<<3,f-=7,s.h=A,s.p=b,s.i=R,s.w=T)}else{for(var R=s.w||0;R<o+c;R+=65535){var Ne=R+65535;Ne>=o&&(d[f/8|0]=c,Ne=o),f=zf(d,f+1,t.subarray(R,Ne))}s.i=o}return Px(l,0,r+Gf(f)+n)},Vf=function(){var t=1,e=0;return{p:function(a){for(var r=t,n=e,s=a.length|0,o=0;o!=s;){for(var l=Math.min(o+2655,s);o<l;++o)n+=r+=a[o];r=(r&65535)+15*(r>>16),n=(n&65535)+15*(n>>16)}t=r,e=n},d:function(){return t%=65521,e%=65521,(t&255)<<24|(t&65280)<<8|(e&255)<<8|e>>8}}},Tx=function(t,e,a,r,n){if(!n&&(n={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new wr(s.length+t.length);o.set(s),o.set(t,s.length),t=o,n.w=s.length}return $x(t,e.level==null?6:e.level,e.mem==null?n.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,a,r,n)},Jf=function(t,e,a){for(;a;++e)t[e]=a,a>>>=8},Ex=function(t,e){var a=e.level,r=a==0?0:a<6?1:a==9?3:2;if(t[0]=120,t[1]=r<<6|(e.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,e.dictionary){var n=Vf();n.p(e.dictionary),Jf(t,2,n.d())}};function Ld(t,e){e||(e={});var a=Vf();a.p(t);var r=Tx(t,e,e.dictionary?6:2,4);return Ex(r,e),Jf(r,r.length-4,a.d()),r}var jx=typeof TextDecoder<"u"&&new TextDecoder,Cx=0;try{jx.decode(Wf,{stream:!0}),Cx=1}catch{}function qx(t){if(Array.isArray(t))return t}function Ix(t,e){var a=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(a!=null){var r,n,s,o,l=[],d=!0,c=!1;try{if(s=(a=a.call(t)).next,e!==0)for(;!(d=(r=s.call(a)).done)&&(l.push(r.value),l.length!==e);d=!0);}catch(f){c=!0,n=f}finally{try{if(!d&&a.return!=null&&(o=a.return(),Object(o)!==o))return}finally{if(c)throw n}}return l}}function Nu(t,e){(e==null||e>t.length)&&(e=t.length);for(var a=0,r=Array(e);a<e;a++)r[a]=t[a];return r}function Mx(t,e){if(t){if(typeof t=="string")return Nu(t,e);var a={}.toString.call(t).slice(8,-1);return a==="Object"&&t.constructor&&(a=t.constructor.name),a==="Map"||a==="Set"?Array.from(t):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?Nu(t,e):void 0}}function Dx(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $u(t,e){return qx(t)||Ix(t,e)||Mx(t,e)||Dx()}function Tu(t,e="utf8"){return new TextDecoder(e).decode(t)}const Fx=new TextEncoder;function Rx(t){return Fx.encode(t)}const Bx=1024*8,Ox=(()=>{const t=new Uint8Array(4),e=new Uint32Array(t.buffer);return!((e[0]=1)&t[0])})(),Gl={int8:globalThis.Int8Array,uint8:globalThis.Uint8Array,int16:globalThis.Int16Array,uint16:globalThis.Uint16Array,int32:globalThis.Int32Array,uint32:globalThis.Uint32Array,uint64:globalThis.BigUint64Array,int64:globalThis.BigInt64Array,float32:globalThis.Float32Array,float64:globalThis.Float64Array};class ec{constructor(e=Bx,a={}){Tt(this,"buffer");Tt(this,"byteLength");Tt(this,"byteOffset");Tt(this,"length");Tt(this,"offset");Tt(this,"lastWrittenByte");Tt(this,"littleEndian");Tt(this,"_data");Tt(this,"_mark");Tt(this,"_marks");let r=!1;typeof e=="number"?e=new ArrayBuffer(e):(r=!0,this.lastWrittenByte=e.byteLength);const n=a.offset?a.offset>>>0:0,s=e.byteLength-n;let o=n;(ArrayBuffer.isView(e)||e instanceof ec)&&(e.byteLength!==e.buffer.byteLength&&(o=e.byteOffset+n),e=e.buffer),r?this.lastWrittenByte=s:this.lastWrittenByte=0,this.buffer=e,this.length=s,this.byteLength=s,this.byteOffset=o,this.offset=0,this.littleEndian=!0,this._data=new DataView(this.buffer,o,s),this._mark=0,this._marks=[]}available(e=1){return this.offset+e<=this.length}isLittleEndian(){return this.littleEndian}setLittleEndian(){return this.littleEndian=!0,this}isBigEndian(){return!this.littleEndian}setBigEndian(){return this.littleEndian=!1,this}skip(e=1){return this.offset+=e,this}back(e=1){return this.offset-=e,this}seek(e){return this.offset=e,this}mark(){return this._mark=this.offset,this}reset(){return this.offset=this._mark,this}pushMark(){return this._marks.push(this.offset),this}popMark(){const e=this._marks.pop();if(e===void 0)throw new Error("Mark stack empty");return this.seek(e),this}rewind(){return this.offset=0,this}ensureAvailable(e=1){if(!this.available(e)){const r=(this.offset+e)*2,n=new Uint8Array(r);n.set(new Uint8Array(this.buffer)),this.buffer=n.buffer,this.length=r,this.byteLength=r,this._data=new DataView(this.buffer)}return this}readBoolean(){return this.readUint8()!==0}readInt8(){return this._data.getInt8(this.offset++)}readUint8(){return this._data.getUint8(this.offset++)}readByte(){return this.readUint8()}readBytes(e=1){return this.readArray(e,"uint8")}readArray(e,a){const r=Gl[a].BYTES_PER_ELEMENT*e,n=this.byteOffset+this.offset,s=this.buffer.slice(n,n+r);if(this.littleEndian===Ox&&a!=="uint8"&&a!=="int8"){const l=new Uint8Array(this.buffer.slice(n,n+r));l.reverse();const d=new Gl[a](l.buffer);return this.offset+=r,d.reverse(),d}const o=new Gl[a](s);return this.offset+=r,o}readInt16(){const e=this._data.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}readUint16(){const e=this._data.getUint16(this.offset,this.littleEndian);return this.offset+=2,e}readInt32(){const e=this._data.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}readUint32(){const e=this._data.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}readFloat32(){const e=this._data.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}readFloat64(){const e=this._data.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}readBigInt64(){const e=this._data.getBigInt64(this.offset,this.littleEndian);return this.offset+=8,e}readBigUint64(){const e=this._data.getBigUint64(this.offset,this.littleEndian);return this.offset+=8,e}readChar(){return String.fromCharCode(this.readInt8())}readChars(e=1){let a="";for(let r=0;r<e;r++)a+=this.readChar();return a}readUtf8(e=1){return Tu(this.readBytes(e))}decodeText(e=1,a="utf8"){return Tu(this.readBytes(e),a)}writeBoolean(e){return this.writeUint8(e?255:0),this}writeInt8(e){return this.ensureAvailable(1),this._data.setInt8(this.offset++,e),this._updateLastWrittenByte(),this}writeUint8(e){return this.ensureAvailable(1),this._data.setUint8(this.offset++,e),this._updateLastWrittenByte(),this}writeByte(e){return this.writeUint8(e)}writeBytes(e){this.ensureAvailable(e.length);for(let a=0;a<e.length;a++)this._data.setUint8(this.offset++,e[a]);return this._updateLastWrittenByte(),this}writeInt16(e){return this.ensureAvailable(2),this._data.setInt16(this.offset,e,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeUint16(e){return this.ensureAvailable(2),this._data.setUint16(this.offset,e,this.littleEndian),this.offset+=2,this._updateLastWrittenByte(),this}writeInt32(e){return this.ensureAvailable(4),this._data.setInt32(this.offset,e,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeUint32(e){return this.ensureAvailable(4),this._data.setUint32(this.offset,e,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat32(e){return this.ensureAvailable(4),this._data.setFloat32(this.offset,e,this.littleEndian),this.offset+=4,this._updateLastWrittenByte(),this}writeFloat64(e){return this.ensureAvailable(8),this._data.setFloat64(this.offset,e,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigInt64(e){return this.ensureAvailable(8),this._data.setBigInt64(this.offset,e,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeBigUint64(e){return this.ensureAvailable(8),this._data.setBigUint64(this.offset,e,this.littleEndian),this.offset+=8,this._updateLastWrittenByte(),this}writeChar(e){return this.writeUint8(e.charCodeAt(0))}writeChars(e){for(let a=0;a<e.length;a++)this.writeUint8(e.charCodeAt(a));return this}writeUtf8(e){return this.writeBytes(Rx(e))}toArray(){return new Uint8Array(this.buffer,this.byteOffset,this.lastWrittenByte)}getWrittenByteLength(){return this.lastWrittenByte-this.byteOffset}_updateLastWrittenByte(){this.offset>this.lastWrittenByte&&(this.lastWrittenByte=this.offset)}}function Fs(t){let e=t.length;for(;--e>=0;)t[e]=0}const Ux=3,Hx=258,Yf=29,Kx=256,Gx=Kx+1+Yf,Xf=30,zx=512,Wx=new Array((Gx+2)*2);Fs(Wx);const Vx=new Array(Xf*2);Fs(Vx);const Jx=new Array(zx);Fs(Jx);const Yx=new Array(Hx-Ux+1);Fs(Yx);const Xx=new Array(Yf);Fs(Xx);const Zx=new Array(Xf);Fs(Zx);const Qx=(t,e,a,r)=>{let n=t&65535|0,s=t>>>16&65535|0,o=0;for(;a!==0;){o=a>2e3?2e3:a,a-=o;do n=n+e[r++]|0,s=s+n|0;while(--o);n%=65521,s%=65521}return n|s<<16|0};var Ad=Qx;const e1=()=>{let t,e=[];for(var a=0;a<256;a++){t=a;for(var r=0;r<8;r++)t=t&1?3988292384^t>>>1:t>>>1;e[a]=t}return e},t1=new Uint32Array(e1()),a1=(t,e,a,r)=>{const n=t1,s=r+a;t^=-1;for(let o=r;o<s;o++)t=t>>>8^n[(t^e[o])&255];return t^-1};var Cr=a1,_d={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"},Zf={Z_NO_FLUSH:0,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_DEFLATED:8};const r1=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);var n1=function(t){const e=Array.prototype.slice.call(arguments,1);for(;e.length;){const a=e.shift();if(a){if(typeof a!="object")throw new TypeError(a+"must be non-object");for(const r in a)r1(a,r)&&(t[r]=a[r])}}return t},s1=t=>{let e=0;for(let r=0,n=t.length;r<n;r++)e+=t[r].length;const a=new Uint8Array(e);for(let r=0,n=0,s=t.length;r<s;r++){let o=t[r];a.set(o,n),n+=o.length}return a},Qf={assign:n1,flattenChunks:s1};let em=!0;try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{em=!1}const ki=new Uint8Array(256);for(let t=0;t<256;t++)ki[t]=t>=252?6:t>=248?5:t>=240?4:t>=224?3:t>=192?2:1;ki[254]=ki[254]=1;var i1=t=>{if(typeof TextEncoder=="function"&&TextEncoder.prototype.encode)return new TextEncoder().encode(t);let e,a,r,n,s,o=t.length,l=0;for(n=0;n<o;n++)a=t.charCodeAt(n),(a&64512)===55296&&n+1<o&&(r=t.charCodeAt(n+1),(r&64512)===56320&&(a=65536+(a-55296<<10)+(r-56320),n++)),l+=a<128?1:a<2048?2:a<65536?3:4;for(e=new Uint8Array(l),s=0,n=0;s<l;n++)a=t.charCodeAt(n),(a&64512)===55296&&n+1<o&&(r=t.charCodeAt(n+1),(r&64512)===56320&&(a=65536+(a-55296<<10)+(r-56320),n++)),a<128?e[s++]=a:a<2048?(e[s++]=192|a>>>6,e[s++]=128|a&63):a<65536?(e[s++]=224|a>>>12,e[s++]=128|a>>>6&63,e[s++]=128|a&63):(e[s++]=240|a>>>18,e[s++]=128|a>>>12&63,e[s++]=128|a>>>6&63,e[s++]=128|a&63);return e};const o1=(t,e)=>{if(e<65534&&t.subarray&&em)return String.fromCharCode.apply(null,t.length===e?t:t.subarray(0,e));let a="";for(let r=0;r<e;r++)a+=String.fromCharCode(t[r]);return a};var l1=(t,e)=>{const a=e||t.length;if(typeof TextDecoder=="function"&&TextDecoder.prototype.decode)return new TextDecoder().decode(t.subarray(0,e));let r,n;const s=new Array(a*2);for(n=0,r=0;r<a;){let o=t[r++];if(o<128){s[n++]=o;continue}let l=ki[o];if(l>4){s[n++]=65533,r+=l-1;continue}for(o&=l===2?31:l===3?15:7;l>1&&r<a;)o=o<<6|t[r++]&63,l--;if(l>1){s[n++]=65533;continue}o<65536?s[n++]=o:(o-=65536,s[n++]=55296|o>>10&1023,s[n++]=56320|o&1023)}return o1(s,n)},d1=(t,e)=>{e=e||t.length,e>t.length&&(e=t.length);let a=e-1;for(;a>=0&&(t[a]&192)===128;)a--;return a<0||a===0?e:a+ki[t[a]]>e?a:e},Pd={string2buf:i1,buf2string:l1,utf8border:d1};function c1(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}var u1=c1;const xo=16209,p1=16191;var f1=function(e,a){let r,n,s,o,l,d,c,f,g,w,p,v,b,A,L,_,S,k,$,M,H,D,R,Y;const T=e.state;r=e.next_in,R=e.input,n=r+(e.avail_in-5),s=e.next_out,Y=e.output,o=s-(a-e.avail_out),l=s+(e.avail_out-257),d=T.dmax,c=T.wsize,f=T.whave,g=T.wnext,w=T.window,p=T.hold,v=T.bits,b=T.lencode,A=T.distcode,L=(1<<T.lenbits)-1,_=(1<<T.distbits)-1;e:do{v<15&&(p+=R[r++]<<v,v+=8,p+=R[r++]<<v,v+=8),S=b[p&L];t:for(;;){if(k=S>>>24,p>>>=k,v-=k,k=S>>>16&255,k===0)Y[s++]=S&65535;else if(k&16){$=S&65535,k&=15,k&&(v<k&&(p+=R[r++]<<v,v+=8),$+=p&(1<<k)-1,p>>>=k,v-=k),v<15&&(p+=R[r++]<<v,v+=8,p+=R[r++]<<v,v+=8),S=A[p&_];a:for(;;){if(k=S>>>24,p>>>=k,v-=k,k=S>>>16&255,k&16){if(M=S&65535,k&=15,v<k&&(p+=R[r++]<<v,v+=8,v<k&&(p+=R[r++]<<v,v+=8)),M+=p&(1<<k)-1,M>d){e.msg="invalid distance too far back",T.mode=xo;break e}if(p>>>=k,v-=k,k=s-o,M>k){if(k=M-k,k>f&&T.sane){e.msg="invalid distance too far back",T.mode=xo;break e}if(H=0,D=w,g===0){if(H+=c-k,k<$){$-=k;do Y[s++]=w[H++];while(--k);H=s-M,D=Y}}else if(g<k){if(H+=c+g-k,k-=g,k<$){$-=k;do Y[s++]=w[H++];while(--k);if(H=0,g<$){k=g,$-=k;do Y[s++]=w[H++];while(--k);H=s-M,D=Y}}}else if(H+=g-k,k<$){$-=k;do Y[s++]=w[H++];while(--k);H=s-M,D=Y}for(;$>2;)Y[s++]=D[H++],Y[s++]=D[H++],Y[s++]=D[H++],$-=3;$&&(Y[s++]=D[H++],$>1&&(Y[s++]=D[H++]))}else{H=s-M;do Y[s++]=Y[H++],Y[s++]=Y[H++],Y[s++]=Y[H++],$-=3;while($>2);$&&(Y[s++]=Y[H++],$>1&&(Y[s++]=Y[H++]))}}else if(k&64){e.msg="invalid distance code",T.mode=xo;break e}else{S=A[(S&65535)+(p&(1<<k)-1)];continue a}break}}else if(k&64)if(k&32){T.mode=p1;break e}else{e.msg="invalid literal/length code",T.mode=xo;break e}else{S=b[(S&65535)+(p&(1<<k)-1)];continue t}break}}while(r<n&&s<l);$=v>>3,r-=$,v-=$<<3,p&=(1<<v)-1,e.next_in=r,e.next_out=s,e.avail_in=r<n?5+(n-r):5-(r-n),e.avail_out=s<l?257+(l-s):257-(s-l),T.hold=p,T.bits=v};const _s=15,Eu=852,ju=592,Cu=0,zl=1,qu=2,m1=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),h1=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78]),g1=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),b1=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]),x1=(t,e,a,r,n,s,o,l)=>{const d=l.bits;let c=0,f=0,g=0,w=0,p=0,v=0,b=0,A=0,L=0,_=0,S,k,$,M,H,D=null,R;const Y=new Uint16Array(_s+1),T=new Uint16Array(_s+1);let j=null,O,q,Z;for(c=0;c<=_s;c++)Y[c]=0;for(f=0;f<r;f++)Y[e[a+f]]++;for(p=d,w=_s;w>=1&&Y[w]===0;w--);if(p>w&&(p=w),w===0)return n[s++]=1<<24|64<<16|0,n[s++]=1<<24|64<<16|0,l.bits=1,0;for(g=1;g<w&&Y[g]===0;g++);for(p<g&&(p=g),A=1,c=1;c<=_s;c++)if(A<<=1,A-=Y[c],A<0)return-1;if(A>0&&(t===Cu||w!==1))return-1;for(T[1]=0,c=1;c<_s;c++)T[c+1]=T[c]+Y[c];for(f=0;f<r;f++)e[a+f]!==0&&(o[T[e[a+f]]++]=f);if(t===Cu?(D=j=o,R=20):t===zl?(D=m1,j=h1,R=257):(D=g1,j=b1,R=0),_=0,f=0,c=g,H=s,v=p,b=0,$=-1,L=1<<p,M=L-1,t===zl&&L>Eu||t===qu&&L>ju)return 1;for(;;){O=c-b,o[f]+1<R?(q=0,Z=o[f]):o[f]>=R?(q=j[o[f]-R],Z=D[o[f]-R]):(q=96,Z=0),S=1<<c-b,k=1<<v,g=k;do k-=S,n[H+(_>>b)+k]=O<<24|q<<16|Z|0;while(k!==0);for(S=1<<c-1;_&S;)S>>=1;if(S!==0?(_&=S-1,_+=S):_=0,f++,--Y[c]===0){if(c===w)break;c=e[a+o[f]]}if(c>p&&(_&M)!==$){for(b===0&&(b=p),H+=g,v=c-b,A=1<<v;v+b<w&&(A-=Y[v+b],!(A<=0));)v++,A<<=1;if(L+=1<<v,t===zl&&L>Eu||t===qu&&L>ju)return 1;$=_&M,n[$]=p<<24|v<<16|H-s|0}}return _!==0&&(n[H+_]=c-b<<24|64<<16|0),l.bits=p,0};var wi=x1;const y1=0,tm=1,am=2,{Z_FINISH:Iu,Z_BLOCK:v1,Z_TREES:yo,Z_OK:ls,Z_STREAM_END:w1,Z_NEED_DICT:k1,Z_STREAM_ERROR:cr,Z_DATA_ERROR:rm,Z_MEM_ERROR:nm,Z_BUF_ERROR:S1,Z_DEFLATED:Mu}=Zf,Xo=16180,Du=16181,Fu=16182,Ru=16183,Bu=16184,Ou=16185,Uu=16186,Hu=16187,Ku=16188,Gu=16189,Ko=16190,ln=16191,Wl=16192,zu=16193,Vl=16194,Wu=16195,Vu=16196,Ju=16197,Yu=16198,vo=16199,wo=16200,Xu=16201,Zu=16202,Qu=16203,ep=16204,tp=16205,Jl=16206,ap=16207,rp=16208,Ht=16209,sm=16210,im=16211,L1=852,A1=592,_1=15,P1=_1,np=t=>(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24);function N1(){this.strm=null,this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}const cs=t=>{if(!t)return 1;const e=t.state;return!e||e.strm!==t||e.mode<Xo||e.mode>im?1:0},om=t=>{if(cs(t))return cr;const e=t.state;return t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=Xo,e.last=0,e.havedict=0,e.flags=-1,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Int32Array(L1),e.distcode=e.distdyn=new Int32Array(A1),e.sane=1,e.back=-1,ls},lm=t=>{if(cs(t))return cr;const e=t.state;return e.wsize=0,e.whave=0,e.wnext=0,om(t)},dm=(t,e)=>{let a;if(cs(t))return cr;const r=t.state;return e<0?(a=0,e=-e):(a=(e>>4)+5,e<48&&(e&=15)),e&&(e<8||e>15)?cr:(r.window!==null&&r.wbits!==e&&(r.window=null),r.wrap=a,r.wbits=e,lm(t))},cm=(t,e)=>{if(!t)return cr;const a=new N1;t.state=a,a.strm=t,a.window=null,a.mode=Xo;const r=dm(t,e);return r!==ls&&(t.state=null),r},$1=t=>cm(t,P1);let sp=!0,Yl,Xl;const T1=t=>{if(sp){Yl=new Int32Array(512),Xl=new Int32Array(32);let e=0;for(;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(wi(tm,t.lens,0,288,Yl,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;wi(am,t.lens,0,32,Xl,0,t.work,{bits:5}),sp=!1}t.lencode=Yl,t.lenbits=9,t.distcode=Xl,t.distbits=5},um=(t,e,a,r)=>{let n;const s=t.state;return s.window===null&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new Uint8Array(s.wsize)),r>=s.wsize?(s.window.set(e.subarray(a-s.wsize,a),0),s.wnext=0,s.whave=s.wsize):(n=s.wsize-s.wnext,n>r&&(n=r),s.window.set(e.subarray(a-r,a-r+n),s.wnext),r-=n,r?(s.window.set(e.subarray(a-r,a),0),s.wnext=r,s.whave=s.wsize):(s.wnext+=n,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=n))),0},E1=(t,e)=>{let a,r,n,s,o,l,d,c,f,g,w,p,v,b,A=0,L,_,S,k,$,M,H,D;const R=new Uint8Array(4);let Y,T;const j=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(cs(t)||!t.output||!t.input&&t.avail_in!==0)return cr;a=t.state,a.mode===ln&&(a.mode=Wl),o=t.next_out,n=t.output,d=t.avail_out,s=t.next_in,r=t.input,l=t.avail_in,c=a.hold,f=a.bits,g=l,w=d,D=ls;e:for(;;)switch(a.mode){case Xo:if(a.wrap===0){a.mode=Wl;break}for(;f<16;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(a.wrap&2&&c===35615){a.wbits===0&&(a.wbits=15),a.check=0,R[0]=c&255,R[1]=c>>>8&255,a.check=Cr(a.check,R,2,0),c=0,f=0,a.mode=Du;break}if(a.head&&(a.head.done=!1),!(a.wrap&1)||(((c&255)<<8)+(c>>8))%31){t.msg="incorrect header check",a.mode=Ht;break}if((c&15)!==Mu){t.msg="unknown compression method",a.mode=Ht;break}if(c>>>=4,f-=4,H=(c&15)+8,a.wbits===0&&(a.wbits=H),H>15||H>a.wbits){t.msg="invalid window size",a.mode=Ht;break}a.dmax=1<<a.wbits,a.flags=0,t.adler=a.check=1,a.mode=c&512?Gu:ln,c=0,f=0;break;case Du:for(;f<16;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(a.flags=c,(a.flags&255)!==Mu){t.msg="unknown compression method",a.mode=Ht;break}if(a.flags&57344){t.msg="unknown header flags set",a.mode=Ht;break}a.head&&(a.head.text=c>>8&1),a.flags&512&&a.wrap&4&&(R[0]=c&255,R[1]=c>>>8&255,a.check=Cr(a.check,R,2,0)),c=0,f=0,a.mode=Fu;case Fu:for(;f<32;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}a.head&&(a.head.time=c),a.flags&512&&a.wrap&4&&(R[0]=c&255,R[1]=c>>>8&255,R[2]=c>>>16&255,R[3]=c>>>24&255,a.check=Cr(a.check,R,4,0)),c=0,f=0,a.mode=Ru;case Ru:for(;f<16;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}a.head&&(a.head.xflags=c&255,a.head.os=c>>8),a.flags&512&&a.wrap&4&&(R[0]=c&255,R[1]=c>>>8&255,a.check=Cr(a.check,R,2,0)),c=0,f=0,a.mode=Bu;case Bu:if(a.flags&1024){for(;f<16;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}a.length=c,a.head&&(a.head.extra_len=c),a.flags&512&&a.wrap&4&&(R[0]=c&255,R[1]=c>>>8&255,a.check=Cr(a.check,R,2,0)),c=0,f=0}else a.head&&(a.head.extra=null);a.mode=Ou;case Ou:if(a.flags&1024&&(p=a.length,p>l&&(p=l),p&&(a.head&&(H=a.head.extra_len-a.length,a.head.extra||(a.head.extra=new Uint8Array(a.head.extra_len)),a.head.extra.set(r.subarray(s,s+p),H)),a.flags&512&&a.wrap&4&&(a.check=Cr(a.check,r,p,s)),l-=p,s+=p,a.length-=p),a.length))break e;a.length=0,a.mode=Uu;case Uu:if(a.flags&2048){if(l===0)break e;p=0;do H=r[s+p++],a.head&&H&&a.length<65536&&(a.head.name+=String.fromCharCode(H));while(H&&p<l);if(a.flags&512&&a.wrap&4&&(a.check=Cr(a.check,r,p,s)),l-=p,s+=p,H)break e}else a.head&&(a.head.name=null);a.length=0,a.mode=Hu;case Hu:if(a.flags&4096){if(l===0)break e;p=0;do H=r[s+p++],a.head&&H&&a.length<65536&&(a.head.comment+=String.fromCharCode(H));while(H&&p<l);if(a.flags&512&&a.wrap&4&&(a.check=Cr(a.check,r,p,s)),l-=p,s+=p,H)break e}else a.head&&(a.head.comment=null);a.mode=Ku;case Ku:if(a.flags&512){for(;f<16;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(a.wrap&4&&c!==(a.check&65535)){t.msg="header crc mismatch",a.mode=Ht;break}c=0,f=0}a.head&&(a.head.hcrc=a.flags>>9&1,a.head.done=!0),t.adler=a.check=0,a.mode=ln;break;case Gu:for(;f<32;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}t.adler=a.check=np(c),c=0,f=0,a.mode=Ko;case Ko:if(a.havedict===0)return t.next_out=o,t.avail_out=d,t.next_in=s,t.avail_in=l,a.hold=c,a.bits=f,k1;t.adler=a.check=1,a.mode=ln;case ln:if(e===v1||e===yo)break e;case Wl:if(a.last){c>>>=f&7,f-=f&7,a.mode=Jl;break}for(;f<3;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}switch(a.last=c&1,c>>>=1,f-=1,c&3){case 0:a.mode=zu;break;case 1:if(T1(a),a.mode=vo,e===yo){c>>>=2,f-=2;break e}break;case 2:a.mode=Vu;break;case 3:t.msg="invalid block type",a.mode=Ht}c>>>=2,f-=2;break;case zu:for(c>>>=f&7,f-=f&7;f<32;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if((c&65535)!==(c>>>16^65535)){t.msg="invalid stored block lengths",a.mode=Ht;break}if(a.length=c&65535,c=0,f=0,a.mode=Vl,e===yo)break e;case Vl:a.mode=Wu;case Wu:if(p=a.length,p){if(p>l&&(p=l),p>d&&(p=d),p===0)break e;n.set(r.subarray(s,s+p),o),l-=p,s+=p,d-=p,o+=p,a.length-=p;break}a.mode=ln;break;case Vu:for(;f<14;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(a.nlen=(c&31)+257,c>>>=5,f-=5,a.ndist=(c&31)+1,c>>>=5,f-=5,a.ncode=(c&15)+4,c>>>=4,f-=4,a.nlen>286||a.ndist>30){t.msg="too many length or distance symbols",a.mode=Ht;break}a.have=0,a.mode=Ju;case Ju:for(;a.have<a.ncode;){for(;f<3;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}a.lens[j[a.have++]]=c&7,c>>>=3,f-=3}for(;a.have<19;)a.lens[j[a.have++]]=0;if(a.lencode=a.lendyn,a.lenbits=7,Y={bits:a.lenbits},D=wi(y1,a.lens,0,19,a.lencode,0,a.work,Y),a.lenbits=Y.bits,D){t.msg="invalid code lengths set",a.mode=Ht;break}a.have=0,a.mode=Yu;case Yu:for(;a.have<a.nlen+a.ndist;){for(;A=a.lencode[c&(1<<a.lenbits)-1],L=A>>>24,_=A>>>16&255,S=A&65535,!(L<=f);){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(S<16)c>>>=L,f-=L,a.lens[a.have++]=S;else{if(S===16){for(T=L+2;f<T;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(c>>>=L,f-=L,a.have===0){t.msg="invalid bit length repeat",a.mode=Ht;break}H=a.lens[a.have-1],p=3+(c&3),c>>>=2,f-=2}else if(S===17){for(T=L+3;f<T;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}c>>>=L,f-=L,H=0,p=3+(c&7),c>>>=3,f-=3}else{for(T=L+7;f<T;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}c>>>=L,f-=L,H=0,p=11+(c&127),c>>>=7,f-=7}if(a.have+p>a.nlen+a.ndist){t.msg="invalid bit length repeat",a.mode=Ht;break}for(;p--;)a.lens[a.have++]=H}}if(a.mode===Ht)break;if(a.lens[256]===0){t.msg="invalid code -- missing end-of-block",a.mode=Ht;break}if(a.lenbits=9,Y={bits:a.lenbits},D=wi(tm,a.lens,0,a.nlen,a.lencode,0,a.work,Y),a.lenbits=Y.bits,D){t.msg="invalid literal/lengths set",a.mode=Ht;break}if(a.distbits=6,a.distcode=a.distdyn,Y={bits:a.distbits},D=wi(am,a.lens,a.nlen,a.ndist,a.distcode,0,a.work,Y),a.distbits=Y.bits,D){t.msg="invalid distances set",a.mode=Ht;break}if(a.mode=vo,e===yo)break e;case vo:a.mode=wo;case wo:if(l>=6&&d>=258){t.next_out=o,t.avail_out=d,t.next_in=s,t.avail_in=l,a.hold=c,a.bits=f,f1(t,w),o=t.next_out,n=t.output,d=t.avail_out,s=t.next_in,r=t.input,l=t.avail_in,c=a.hold,f=a.bits,a.mode===ln&&(a.back=-1);break}for(a.back=0;A=a.lencode[c&(1<<a.lenbits)-1],L=A>>>24,_=A>>>16&255,S=A&65535,!(L<=f);){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(_&&!(_&240)){for(k=L,$=_,M=S;A=a.lencode[M+((c&(1<<k+$)-1)>>k)],L=A>>>24,_=A>>>16&255,S=A&65535,!(k+L<=f);){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}c>>>=k,f-=k,a.back+=k}if(c>>>=L,f-=L,a.back+=L,a.length=S,_===0){a.mode=tp;break}if(_&32){a.back=-1,a.mode=ln;break}if(_&64){t.msg="invalid literal/length code",a.mode=Ht;break}a.extra=_&15,a.mode=Xu;case Xu:if(a.extra){for(T=a.extra;f<T;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}a.length+=c&(1<<a.extra)-1,c>>>=a.extra,f-=a.extra,a.back+=a.extra}a.was=a.length,a.mode=Zu;case Zu:for(;A=a.distcode[c&(1<<a.distbits)-1],L=A>>>24,_=A>>>16&255,S=A&65535,!(L<=f);){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(!(_&240)){for(k=L,$=_,M=S;A=a.distcode[M+((c&(1<<k+$)-1)>>k)],L=A>>>24,_=A>>>16&255,S=A&65535,!(k+L<=f);){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}c>>>=k,f-=k,a.back+=k}if(c>>>=L,f-=L,a.back+=L,_&64){t.msg="invalid distance code",a.mode=Ht;break}a.offset=S,a.extra=_&15,a.mode=Qu;case Qu:if(a.extra){for(T=a.extra;f<T;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}a.offset+=c&(1<<a.extra)-1,c>>>=a.extra,f-=a.extra,a.back+=a.extra}if(a.offset>a.dmax){t.msg="invalid distance too far back",a.mode=Ht;break}a.mode=ep;case ep:if(d===0)break e;if(p=w-d,a.offset>p){if(p=a.offset-p,p>a.whave&&a.sane){t.msg="invalid distance too far back",a.mode=Ht;break}p>a.wnext?(p-=a.wnext,v=a.wsize-p):v=a.wnext-p,p>a.length&&(p=a.length),b=a.window}else b=n,v=o-a.offset,p=a.length;p>d&&(p=d),d-=p,a.length-=p;do n[o++]=b[v++];while(--p);a.length===0&&(a.mode=wo);break;case tp:if(d===0)break e;n[o++]=a.length,d--,a.mode=wo;break;case Jl:if(a.wrap){for(;f<32;){if(l===0)break e;l--,c|=r[s++]<<f,f+=8}if(w-=d,t.total_out+=w,a.total+=w,a.wrap&4&&w&&(t.adler=a.check=a.flags?Cr(a.check,n,w,o-w):Ad(a.check,n,w,o-w)),w=d,a.wrap&4&&(a.flags?c:np(c))!==a.check){t.msg="incorrect data check",a.mode=Ht;break}c=0,f=0}a.mode=ap;case ap:if(a.wrap&&a.flags){for(;f<32;){if(l===0)break e;l--,c+=r[s++]<<f,f+=8}if(a.wrap&4&&c!==(a.total&4294967295)){t.msg="incorrect length check",a.mode=Ht;break}c=0,f=0}a.mode=rp;case rp:D=w1;break e;case Ht:D=rm;break e;case sm:return nm;case im:default:return cr}return t.next_out=o,t.avail_out=d,t.next_in=s,t.avail_in=l,a.hold=c,a.bits=f,(a.wsize||w!==t.avail_out&&a.mode<Ht&&(a.mode<Jl||e!==Iu))&&um(t,t.output,t.next_out,w-t.avail_out),g-=t.avail_in,w-=t.avail_out,t.total_in+=g,t.total_out+=w,a.total+=w,a.wrap&4&&w&&(t.adler=a.check=a.flags?Cr(a.check,n,w,t.next_out-w):Ad(a.check,n,w,t.next_out-w)),t.data_type=a.bits+(a.last?64:0)+(a.mode===ln?128:0)+(a.mode===vo||a.mode===Vl?256:0),(g===0&&w===0||e===Iu)&&D===ls&&(D=S1),D},j1=t=>{if(cs(t))return cr;let e=t.state;return e.window&&(e.window=null),t.state=null,ls},C1=(t,e)=>{if(cs(t))return cr;const a=t.state;return a.wrap&2?(a.head=e,e.done=!1,ls):cr},q1=(t,e)=>{const a=e.length;let r,n,s;return cs(t)||(r=t.state,r.wrap!==0&&r.mode!==Ko)?cr:r.mode===Ko&&(n=1,n=Ad(n,e,a,0),n!==r.check)?rm:(s=um(t,e,a,a),s?(r.mode=sm,nm):(r.havedict=1,ls))};var I1=lm,M1=dm,D1=om,F1=$1,R1=cm,B1=E1,O1=j1,U1=C1,H1=q1,K1="pako inflate (from Nodeca project)",dn={inflateReset:I1,inflateReset2:M1,inflateResetKeep:D1,inflateInit:F1,inflateInit2:R1,inflate:B1,inflateEnd:O1,inflateGetHeader:U1,inflateSetDictionary:H1,inflateInfo:K1};function G1(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}var z1=G1;const pm=Object.prototype.toString,{Z_NO_FLUSH:W1,Z_FINISH:V1,Z_OK:Si,Z_STREAM_END:Zl,Z_NEED_DICT:Ql,Z_STREAM_ERROR:J1,Z_DATA_ERROR:ip,Z_MEM_ERROR:Y1}=Zf;function $i(t){this.options=Qf.assign({chunkSize:1024*64,windowBits:15,to:""},t||{});const e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15||(e.windowBits|=15)),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new u1,this.strm.avail_out=0;let a=dn.inflateInit2(this.strm,e.windowBits);if(a!==Si)throw new Error(_d[a]);if(this.header=new z1,dn.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=Pd.string2buf(e.dictionary):pm.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(a=dn.inflateSetDictionary(this.strm,e.dictionary),a!==Si)))throw new Error(_d[a])}$i.prototype.push=function(t,e){const a=this.strm,r=this.options.chunkSize,n=this.options.dictionary;let s,o,l;if(this.ended)return!1;for(e===~~e?o=e:o=e===!0?V1:W1,pm.call(t)==="[object ArrayBuffer]"?a.input=new Uint8Array(t):a.input=t,a.next_in=0,a.avail_in=a.input.length;;){for(a.avail_out===0&&(a.output=new Uint8Array(r),a.next_out=0,a.avail_out=r),s=dn.inflate(a,o),s===Ql&&n&&(s=dn.inflateSetDictionary(a,n),s===Si?s=dn.inflate(a,o):s===ip&&(s=Ql));a.avail_in>0&&s===Zl&&a.state.wrap>0&&t[a.next_in]!==0;)dn.inflateReset(a),s=dn.inflate(a,o);switch(s){case J1:case ip:case Ql:case Y1:return this.onEnd(s),this.ended=!0,!1}if(l=a.avail_out,a.next_out&&(a.avail_out===0||s===Zl))if(this.options.to==="string"){let d=Pd.utf8border(a.output,a.next_out),c=a.next_out-d,f=Pd.buf2string(a.output,d);a.next_out=c,a.avail_out=r-c,c&&a.output.set(a.output.subarray(d,d+c),0),this.onData(f)}else this.onData(a.output.length===a.next_out?a.output:a.output.subarray(0,a.next_out));if(!(s===Si&&l===0)){if(s===Zl)return s=dn.inflateEnd(this.strm),this.onEnd(s),this.ended=!0,!0;if(a.avail_in===0)break}}return!0};$i.prototype.onData=function(t){this.chunks.push(t)};$i.prototype.onEnd=function(t){t===Si&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=Qf.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function X1(t,e){const a=new $i(e);if(a.push(t),a.err)throw a.msg||_d[a.err];return a.result}var Z1=$i,Q1=X1,ey={Inflate:Z1,inflate:Q1};const{Inflate:ty,inflate:ay}=ey;var op=ty,ry=ay;const fm=[];for(let t=0;t<256;t++){let e=t;for(let a=0;a<8;a++)e&1?e=3988292384^e>>>1:e=e>>>1;fm[t]=e}const lp=4294967295;function ny(t,e,a){let r=t;for(let n=0;n<a;n++)r=fm[(r^e[n])&255]^r>>>8;return r}function sy(t,e){return(ny(lp,t,e)^lp)>>>0}function dp(t,e,a){const r=t.readUint32(),n=sy(new Uint8Array(t.buffer,t.byteOffset+t.offset-e-4,e),e);if(n!==r)throw new Error(`CRC mismatch for chunk ${a}. Expected ${r}, found ${n}`)}function mm(t,e,a){for(let r=0;r<a;r++)e[r]=t[r]}function hm(t,e,a,r){let n=0;for(;n<r;n++)e[n]=t[n];for(;n<a;n++)e[n]=t[n]+e[n-r]&255}function gm(t,e,a,r){let n=0;if(a.length===0)for(;n<r;n++)e[n]=t[n];else for(;n<r;n++)e[n]=t[n]+a[n]&255}function bm(t,e,a,r,n){let s=0;if(a.length===0){for(;s<n;s++)e[s]=t[s];for(;s<r;s++)e[s]=t[s]+(e[s-n]>>1)&255}else{for(;s<n;s++)e[s]=t[s]+(a[s]>>1)&255;for(;s<r;s++)e[s]=t[s]+(e[s-n]+a[s]>>1)&255}}function xm(t,e,a,r,n){let s=0;if(a.length===0){for(;s<n;s++)e[s]=t[s];for(;s<r;s++)e[s]=t[s]+e[s-n]&255}else{for(;s<n;s++)e[s]=t[s]+a[s]&255;for(;s<r;s++)e[s]=t[s]+iy(e[s-n],a[s],a[s-n])&255}}function iy(t,e,a){const r=t+e-a,n=Math.abs(r-t),s=Math.abs(r-e),o=Math.abs(r-a);return n<=s&&n<=o?t:s<=o?e:a}function oy(t,e,a,r,n,s){switch(t){case 0:mm(e,a,n);break;case 1:hm(e,a,n,s);break;case 2:gm(e,a,r,n);break;case 3:bm(e,a,r,n,s);break;case 4:xm(e,a,r,n,s);break;default:throw new Error(`Unsupported filter: ${t}`)}}const ly=new Uint16Array([255]),dy=new Uint8Array(ly.buffer),cy=dy[0]===255;function uy(t){const{data:e,width:a,height:r,channels:n,depth:s}=t,o=[{x:0,y:0,xStep:8,yStep:8},{x:4,y:0,xStep:8,yStep:8},{x:0,y:4,xStep:4,yStep:8},{x:2,y:0,xStep:4,yStep:4},{x:0,y:2,xStep:2,yStep:4},{x:1,y:0,xStep:2,yStep:2},{x:0,y:1,xStep:1,yStep:2}],l=Math.ceil(s/8)*n,d=new Uint8Array(r*a*l);let c=0;for(let f=0;f<7;f++){const g=o[f],w=Math.ceil((a-g.x)/g.xStep),p=Math.ceil((r-g.y)/g.yStep);if(w<=0||p<=0)continue;const v=w*l,b=new Uint8Array(v);for(let A=0;A<p;A++){const L=e[c++],_=e.subarray(c,c+v);c+=v;const S=new Uint8Array(v);oy(L,_,S,b,v,l),b.set(S);for(let k=0;k<w;k++){const $=g.x+k*g.xStep,M=g.y+A*g.yStep;if(!($>=a||M>=r))for(let H=0;H<l;H++)d[(M*a+$)*l+H]=S[k*l+H]}}}if(s===16){const f=new Uint16Array(d.buffer);if(cy)for(let g=0;g<f.length;g++)f[g]=py(f[g]);return f}else return d}function py(t){return(t&255)<<8|t>>8&255}const fy=new Uint16Array([255]),my=new Uint8Array(fy.buffer),hy=my[0]===255,gy=new Uint8Array(0);function cp(t){const{data:e,width:a,height:r,channels:n,depth:s}=t,o=Math.ceil(s/8)*n,l=Math.ceil(s/8*n*a),d=new Uint8Array(r*l);let c=gy,f=0,g,w;for(let p=0;p<r;p++){switch(g=e.subarray(f+1,f+1+l),w=d.subarray(p*l,(p+1)*l),e[f]){case 0:mm(g,w,l);break;case 1:hm(g,w,l,o);break;case 2:gm(g,w,c,l);break;case 3:bm(g,w,c,l,o);break;case 4:xm(g,w,c,l,o);break;default:throw new Error(`Unsupported filter: ${e[f]}`)}c=w,f+=l+1}if(s===16){const p=new Uint16Array(d.buffer);if(hy)for(let v=0;v<p.length;v++)p[v]=by(p[v]);return p}else return d}function by(t){return(t&255)<<8|t>>8&255}const Eo=Uint8Array.of(137,80,78,71,13,10,26,10);function up(t){if(!xy(t.readBytes(Eo.length)))throw new Error("wrong PNG signature")}function xy(t){if(t.length<Eo.length)return!1;for(let e=0;e<Eo.length;e++)if(t[e]!==Eo[e])return!1;return!0}const yy="tEXt",vy=0,ym=new TextDecoder("latin1");function wy(t){if(Sy(t),t.length===0||t.length>79)throw new Error("keyword length must be between 1 and 79")}const ky=/^[\u0000-\u00FF]*$/;function Sy(t){if(!ky.test(t))throw new Error("invalid latin1 text")}function Ly(t,e,a){const r=vm(e);t[r]=Ay(e,a-r.length-1)}function vm(t){for(t.mark();t.readByte()!==vy;);const e=t.offset;t.reset();const a=ym.decode(t.readBytes(e-t.offset-1));return t.skip(1),wy(a),a}function Ay(t,e){return ym.decode(t.readBytes(e))}const Wa={UNKNOWN:-1,GREYSCALE:0,TRUECOLOUR:2,INDEXED_COLOUR:3,GREYSCALE_ALPHA:4,TRUECOLOUR_ALPHA:6},ed={UNKNOWN:-1,DEFLATE:0},pp={UNKNOWN:-1,ADAPTIVE:0},td={UNKNOWN:-1,NO_INTERLACE:0,ADAM7:1},ko={NONE:0,BACKGROUND:1,PREVIOUS:2},ad={SOURCE:0,OVER:1};class _y extends ec{constructor(a,r={}){super(a);Tt(this,"_checkCrc");Tt(this,"_inflator");Tt(this,"_png");Tt(this,"_apng");Tt(this,"_end");Tt(this,"_hasPalette");Tt(this,"_palette");Tt(this,"_hasTransparency");Tt(this,"_transparency");Tt(this,"_compressionMethod");Tt(this,"_filterMethod");Tt(this,"_interlaceMethod");Tt(this,"_colorType");Tt(this,"_isAnimated");Tt(this,"_numberOfFrames");Tt(this,"_numberOfPlays");Tt(this,"_frames");Tt(this,"_writingDataChunks");const{checkCrc:n=!1}=r;this._checkCrc=n,this._inflator=new op,this._png={width:-1,height:-1,channels:-1,data:new Uint8Array(0),depth:1,text:{}},this._apng={width:-1,height:-1,channels:-1,depth:1,numberOfFrames:1,numberOfPlays:0,text:{},frames:[]},this._end=!1,this._hasPalette=!1,this._palette=[],this._hasTransparency=!1,this._transparency=new Uint16Array(0),this._compressionMethod=ed.UNKNOWN,this._filterMethod=pp.UNKNOWN,this._interlaceMethod=td.UNKNOWN,this._colorType=Wa.UNKNOWN,this._isAnimated=!1,this._numberOfFrames=1,this._numberOfPlays=0,this._frames=[],this._writingDataChunks=!1,this.setBigEndian()}decode(){for(up(this);!this._end;){const a=this.readUint32(),r=this.readChars(4);this.decodeChunk(a,r)}return this.decodeImage(),this._png}decodeApng(){for(up(this);!this._end;){const a=this.readUint32(),r=this.readChars(4);this.decodeApngChunk(a,r)}return this.decodeApngImage(),this._apng}decodeChunk(a,r){const n=this.offset;switch(r){case"IHDR":this.decodeIHDR();break;case"PLTE":this.decodePLTE(a);break;case"IDAT":this.decodeIDAT(a);break;case"IEND":this._end=!0;break;case"tRNS":this.decodetRNS(a);break;case"iCCP":this.decodeiCCP(a);break;case yy:Ly(this._png.text,this,a);break;case"pHYs":this.decodepHYs();break;default:this.skip(a);break}if(this.offset-n!==a)throw new Error(`Length mismatch while decoding chunk ${r}`);this._checkCrc?dp(this,a+4,r):this.skip(4)}decodeApngChunk(a,r){const n=this.offset;switch(r!=="fdAT"&&r!=="IDAT"&&this._writingDataChunks&&this.pushDataToFrame(),r){case"acTL":this.decodeACTL();break;case"fcTL":this.decodeFCTL();break;case"fdAT":this.decodeFDAT(a);break;default:this.decodeChunk(a,r),this.offset=n+a;break}if(this.offset-n!==a)throw new Error(`Length mismatch while decoding chunk ${r}`);this._checkCrc?dp(this,a+4,r):this.skip(4)}decodeIHDR(){const a=this._png;a.width=this.readUint32(),a.height=this.readUint32(),a.depth=Py(this.readUint8());const r=this.readUint8();this._colorType=r;let n;switch(r){case Wa.GREYSCALE:n=1;break;case Wa.TRUECOLOUR:n=3;break;case Wa.INDEXED_COLOUR:n=1;break;case Wa.GREYSCALE_ALPHA:n=2;break;case Wa.TRUECOLOUR_ALPHA:n=4;break;case Wa.UNKNOWN:default:throw new Error(`Unknown color type: ${r}`)}if(this._png.channels=n,this._compressionMethod=this.readUint8(),this._compressionMethod!==ed.DEFLATE)throw new Error(`Unsupported compression method: ${this._compressionMethod}`);this._filterMethod=this.readUint8(),this._interlaceMethod=this.readUint8()}decodeACTL(){this._numberOfFrames=this.readUint32(),this._numberOfPlays=this.readUint32(),this._isAnimated=!0}decodeFCTL(){const a={sequenceNumber:this.readUint32(),width:this.readUint32(),height:this.readUint32(),xOffset:this.readUint32(),yOffset:this.readUint32(),delayNumber:this.readUint16(),delayDenominator:this.readUint16(),disposeOp:this.readUint8(),blendOp:this.readUint8(),data:new Uint8Array(0)};this._frames.push(a)}decodePLTE(a){if(a%3!==0)throw new RangeError(`PLTE field length must be a multiple of 3. Got ${a}`);const r=a/3;this._hasPalette=!0;const n=[];this._palette=n;for(let s=0;s<r;s++)n.push([this.readUint8(),this.readUint8(),this.readUint8()])}decodeIDAT(a){this._writingDataChunks=!0;const r=a,n=this.offset+this.byteOffset;if(this._inflator.push(new Uint8Array(this.buffer,n,r)),this._inflator.err)throw new Error(`Error while decompressing the data: ${this._inflator.err}`);this.skip(a)}decodeFDAT(a){this._writingDataChunks=!0;let r=a,n=this.offset+this.byteOffset;if(n+=4,r-=4,this._inflator.push(new Uint8Array(this.buffer,n,r)),this._inflator.err)throw new Error(`Error while decompressing the data: ${this._inflator.err}`);this.skip(a)}decodetRNS(a){switch(this._colorType){case Wa.GREYSCALE:case Wa.TRUECOLOUR:{if(a%2!==0)throw new RangeError(`tRNS chunk length must be a multiple of 2. Got ${a}`);if(a/2>this._png.width*this._png.height)throw new Error(`tRNS chunk contains more alpha values than there are pixels (${a/2} vs ${this._png.width*this._png.height})`);this._hasTransparency=!0,this._transparency=new Uint16Array(a/2);for(let r=0;r<a/2;r++)this._transparency[r]=this.readUint16();break}case Wa.INDEXED_COLOUR:{if(a>this._palette.length)throw new Error(`tRNS chunk contains more alpha values than there are palette colors (${a} vs ${this._palette.length})`);let r=0;for(;r<a;r++){const n=this.readByte();this._palette[r].push(n)}for(;r<this._palette.length;r++)this._palette[r].push(255);break}case Wa.UNKNOWN:case Wa.GREYSCALE_ALPHA:case Wa.TRUECOLOUR_ALPHA:default:throw new Error(`tRNS chunk is not supported for color type ${this._colorType}`)}}decodeiCCP(a){const r=vm(this),n=this.readUint8();if(n!==ed.DEFLATE)throw new Error(`Unsupported iCCP compression method: ${n}`);const s=this.readBytes(a-r.length-2);this._png.iccEmbeddedProfile={name:r,profile:ry(s)}}decodepHYs(){const a=this.readUint32(),r=this.readUint32(),n=this.readByte();this._png.resolution={x:a,y:r,unit:n}}decodeApngImage(){this._apng.width=this._png.width,this._apng.height=this._png.height,this._apng.channels=this._png.channels,this._apng.depth=this._png.depth,this._apng.numberOfFrames=this._numberOfFrames,this._apng.numberOfPlays=this._numberOfPlays,this._apng.text=this._png.text,this._apng.resolution=this._png.resolution;for(let a=0;a<this._numberOfFrames;a++){const r={sequenceNumber:this._frames[a].sequenceNumber,delayNumber:this._frames[a].delayNumber,delayDenominator:this._frames[a].delayDenominator,data:this._apng.depth===8?new Uint8Array(this._apng.width*this._apng.height*this._apng.channels):new Uint16Array(this._apng.width*this._apng.height*this._apng.channels)},n=this._frames.at(a);if(n){if(n.data=cp({data:n.data,width:n.width,height:n.height,channels:this._apng.channels,depth:this._apng.depth}),this._hasPalette&&(this._apng.palette=this._palette),this._hasTransparency&&(this._apng.transparency=this._transparency),a===0||n.xOffset===0&&n.yOffset===0&&n.width===this._png.width&&n.height===this._png.height)r.data=n.data;else{const s=this._apng.frames.at(a-1);this.disposeFrame(n,s,r),this.addFrameDataToCanvas(r,n)}this._apng.frames.push(r)}}return this._apng}disposeFrame(a,r,n){switch(a.disposeOp){case ko.NONE:break;case ko.BACKGROUND:for(let s=0;s<this._png.height;s++)for(let o=0;o<this._png.width;o++){const l=(s*a.width+o)*this._png.channels;for(let d=0;d<this._png.channels;d++)n.data[l+d]=0}break;case ko.PREVIOUS:n.data.set(r.data);break;default:throw new Error("Unknown disposeOp")}}addFrameDataToCanvas(a,r){const n=1<<this._png.depth,s=(o,l)=>{const d=((o+r.yOffset)*this._png.width+r.xOffset+l)*this._png.channels,c=(o*r.width+l)*this._png.channels;return{index:d,frameIndex:c}};switch(r.blendOp){case ad.SOURCE:for(let o=0;o<r.height;o++)for(let l=0;l<r.width;l++){const{index:d,frameIndex:c}=s(o,l);for(let f=0;f<this._png.channels;f++)a.data[d+f]=r.data[c+f]}break;case ad.OVER:for(let o=0;o<r.height;o++)for(let l=0;l<r.width;l++){const{index:d,frameIndex:c}=s(o,l);for(let f=0;f<this._png.channels;f++){const g=r.data[c+this._png.channels-1]/n,w=f%(this._png.channels-1)===0?1:r.data[c+f],p=Math.floor(g*w+(1-g)*a.data[d+f]);a.data[d+f]+=p}}break;default:throw new Error("Unknown blendOp")}}decodeImage(){var r;if(this._inflator.err)throw new Error(`Error while decompressing the data: ${this._inflator.err}`);const a=this._isAnimated?((r=this._frames)==null?void 0:r.at(0)).data:this._inflator.result;if(this._filterMethod!==pp.ADAPTIVE)throw new Error(`Filter method ${this._filterMethod} not supported`);if(this._interlaceMethod===td.NO_INTERLACE)this._png.data=cp({data:a,width:this._png.width,height:this._png.height,channels:this._png.channels,depth:this._png.depth});else if(this._interlaceMethod===td.ADAM7)this._png.data=uy({data:a,width:this._png.width,height:this._png.height,channels:this._png.channels,depth:this._png.depth});else throw new Error(`Interlace method ${this._interlaceMethod} not supported`);this._hasPalette&&(this._png.palette=this._palette),this._hasTransparency&&(this._png.transparency=this._transparency)}pushDataToFrame(){const a=this._inflator.result,r=this._frames.at(-1);r?r.data=a:this._frames.push({sequenceNumber:0,width:this._png.width,height:this._png.height,xOffset:0,yOffset:0,delayNumber:0,delayDenominator:0,disposeOp:ko.NONE,blendOp:ad.SOURCE,data:a}),this._inflator=new op,this._writingDataChunks=!1}}function Py(t){if(t!==1&&t!==2&&t!==4&&t!==8&&t!==16)throw new Error(`invalid bit depth: ${t}`);return t}var fp;(function(t){t[t.UNKNOWN=0]="UNKNOWN",t[t.METRE=1]="METRE"})(fp||(fp={}));function Ny(t,e){return new _y(t,e).decode()}var Qe=function(){return typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this}();function rd(){Qe.console&&typeof Qe.console.log=="function"&&Qe.console.log.apply(Qe.console,arguments)}var It={log:rd,warn:function(t){Qe.console&&(typeof Qe.console.warn=="function"?Qe.console.warn.apply(Qe.console,arguments):rd.call(null,arguments))},error:function(t){Qe.console&&(typeof Qe.console.error=="function"?Qe.console.error.apply(Qe.console,arguments):rd(t))}};function nd(t,e,a){var r=new XMLHttpRequest;r.open("GET",t),r.responseType="blob",r.onload=function(){es(r.response,e,a)},r.onerror=function(){It.error("could not download file")},r.send()}function mp(t){var e=new XMLHttpRequest;e.open("HEAD",t,!1);try{e.send()}catch{}return e.status>=200&&e.status<=299}function So(t){try{t.dispatchEvent(new MouseEvent("click"))}catch{var e=document.createEvent("MouseEvents");e.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),t.dispatchEvent(e)}}var es=Qe.saveAs||((typeof window>"u"?"undefined":jt(window))!=="object"||window!==Qe?function(){}:typeof HTMLAnchorElement<"u"&&"download"in HTMLAnchorElement.prototype?function(t,e,a){var r=Qe.URL||Qe.webkitURL,n=document.createElement("a");e=e||t.name||"download",n.download=e,n.rel="noopener",typeof t=="string"?(n.href=t,n.origin!==location.origin?mp(n.href)?nd(t,e,a):So(n,n.target="_blank"):So(n)):(n.href=r.createObjectURL(t),setTimeout(function(){r.revokeObjectURL(n.href)},4e4),setTimeout(function(){So(n)},0))}:"msSaveOrOpenBlob"in navigator?function(t,e,a){if(e=e||t.name||"download",typeof t=="string")if(mp(t))nd(t,e,a);else{var r=document.createElement("a");r.href=t,r.target="_blank",setTimeout(function(){So(r)})}else navigator.msSaveOrOpenBlob(function(n,s){return s===void 0?s={autoBom:!1}:jt(s)!=="object"&&(It.warn("Deprecated: Expected third argument to be a object"),s={autoBom:!s}),s.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(n.type)?new Blob(["\uFEFF",n],{type:n.type}):n}(t,a),e)}:function(t,e,a,r){if((r=r||open("","_blank"))&&(r.document.title=r.document.body.innerText="downloading..."),typeof t=="string")return nd(t,e,a);var n=t.type==="application/octet-stream",s=/constructor/i.test(Qe.HTMLElement)||Qe.safari,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||n&&s)&&(typeof FileReader>"u"?"undefined":jt(FileReader))==="object"){var l=new FileReader;l.onloadend=function(){var f=l.result;f=o?f:f.replace(/^data:[^;]*;/,"data:attachment/file;"),r?r.location.href=f:location=f,r=null},l.readAsDataURL(t)}else{var d=Qe.URL||Qe.webkitURL,c=d.createObjectURL(t);r?r.location=c:location.href=c,r=null,setTimeout(function(){d.revokeObjectURL(c)},4e4)}});/**
 * A class to parse color values
 * @author Stoyan Stefanov <sstoo@gmail.com>
 * {@link   http://www.phpied.com/rgb-color-parser-in-javascript/}
 * @license Use it if you like it
 */function wm(t){var e;t=t||"",this.ok=!1,t.charAt(0)=="#"&&(t=t.substr(1,6)),t={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"00ffff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000000",blanchedalmond:"ffebcd",blue:"0000ff",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"00ffff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dodgerblue:"1e90ff",feldspar:"d19275",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"ff00ff",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgrey:"d3d3d3",lightgreen:"90ee90",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslateblue:"8470ff",lightslategray:"778899",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"00ff00",limegreen:"32cd32",linen:"faf0e6",magenta:"ff00ff",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370d8",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"d87093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",red:"ff0000",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",violetred:"d02090",wheat:"f5deb3",white:"ffffff",whitesmoke:"f5f5f5",yellow:"ffff00",yellowgreen:"9acd32"}[t=(t=t.replace(/ /g,"")).toLowerCase()]||t;for(var a=[{re:/^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/,example:["rgb(123, 234, 45)","rgb(255,234,245)"],process:function(l){return[parseInt(l[1]),parseInt(l[2]),parseInt(l[3])]}},{re:/^(\w{2})(\w{2})(\w{2})$/,example:["#00ff00","336699"],process:function(l){return[parseInt(l[1],16),parseInt(l[2],16),parseInt(l[3],16)]}},{re:/^(\w{1})(\w{1})(\w{1})$/,example:["#fb0","f0f"],process:function(l){return[parseInt(l[1]+l[1],16),parseInt(l[2]+l[2],16),parseInt(l[3]+l[3],16)]}}],r=0;r<a.length;r++){var n=a[r].re,s=a[r].process,o=n.exec(t);o&&(e=s(o),this.r=e[0],this.g=e[1],this.b=e[2],this.ok=!0)}this.r=this.r<0||isNaN(this.r)?0:this.r>255?255:this.r,this.g=this.g<0||isNaN(this.g)?0:this.g>255?255:this.g,this.b=this.b<0||isNaN(this.b)?0:this.b>255?255:this.b,this.toRGB=function(){return"rgb("+this.r+", "+this.g+", "+this.b+")"},this.toHex=function(){var l=this.r.toString(16),d=this.g.toString(16),c=this.b.toString(16);return l.length==1&&(l="0"+l),d.length==1&&(d="0"+d),c.length==1&&(c="0"+c),"#"+l+d+c}}var jo=Qe.atob.bind(Qe),hp=Qe.btoa.bind(Qe);/**
 * @license
 * Joseph Myers does not specify a particular license for his work.
 *
 * Author: Joseph Myers
 * Accessed from: http://www.myersdaily.org/joseph/javascript/md5.js
 *
 * Modified by: Owen Leong
 */function sd(t,e){var a=t[0],r=t[1],n=t[2],s=t[3];a=La(a,r,n,s,e[0],7,-680876936),s=La(s,a,r,n,e[1],12,-389564586),n=La(n,s,a,r,e[2],17,606105819),r=La(r,n,s,a,e[3],22,-1044525330),a=La(a,r,n,s,e[4],7,-176418897),s=La(s,a,r,n,e[5],12,1200080426),n=La(n,s,a,r,e[6],17,-1473231341),r=La(r,n,s,a,e[7],22,-45705983),a=La(a,r,n,s,e[8],7,1770035416),s=La(s,a,r,n,e[9],12,-1958414417),n=La(n,s,a,r,e[10],17,-42063),r=La(r,n,s,a,e[11],22,-1990404162),a=La(a,r,n,s,e[12],7,1804603682),s=La(s,a,r,n,e[13],12,-40341101),n=La(n,s,a,r,e[14],17,-1502002290),a=Aa(a,r=La(r,n,s,a,e[15],22,1236535329),n,s,e[1],5,-165796510),s=Aa(s,a,r,n,e[6],9,-1069501632),n=Aa(n,s,a,r,e[11],14,643717713),r=Aa(r,n,s,a,e[0],20,-373897302),a=Aa(a,r,n,s,e[5],5,-701558691),s=Aa(s,a,r,n,e[10],9,38016083),n=Aa(n,s,a,r,e[15],14,-660478335),r=Aa(r,n,s,a,e[4],20,-405537848),a=Aa(a,r,n,s,e[9],5,568446438),s=Aa(s,a,r,n,e[14],9,-1019803690),n=Aa(n,s,a,r,e[3],14,-187363961),r=Aa(r,n,s,a,e[8],20,1163531501),a=Aa(a,r,n,s,e[13],5,-1444681467),s=Aa(s,a,r,n,e[2],9,-51403784),n=Aa(n,s,a,r,e[7],14,1735328473),a=_a(a,r=Aa(r,n,s,a,e[12],20,-1926607734),n,s,e[5],4,-378558),s=_a(s,a,r,n,e[8],11,-2022574463),n=_a(n,s,a,r,e[11],16,1839030562),r=_a(r,n,s,a,e[14],23,-35309556),a=_a(a,r,n,s,e[1],4,-1530992060),s=_a(s,a,r,n,e[4],11,1272893353),n=_a(n,s,a,r,e[7],16,-155497632),r=_a(r,n,s,a,e[10],23,-1094730640),a=_a(a,r,n,s,e[13],4,681279174),s=_a(s,a,r,n,e[0],11,-358537222),n=_a(n,s,a,r,e[3],16,-722521979),r=_a(r,n,s,a,e[6],23,76029189),a=_a(a,r,n,s,e[9],4,-640364487),s=_a(s,a,r,n,e[12],11,-421815835),n=_a(n,s,a,r,e[15],16,530742520),a=Pa(a,r=_a(r,n,s,a,e[2],23,-995338651),n,s,e[0],6,-198630844),s=Pa(s,a,r,n,e[7],10,1126891415),n=Pa(n,s,a,r,e[14],15,-1416354905),r=Pa(r,n,s,a,e[5],21,-57434055),a=Pa(a,r,n,s,e[12],6,1700485571),s=Pa(s,a,r,n,e[3],10,-1894986606),n=Pa(n,s,a,r,e[10],15,-1051523),r=Pa(r,n,s,a,e[1],21,-2054922799),a=Pa(a,r,n,s,e[8],6,1873313359),s=Pa(s,a,r,n,e[15],10,-30611744),n=Pa(n,s,a,r,e[6],15,-1560198380),r=Pa(r,n,s,a,e[13],21,1309151649),a=Pa(a,r,n,s,e[4],6,-145523070),s=Pa(s,a,r,n,e[11],10,-1120210379),n=Pa(n,s,a,r,e[2],15,718787259),r=Pa(r,n,s,a,e[9],21,-343485551),t[0]=Cn(a,t[0]),t[1]=Cn(r,t[1]),t[2]=Cn(n,t[2]),t[3]=Cn(s,t[3])}function Zo(t,e,a,r,n,s){return e=Cn(Cn(e,t),Cn(r,s)),Cn(e<<n|e>>>32-n,a)}function La(t,e,a,r,n,s,o){return Zo(e&a|~e&r,t,e,n,s,o)}function Aa(t,e,a,r,n,s,o){return Zo(e&r|a&~r,t,e,n,s,o)}function _a(t,e,a,r,n,s,o){return Zo(e^a^r,t,e,n,s,o)}function Pa(t,e,a,r,n,s,o){return Zo(a^(e|~r),t,e,n,s,o)}function km(t){var e,a=t.length,r=[1732584193,-271733879,-1732584194,271733878];for(e=64;e<=t.length;e+=64)sd(r,$y(t.substring(e-64,e)));t=t.substring(e-64);var n=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];for(e=0;e<t.length;e++)n[e>>2]|=t.charCodeAt(e)<<(e%4<<3);if(n[e>>2]|=128<<(e%4<<3),e>55)for(sd(r,n),e=0;e<16;e++)n[e]=0;return n[14]=8*a,sd(r,n),r}function $y(t){var e,a=[];for(e=0;e<64;e+=4)a[e>>2]=t.charCodeAt(e)+(t.charCodeAt(e+1)<<8)+(t.charCodeAt(e+2)<<16)+(t.charCodeAt(e+3)<<24);return a}var gp="0123456789abcdef".split("");function Ty(t){for(var e="",a=0;a<4;a++)e+=gp[t>>8*a+4&15]+gp[t>>8*a&15];return e}function Ey(t){return String.fromCharCode(255&t,(65280&t)>>8,(16711680&t)>>16,(4278190080&t)>>24)}function Nd(t){return km(t).map(Ey).join("")}var jy=function(t){for(var e=0;e<t.length;e++)t[e]=Ty(t[e]);return t.join("")}(km("hello"))!="5d41402abc4b2a76b9719d911017c592";function Cn(t,e){if(jy){var a=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(a>>16)<<16|65535&a}return t+e&4294967295}/**
 * @license
 * FPDF is released under a permissive license: there is no usage restriction.
 * You may embed it freely in your application (commercial or not), with or
 * without modifications.
 *
 * Reference: http://www.fpdf.org/en/script/script37.php
 */function $d(t,e){var a,r,n,s;if(t!==a){for(var o=(n=t,s=1+(256/t.length|0),new Array(s+1).join(n)),l=[],d=0;d<256;d++)l[d]=d;var c=0;for(d=0;d<256;d++){var f=l[d];c=(c+f+o.charCodeAt(d))%256,l[d]=l[c],l[c]=f}a=t,r=l}else l=r;var g=e.length,w=0,p=0,v="";for(d=0;d<g;d++)p=(p+(f=l[w=(w+1)%256]))%256,l[w]=l[p],l[p]=f,o=l[(l[w]+l[p])%256],v+=String.fromCharCode(e.charCodeAt(d)^o);return v}/**
 * @license
 * Licensed under the MIT License.
 * http://opensource.org/licenses/mit-license
 * Author: Owen Leong (@owenl131)
 * Date: 15 Oct 2020
 * References:
 * https://www.cs.cmu.edu/~dst/Adobe/Gallery/anon21jul01-pdf-encryption.txt
 * https://github.com/foliojs/pdfkit/blob/master/lib/security.js
 * http://www.fpdf.org/en/script/script37.php
 */var bp={print:4,modify:8,copy:16,"annot-forms":32};function $s(t,e,a,r){this.v=1,this.r=2;var n=192;t.forEach(function(l){if(bp.perm!==void 0)throw new Error("Invalid permission: "+l);n+=bp[l]}),this.padding="(¿N^NuAd\0NVÿú\b..\0¶Ðh>/\f©þdSiz";var s=(e+this.padding).substr(0,32),o=(a+this.padding).substr(0,32);this.O=this.processOwnerPassword(s,o),this.P=-(1+(255^n)),this.encryptionKey=Nd(s+this.O+this.lsbFirstWord(this.P)+this.hexToBytes(r)).substr(0,5),this.U=$d(this.encryptionKey,this.padding)}function Ts(t){if(/[^\u0000-\u00ff]/.test(t))throw new Error("Invalid PDF Name Object: "+t+", Only accept ASCII characters.");for(var e="",a=t.length,r=0;r<a;r++){var n=t.charCodeAt(r);e+=n<33||n===35||n===37||n===40||n===41||n===47||n===60||n===62||n===91||n===93||n===123||n===125||n>126?"#"+("0"+n.toString(16)).slice(-2):t[r]}return e}function xp(t){if(jt(t)!=="object")throw new Error("Invalid Context passed to initialize PubSub (jsPDF-module)");var e={};this.subscribe=function(a,r,n){if(n=n||!1,typeof a!="string"||typeof r!="function"||typeof n!="boolean")throw new Error("Invalid arguments passed to PubSub.subscribe (jsPDF-module)");e.hasOwnProperty(a)||(e[a]={});var s=Math.random().toString(35);return e[a][s]=[r,!!n],s},this.unsubscribe=function(a){for(var r in e)if(e[r][a])return delete e[r][a],Object.keys(e[r]).length===0&&delete e[r],!0;return!1},this.publish=function(a){if(e.hasOwnProperty(a)){var r=Array.prototype.slice.call(arguments,1),n=[];for(var s in e[a]){var o=e[a][s];try{o[0].apply(t,r)}catch(l){Qe.console&&It.error("jsPDF PubSub Error",l.message,l)}o[1]&&n.push(s)}n.length&&n.forEach(this.unsubscribe)}},this.getTopics=function(){return e}}function Go(t){if(!(this instanceof Go))return new Go(t);var e="opacity,stroke-opacity".split(",");for(var a in t)t.hasOwnProperty(a)&&e.indexOf(a)>=0&&(this[a]=t[a]);this.id="",this.objectNumber=-1}function Sm(t,e){this.gState=t,this.matrix=e,this.id="",this.objectNumber=-1}function ts(t,e,a,r,n){if(!(this instanceof ts))return new ts(t,e,a,r,n);this.type=t==="axial"?2:3,this.coords=e,this.colors=a,Sm.call(this,r,n)}function Es(t,e,a,r,n){if(!(this instanceof Es))return new Es(t,e,a,r,n);this.boundingBox=t,this.xStep=e,this.yStep=a,this.stream="",this.cloneIndex=0,Sm.call(this,r,n)}function Be(t){var e,a=typeof arguments[0]=="string"?arguments[0]:"p",r=arguments[1],n=arguments[2],s=arguments[3],o=[],l=1,d=16,c="S",f=null;jt(t=t||{})==="object"&&(a=t.orientation,r=t.unit||r,n=t.format||n,s=t.compress||t.compressPdf||s,(f=t.encryption||null)!==null&&(f.userPassword=f.userPassword||"",f.ownerPassword=f.ownerPassword||"",f.userPermissions=f.userPermissions||[]),l=typeof t.userUnit=="number"?Math.abs(t.userUnit):1,t.precision!==void 0&&(e=t.precision),t.floatPrecision!==void 0&&(d=t.floatPrecision),c=t.defaultPathOperation||"S"),o=t.filters||(s===!0?["FlateEncode"]:o),r=r||"mm",a=(""+(a||"P")).toLowerCase();var g=t.putOnlyUsedFonts||!1,w={},p={internal:{},__private__:{}};p.__private__.PubSub=xp;var v="1.3",b=p.__private__.getPdfVersion=function(){return v};p.__private__.setPdfVersion=function(m){v=m};var A={a0:[2383.94,3370.39],a1:[1683.78,2383.94],a2:[1190.55,1683.78],a3:[841.89,1190.55],a4:[595.28,841.89],a5:[419.53,595.28],a6:[297.64,419.53],a7:[209.76,297.64],a8:[147.4,209.76],a9:[104.88,147.4],a10:[73.7,104.88],b0:[2834.65,4008.19],b1:[2004.09,2834.65],b2:[1417.32,2004.09],b3:[1000.63,1417.32],b4:[708.66,1000.63],b5:[498.9,708.66],b6:[354.33,498.9],b7:[249.45,354.33],b8:[175.75,249.45],b9:[124.72,175.75],b10:[87.87,124.72],c0:[2599.37,3676.54],c1:[1836.85,2599.37],c2:[1298.27,1836.85],c3:[918.43,1298.27],c4:[649.13,918.43],c5:[459.21,649.13],c6:[323.15,459.21],c7:[229.61,323.15],c8:[161.57,229.61],c9:[113.39,161.57],c10:[79.37,113.39],dl:[311.81,623.62],letter:[612,792],"government-letter":[576,756],legal:[612,1008],"junior-legal":[576,360],ledger:[1224,792],tabloid:[792,1224],"credit-card":[153,243]};p.__private__.getPageFormats=function(){return A};var L=p.__private__.getPageFormat=function(m){return A[m]};n=n||"a4";var _="compat",S="advanced",k=_;function $(){this.saveGraphicsState(),U(new Ye(it,0,0,-it,0,Hn()*it).toString()+" cm"),this.setFontSize(this.getFontSize()/it),c="n",k=S}function M(){this.restoreGraphicsState(),c="S",k=_}var H=p.__private__.combineFontStyleAndFontWeight=function(m,P){if(m=="bold"&&P=="normal"||m=="bold"&&P==400||m=="normal"&&P=="italic"||m=="bold"&&P=="italic")throw new Error("Invalid Combination of fontweight and fontstyle");return P&&(m=P==400||P==="normal"?m==="italic"?"italic":"normal":P!=700&&P!=="bold"||m!=="normal"?(P==700?"bold":P)+""+m:"bold"),m};p.advancedAPI=function(m){var P=k===_;return P&&$.call(this),typeof m!="function"||(m(this),P&&M.call(this)),this},p.compatAPI=function(m){var P=k===S;return P&&M.call(this),typeof m!="function"||(m(this),P&&$.call(this)),this},p.isAdvancedAPI=function(){return k===S};var D,R=function(m){if(k!==S)throw new Error(m+" is only available in 'advanced' API mode. You need to call advancedAPI() first.")},Y=p.roundToPrecision=p.__private__.roundToPrecision=function(m,P){var z=e||P;if(isNaN(m)||isNaN(z))throw new Error("Invalid argument passed to jsPDF.roundToPrecision");return m.toFixed(z).replace(/0+$/,"")};D=p.hpf=p.__private__.hpf=typeof d=="number"?function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.hpf");return Y(m,d)}:d==="smart"?function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.hpf");return Y(m,m>-1&&m<1?16:5)}:function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.hpf");return Y(m,16)};var T=p.f2=p.__private__.f2=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.f2");return Y(m,2)},j=p.__private__.f3=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.f3");return Y(m,3)},O=p.scale=p.__private__.scale=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.scale");return k===_?m*it:k===S?m:void 0},q=function(m){return O(function(P){return k===_?Hn()-P:k===S?P:void 0}(m))};p.__private__.setPrecision=p.setPrecision=function(m){typeof parseInt(m,10)=="number"&&(e=parseInt(m,10))};var Z,se="00000000000000000000000000000000",ce=p.__private__.getFileId=function(){return se},Q=p.__private__.setFileId=function(m){return se=m!==void 0&&/^[a-fA-F0-9]{32}$/.test(m)?m.toUpperCase():se.split("").map(function(){return"ABCDEF0123456789".charAt(Math.floor(16*Math.random()))}).join(""),f!==null&&(la=new $s(f.userPermissions,f.userPassword,f.ownerPassword,se)),se};p.setFileId=function(m){return Q(m),this},p.getFileId=function(){return ce()};var pe=p.__private__.convertDateToPDFDate=function(m){var P=m.getTimezoneOffset(),z=P<0?"+":"-",X=Math.floor(Math.abs(P/60)),ie=Math.abs(P%60),ye=[z,W(X),"'",W(ie),"'"].join("");return["D:",m.getFullYear(),W(m.getMonth()+1),W(m.getDate()),W(m.getHours()),W(m.getMinutes()),W(m.getSeconds()),ye].join("")},ae=p.__private__.convertPDFDateToDate=function(m){var P=parseInt(m.substr(2,4),10),z=parseInt(m.substr(6,2),10)-1,X=parseInt(m.substr(8,2),10),ie=parseInt(m.substr(10,2),10),ye=parseInt(m.substr(12,2),10),we=parseInt(m.substr(14,2),10);return new Date(P,z,X,ie,ye,we,0)},ne=p.__private__.setCreationDate=function(m){var P;if(m===void 0&&(m=new Date),m instanceof Date)P=pe(m);else{if(!/^D:(20[0-2][0-9]|203[0-7]|19[7-9][0-9])(0[0-9]|1[0-2])([0-2][0-9]|3[0-1])(0[0-9]|1[0-9]|2[0-3])(0[0-9]|[1-5][0-9])(0[0-9]|[1-5][0-9])(\+0[0-9]|\+1[0-4]|-0[0-9]|-1[0-1])'(0[0-9]|[1-5][0-9])'?$/.test(m))throw new Error("Invalid argument passed to jsPDF.setCreationDate");P=m}return Z=P},y=p.__private__.getCreationDate=function(m){var P=Z;return m==="jsDate"&&(P=ae(Z)),P};p.setCreationDate=function(m){return ne(m),this},p.getCreationDate=function(m){return y(m)};var B,W=p.__private__.padd2=function(m){return("0"+parseInt(m)).slice(-2)},J=p.__private__.padd2Hex=function(m){return("00"+(m=m.toString())).substr(m.length)},V=0,re=[],fe=[],me=0,be=[],Le=[],$e=!1,Ne=fe;p.__private__.setCustomOutputDestination=function(m){$e=!0,Ne=m};var He=function(m){$e||(Ne=m)};p.__private__.resetCustomOutputDestination=function(){$e=!1,Ne=fe};var U=p.__private__.out=function(m){return m=m.toString(),me+=m.length+1,Ne.push(m),Ne},Pe=p.__private__.write=function(m){return U(arguments.length===1?m.toString():Array.prototype.join.call(arguments," "))},ct=p.__private__.getArrayBuffer=function(m){for(var P=m.length,z=new ArrayBuffer(P),X=new Uint8Array(z);P--;)X[P]=m.charCodeAt(P);return z},We=[["Helvetica","helvetica","normal","WinAnsiEncoding"],["Helvetica-Bold","helvetica","bold","WinAnsiEncoding"],["Helvetica-Oblique","helvetica","italic","WinAnsiEncoding"],["Helvetica-BoldOblique","helvetica","bolditalic","WinAnsiEncoding"],["Courier","courier","normal","WinAnsiEncoding"],["Courier-Bold","courier","bold","WinAnsiEncoding"],["Courier-Oblique","courier","italic","WinAnsiEncoding"],["Courier-BoldOblique","courier","bolditalic","WinAnsiEncoding"],["Times-Roman","times","normal","WinAnsiEncoding"],["Times-Bold","times","bold","WinAnsiEncoding"],["Times-Italic","times","italic","WinAnsiEncoding"],["Times-BoldItalic","times","bolditalic","WinAnsiEncoding"],["ZapfDingbats","zapfdingbats","normal",null],["Symbol","symbol","normal",null]];p.__private__.getStandardFonts=function(){return We};var Se=t.fontSize||16;p.__private__.setFontSize=p.setFontSize=function(m){return Se=k===S?m/it:m,this};var Ve,je=p.__private__.getFontSize=p.getFontSize=function(){return k===_?Se:Se*it},ze=t.R2L||!1;p.__private__.setR2L=p.setR2L=function(m){return ze=m,this},p.__private__.getR2L=p.getR2L=function(){return ze};var Ke,At=p.__private__.setZoomMode=function(m){if(/^(?:\d+\.\d*|\d*\.\d+|\d+)%$/.test(m))Ve=m;else if(isNaN(m)){if([void 0,null,"fullwidth","fullheight","fullpage","original"].indexOf(m)===-1)throw new Error('zoom must be Integer (e.g. 2), a percentage Value (e.g. 300%) or fullwidth, fullheight, fullpage, original. "'+m+'" is not recognized.');Ve=m}else Ve=parseInt(m,10)};p.__private__.getZoomMode=function(){return Ve};var ht,rt=p.__private__.setPageMode=function(m){if([void 0,null,"UseNone","UseOutlines","UseThumbs","FullScreen"].indexOf(m)==-1)throw new Error('Page mode must be one of UseNone, UseOutlines, UseThumbs, or FullScreen. "'+m+'" is not recognized.');Ke=m};p.__private__.getPageMode=function(){return Ke};var bt=p.__private__.setLayoutMode=function(m){if([void 0,null,"continuous","single","twoleft","tworight","two"].indexOf(m)==-1)throw new Error('Layout mode must be one of continuous, single, twoleft, tworight. "'+m+'" is not recognized.');ht=m};p.__private__.getLayoutMode=function(){return ht},p.__private__.setDisplayMode=p.setDisplayMode=function(m,P,z){return At(m),bt(P),rt(z),this};var gt={title:"",subject:"",author:"",keywords:"",creator:""};p.__private__.getDocumentProperty=function(m){if(Object.keys(gt).indexOf(m)===-1)throw new Error("Invalid argument passed to jsPDF.getDocumentProperty");return gt[m]},p.__private__.getDocumentProperties=function(){return gt},p.__private__.setDocumentProperties=p.setProperties=p.setDocumentProperties=function(m){for(var P in gt)gt.hasOwnProperty(P)&&m[P]&&(gt[P]=m[P]);return this},p.__private__.setDocumentProperty=function(m,P){if(Object.keys(gt).indexOf(m)===-1)throw new Error("Invalid arguments passed to jsPDF.setDocumentProperty");return gt[m]=P};var De,it,Oe,Yt,vt,ut={},pt={},Ot=[],Ge={},Mt={},Ze={},nt={},Ut=null,ft=0,Je=[],_t=new xp(p),In=t.hotfixes||[],ka={},Or={},Lr=[],Ye=function m(P,z,X,ie,ye,we){if(!(this instanceof m))return new m(P,z,X,ie,ye,we);isNaN(P)&&(P=1),isNaN(z)&&(z=0),isNaN(X)&&(X=0),isNaN(ie)&&(ie=1),isNaN(ye)&&(ye=0),isNaN(we)&&(we=0),this._matrix=[P,z,X,ie,ye,we]};Object.defineProperty(Ye.prototype,"sx",{get:function(){return this._matrix[0]},set:function(m){this._matrix[0]=m}}),Object.defineProperty(Ye.prototype,"shy",{get:function(){return this._matrix[1]},set:function(m){this._matrix[1]=m}}),Object.defineProperty(Ye.prototype,"shx",{get:function(){return this._matrix[2]},set:function(m){this._matrix[2]=m}}),Object.defineProperty(Ye.prototype,"sy",{get:function(){return this._matrix[3]},set:function(m){this._matrix[3]=m}}),Object.defineProperty(Ye.prototype,"tx",{get:function(){return this._matrix[4]},set:function(m){this._matrix[4]=m}}),Object.defineProperty(Ye.prototype,"ty",{get:function(){return this._matrix[5]},set:function(m){this._matrix[5]=m}}),Object.defineProperty(Ye.prototype,"a",{get:function(){return this._matrix[0]},set:function(m){this._matrix[0]=m}}),Object.defineProperty(Ye.prototype,"b",{get:function(){return this._matrix[1]},set:function(m){this._matrix[1]=m}}),Object.defineProperty(Ye.prototype,"c",{get:function(){return this._matrix[2]},set:function(m){this._matrix[2]=m}}),Object.defineProperty(Ye.prototype,"d",{get:function(){return this._matrix[3]},set:function(m){this._matrix[3]=m}}),Object.defineProperty(Ye.prototype,"e",{get:function(){return this._matrix[4]},set:function(m){this._matrix[4]=m}}),Object.defineProperty(Ye.prototype,"f",{get:function(){return this._matrix[5]},set:function(m){this._matrix[5]=m}}),Object.defineProperty(Ye.prototype,"rotation",{get:function(){return Math.atan2(this.shx,this.sx)}}),Object.defineProperty(Ye.prototype,"scaleX",{get:function(){return this.decompose().scale.sx}}),Object.defineProperty(Ye.prototype,"scaleY",{get:function(){return this.decompose().scale.sy}}),Object.defineProperty(Ye.prototype,"isIdentity",{get:function(){return this.sx===1&&this.shy===0&&this.shx===0&&this.sy===1&&this.tx===0&&this.ty===0}}),Ye.prototype.join=function(m){return[this.sx,this.shy,this.shx,this.sy,this.tx,this.ty].map(D).join(m)},Ye.prototype.multiply=function(m){var P=m.sx*this.sx+m.shy*this.shx,z=m.sx*this.shy+m.shy*this.sy,X=m.shx*this.sx+m.sy*this.shx,ie=m.shx*this.shy+m.sy*this.sy,ye=m.tx*this.sx+m.ty*this.shx+this.tx,we=m.tx*this.shy+m.ty*this.sy+this.ty;return new Ye(P,z,X,ie,ye,we)},Ye.prototype.decompose=function(){var m=this.sx,P=this.shy,z=this.shx,X=this.sy,ie=this.tx,ye=this.ty,we=Math.sqrt(m*m+P*P),qe=(m/=we)*z+(P/=we)*X;z-=m*qe,X-=P*qe;var Fe=Math.sqrt(z*z+X*X);return qe/=Fe,m*(X/=Fe)<P*(z/=Fe)&&(m=-m,P=-P,qe=-qe,we=-we),{scale:new Ye(we,0,0,Fe,0,0),translate:new Ye(1,0,0,1,ie,ye),rotate:new Ye(m,P,-P,m,0,0),skew:new Ye(1,0,qe,1,0,0)}},Ye.prototype.toString=function(m){return this.join(" ")},Ye.prototype.inversed=function(){var m=this.sx,P=this.shy,z=this.shx,X=this.sy,ie=this.tx,ye=this.ty,we=1/(m*X-P*z),qe=X*we,Fe=-P*we,et=-z*we,ot=m*we;return new Ye(qe,Fe,et,ot,-qe*ie-et*ye,-Fe*ie-ot*ye)},Ye.prototype.applyToPoint=function(m){var P=m.x*this.sx+m.y*this.shx+this.tx,z=m.x*this.shy+m.y*this.sy+this.ty;return new Vr(P,z)},Ye.prototype.applyToRectangle=function(m){var P=this.applyToPoint(m),z=this.applyToPoint(new Vr(m.x+m.w,m.y+m.h));return new Ws(P.x,P.y,z.x-P.x,z.y-P.y)},Ye.prototype.clone=function(){var m=this.sx,P=this.shy,z=this.shx,X=this.sy,ie=this.tx,ye=this.ty;return new Ye(m,P,z,X,ie,ye)},p.Matrix=Ye;var Ur=p.matrixMult=function(m,P){return P.multiply(m)},Hr=new Ye(1,0,0,1,0,0);p.unitMatrix=p.identityMatrix=Hr;var Za=function(m,P){if(!Mt[m]){var z=(P instanceof ts?"Sh":"P")+(Object.keys(Ge).length+1).toString(10);P.id=z,Mt[m]=z,Ge[z]=P,_t.publish("addPattern",P)}};p.ShadingPattern=ts,p.TilingPattern=Es,p.addShadingPattern=function(m,P){return R("addShadingPattern()"),Za(m,P),this},p.beginTilingPattern=function(m){R("beginTilingPattern()"),Vs(m.boundingBox[0],m.boundingBox[1],m.boundingBox[2]-m.boundingBox[0],m.boundingBox[3]-m.boundingBox[1],m.matrix)},p.endTilingPattern=function(m,P){R("endTilingPattern()"),P.stream=Le[B].join(`
`),Za(m,P),_t.publish("endTilingPattern",P),Lr.pop().restore()};var Qa,Gt=p.__private__.newObject=function(){var m=ma();return ga(m,!0),m},ma=p.__private__.newObjectDeferred=function(){return V++,re[V]=function(){return me},V},ga=function(m,P){return P=typeof P=="boolean"&&P,re[m]=me,P&&U(m+" 0 obj"),m},Mn=p.__private__.newAdditionalObject=function(){var m={objId:ma(),content:""};return be.push(m),m},fn=ma(),ur=ma(),Ar=p.__private__.decodeColorString=function(m){var P=m.split(" ");if(P.length!==2||P[1]!=="g"&&P[1]!=="G")P.length!==5||P[4]!=="k"&&P[4]!=="K"||(P=[(1-P[0])*(1-P[3]),(1-P[1])*(1-P[3]),(1-P[2])*(1-P[3]),"r"]);else{var z=parseFloat(P[0]);P=[z,z,z,"r"]}for(var X="#",ie=0;ie<3;ie++)X+=("0"+Math.floor(255*parseFloat(P[ie])).toString(16)).slice(-2);return X},pr=p.__private__.encodeColorString=function(m){var P;typeof m=="string"&&(m={ch1:m});var z=m.ch1,X=m.ch2,ie=m.ch3,ye=m.ch4,we=m.pdfColorType==="draw"?["G","RG","K"]:["g","rg","k"];if(typeof z=="string"&&z.charAt(0)!=="#"){var qe=new wm(z);if(qe.ok)z=qe.toHex();else if(!/^\d*\.?\d*$/.test(z))throw new Error('Invalid color "'+z+'" passed to jsPDF.encodeColorString.')}if(typeof z=="string"&&/^#[0-9A-Fa-f]{3}$/.test(z)&&(z="#"+z[1]+z[1]+z[2]+z[2]+z[3]+z[3]),typeof z=="string"&&/^#[0-9A-Fa-f]{6}$/.test(z)){var Fe=parseInt(z.substr(1),16);z=Fe>>16&255,X=Fe>>8&255,ie=255&Fe}if(X===void 0||ye===void 0&&z===X&&X===ie)P=typeof z=="string"?z+" "+we[0]:m.precision===2?T(z/255)+" "+we[0]:j(z/255)+" "+we[0];else if(ye===void 0||jt(ye)==="object"){if(ye&&!isNaN(ye.a)&&ye.a===0)return["1.","1.","1.",we[1]].join(" ");P=typeof z=="string"?[z,X,ie,we[1]].join(" "):m.precision===2?[T(z/255),T(X/255),T(ie/255),we[1]].join(" "):[j(z/255),j(X/255),j(ie/255),we[1]].join(" ")}else P=typeof z=="string"?[z,X,ie,ye,we[2]].join(" "):m.precision===2?[T(z),T(X),T(ie),T(ye),we[2]].join(" "):[j(z),j(X),j(ie),j(ye),we[2]].join(" ");return P},fr=p.__private__.getFilters=function(){return o},er=p.__private__.putStream=function(m){var P=(m=m||{}).data||"",z=m.filters||fr(),X=m.alreadyAppliedFilters||[],ie=m.addLength1||!1,ye=P.length,we=m.objectId,qe=function(da){return da};if(f!==null&&we===void 0)throw new Error("ObjectId must be passed to putStream for file encryption");f!==null&&(qe=la.encryptor(we,0));var Fe={};z===!0&&(z=["FlateEncode"]);var et=m.additionalKeyValues||[],ot=(Fe=Be.API.processDataByFilters!==void 0?Be.API.processDataByFilters(P,z):{data:P,reverseChain:[]}).reverseChain+(Array.isArray(X)?X.join(" "):X.toString());if(Fe.data.length!==0&&(et.push({key:"Length",value:Fe.data.length}),ie===!0&&et.push({key:"Length1",value:ye})),ot.length!=0)if(ot.split("/").length-1==1)et.push({key:"Filter",value:ot});else{et.push({key:"Filter",value:"["+ot+"]"});for(var wt=0;wt<et.length;wt+=1)if(et[wt].key==="DecodeParms"){for(var Kt=[],ia=0;ia<Fe.reverseChain.split("/").length-1;ia+=1)Kt.push("null");Kt.push(et[wt].value),et[wt].value="["+Kt.join(" ")+"]"}}U("<<");for(var Dt=0;Dt<et.length;Dt++)U("/"+et[Dt].key+" "+et[Dt].value);U(">>"),Fe.data.length!==0&&(U("stream"),U(qe(Fe.data)),U("endstream"))},Dn=p.__private__.putPage=function(m){var P=m.number,z=m.data,X=m.objId,ie=m.contentsObjId;ga(X,!0),U("<</Type /Page"),U("/Parent "+m.rootDictionaryObjId+" 0 R"),U("/Resources "+m.resourceDictionaryObjId+" 0 R"),U("/MediaBox ["+parseFloat(D(m.mediaBox.bottomLeftX))+" "+parseFloat(D(m.mediaBox.bottomLeftY))+" "+D(m.mediaBox.topRightX)+" "+D(m.mediaBox.topRightY)+"]"),m.cropBox!==null&&U("/CropBox ["+D(m.cropBox.bottomLeftX)+" "+D(m.cropBox.bottomLeftY)+" "+D(m.cropBox.topRightX)+" "+D(m.cropBox.topRightY)+"]"),m.bleedBox!==null&&U("/BleedBox ["+D(m.bleedBox.bottomLeftX)+" "+D(m.bleedBox.bottomLeftY)+" "+D(m.bleedBox.topRightX)+" "+D(m.bleedBox.topRightY)+"]"),m.trimBox!==null&&U("/TrimBox ["+D(m.trimBox.bottomLeftX)+" "+D(m.trimBox.bottomLeftY)+" "+D(m.trimBox.topRightX)+" "+D(m.trimBox.topRightY)+"]"),m.artBox!==null&&U("/ArtBox ["+D(m.artBox.bottomLeftX)+" "+D(m.artBox.bottomLeftY)+" "+D(m.artBox.topRightX)+" "+D(m.artBox.topRightY)+"]"),typeof m.userUnit=="number"&&m.userUnit!==1&&U("/UserUnit "+m.userUnit),_t.publish("putPage",{objId:X,pageContext:Je[P],pageNumber:P,page:z}),U("/Contents "+ie+" 0 R"),U(">>"),U("endobj");var ye=z.join(`
`);return k===S&&(ye+=`
Q`),ga(ie,!0),er({data:ye,filters:fr(),objectId:ie}),U("endobj"),X},_r=p.__private__.putPages=function(){var m,P,z=[];for(m=1;m<=ft;m++)Je[m].objId=ma(),Je[m].contentsObjId=ma();for(m=1;m<=ft;m++)z.push(Dn({number:m,data:Le[m],objId:Je[m].objId,contentsObjId:Je[m].contentsObjId,mediaBox:Je[m].mediaBox,cropBox:Je[m].cropBox,bleedBox:Je[m].bleedBox,trimBox:Je[m].trimBox,artBox:Je[m].artBox,userUnit:Je[m].userUnit,rootDictionaryObjId:fn,resourceDictionaryObjId:ur}));ga(fn,!0),U("<</Type /Pages");var X="/Kids [";for(P=0;P<ft;P++)X+=z[P]+" 0 R ";U(X+"]"),U("/Count "+ft),U(">>"),U("endobj"),_t.publish("postPutPages")},Fn=function(m){_t.publish("putFont",{font:m,out:U,newObject:Gt,putStream:er}),m.isAlreadyPutted!==!0&&(m.objectNumber=Gt(),U("<<"),U("/Type /Font"),U("/BaseFont /"+Ts(m.postScriptName)),U("/Subtype /Type1"),typeof m.encoding=="string"&&U("/Encoding /"+m.encoding),U("/FirstChar 32"),U("/LastChar 255"),U(">>"),U("endobj"))},ps=function(m){m.objectNumber=Gt();var P=[];P.push({key:"Type",value:"/XObject"}),P.push({key:"Subtype",value:"/Form"}),P.push({key:"BBox",value:"["+[D(m.x),D(m.y),D(m.x+m.width),D(m.y+m.height)].join(" ")+"]"}),P.push({key:"Matrix",value:"["+m.matrix.toString()+"]"});var z=m.pages[1].join(`
`);er({data:z,additionalKeyValues:P,objectId:m.objectNumber}),U("endobj")},fs=function(m,P){P||(P=21);var z=Gt(),X=function(we,qe){var Fe,et=[],ot=1/(qe-1);for(Fe=0;Fe<1;Fe+=ot)et.push(Fe);if(et.push(1),we[0].offset!=0){var wt={offset:0,color:we[0].color};we.unshift(wt)}if(we[we.length-1].offset!=1){var Kt={offset:1,color:we[we.length-1].color};we.push(Kt)}for(var ia="",Dt=0,da=0;da<et.length;da++){for(Fe=et[da];Fe>we[Dt+1].offset;)Dt++;var oa=we[Dt].offset,ba=(Fe-oa)/(we[Dt+1].offset-oa),Xr=we[Dt].color,hr=we[Dt+1].color;ia+=J(Math.round((1-ba)*Xr[0]+ba*hr[0]).toString(16))+J(Math.round((1-ba)*Xr[1]+ba*hr[1]).toString(16))+J(Math.round((1-ba)*Xr[2]+ba*hr[2]).toString(16))}return ia.trim()}(m.colors,P),ie=[];ie.push({key:"FunctionType",value:"0"}),ie.push({key:"Domain",value:"[0.0 1.0]"}),ie.push({key:"Size",value:"["+P+"]"}),ie.push({key:"BitsPerSample",value:"8"}),ie.push({key:"Range",value:"[0.0 1.0 0.0 1.0 0.0 1.0]"}),ie.push({key:"Decode",value:"[0.0 1.0 0.0 1.0 0.0 1.0]"}),er({data:X,additionalKeyValues:ie,alreadyAppliedFilters:["/ASCIIHexDecode"],objectId:z}),U("endobj"),m.objectNumber=Gt(),U("<< /ShadingType "+m.type),U("/ColorSpace /DeviceRGB");var ye="/Coords ["+D(parseFloat(m.coords[0]))+" "+D(parseFloat(m.coords[1]))+" ";m.type===2?ye+=D(parseFloat(m.coords[2]))+" "+D(parseFloat(m.coords[3])):ye+=D(parseFloat(m.coords[2]))+" "+D(parseFloat(m.coords[3]))+" "+D(parseFloat(m.coords[4]))+" "+D(parseFloat(m.coords[5])),U(ye+="]"),m.matrix&&U("/Matrix ["+m.matrix.toString()+"]"),U("/Function "+z+" 0 R"),U("/Extend [true true]"),U(">>"),U("endobj")},ms=function(m,P){var z=ma(),X=Gt();P.push({resourcesOid:z,objectOid:X}),m.objectNumber=X;var ie=[];ie.push({key:"Type",value:"/Pattern"}),ie.push({key:"PatternType",value:"1"}),ie.push({key:"PaintType",value:"1"}),ie.push({key:"TilingType",value:"1"}),ie.push({key:"BBox",value:"["+m.boundingBox.map(D).join(" ")+"]"}),ie.push({key:"XStep",value:D(m.xStep)}),ie.push({key:"YStep",value:D(m.yStep)}),ie.push({key:"Resources",value:z+" 0 R"}),m.matrix&&ie.push({key:"Matrix",value:"["+m.matrix.toString()+"]"}),er({data:m.stream,additionalKeyValues:ie,objectId:m.objectNumber}),U("endobj")},Qo=function(m){for(var P in m.objectNumber=Gt(),U("<<"),m)switch(P){case"opacity":U("/ca "+T(m[P]));break;case"stroke-opacity":U("/CA "+T(m[P]))}U(">>"),U("endobj")},Rs=function(m){ga(m.resourcesOid,!0),U("<<"),U("/ProcSet [/PDF /Text /ImageB /ImageC /ImageI]"),function(){for(var P in U("/Font <<"),ut)ut.hasOwnProperty(P)&&(g===!1||g===!0&&w.hasOwnProperty(P))&&U("/"+P+" "+ut[P].objectNumber+" 0 R");U(">>")}(),function(){if(Object.keys(Ge).length>0){for(var P in U("/Shading <<"),Ge)Ge.hasOwnProperty(P)&&Ge[P]instanceof ts&&Ge[P].objectNumber>=0&&U("/"+P+" "+Ge[P].objectNumber+" 0 R");_t.publish("putShadingPatternDict"),U(">>")}}(),function(P){if(Object.keys(Ge).length>0){for(var z in U("/Pattern <<"),Ge)Ge.hasOwnProperty(z)&&Ge[z]instanceof p.TilingPattern&&Ge[z].objectNumber>=0&&Ge[z].objectNumber<P&&U("/"+z+" "+Ge[z].objectNumber+" 0 R");_t.publish("putTilingPatternDict"),U(">>")}}(m.objectOid),function(){if(Object.keys(Ze).length>0){var P;for(P in U("/ExtGState <<"),Ze)Ze.hasOwnProperty(P)&&Ze[P].objectNumber>=0&&U("/"+P+" "+Ze[P].objectNumber+" 0 R");_t.publish("putGStateDict"),U(">>")}}(),function(){for(var P in U("/XObject <<"),ka)ka.hasOwnProperty(P)&&ka[P].objectNumber>=0&&U("/"+P+" "+ka[P].objectNumber+" 0 R");_t.publish("putXobjectDict"),U(">>")}(),U(">>"),U("endobj")},Ti=function(m){pt[m.fontName]=pt[m.fontName]||{},pt[m.fontName][m.fontStyle]=m.id},Ei=function(m,P,z,X,ie){var ye={id:"F"+(Object.keys(ut).length+1).toString(10),postScriptName:m,fontName:P,fontStyle:z,encoding:X,isStandardFont:ie||!1,metadata:{}};return _t.publish("addFont",{font:ye,instance:this}),ut[ye.id]=ye,Ti(ye),ye.id},tr=p.__private__.pdfEscape=p.pdfEscape=function(m,P){return function(z,X){var ie,ye,we,qe,Fe,et,ot,wt,Kt;if(we=(X=X||{}).sourceEncoding||"Unicode",Fe=X.outputEncoding,(X.autoencode||Fe)&&ut[De].metadata&&ut[De].metadata[we]&&ut[De].metadata[we].encoding&&(qe=ut[De].metadata[we].encoding,!Fe&&ut[De].encoding&&(Fe=ut[De].encoding),!Fe&&qe.codePages&&(Fe=qe.codePages[0]),typeof Fe=="string"&&(Fe=qe[Fe]),Fe)){for(ot=!1,et=[],ie=0,ye=z.length;ie<ye;ie++)(wt=Fe[z.charCodeAt(ie)])?et.push(String.fromCharCode(wt)):et.push(z[ie]),et[ie].charCodeAt(0)>>8&&(ot=!0);z=et.join("")}for(ie=z.length;ot===void 0&&ie!==0;)z.charCodeAt(ie-1)>>8&&(ot=!0),ie--;if(!ot)return z;for(et=X.noBOM?[]:[254,255],ie=0,ye=z.length;ie<ye;ie++){if((Kt=(wt=z.charCodeAt(ie))>>8)>>8)throw new Error("Character at position "+ie+" of string '"+z+"' exceeds 16bits. Cannot be encoded into UCS-2 BE");et.push(Kt),et.push(wt-(Kt<<8))}return String.fromCharCode.apply(void 0,et)}(m,P).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")},Bs=p.__private__.beginPage=function(m){Le[++ft]=[],Je[ft]={objId:0,contentsObjId:0,userUnit:Number(l),artBox:null,bleedBox:null,cropBox:null,trimBox:null,mediaBox:{bottomLeftX:0,bottomLeftY:0,topRightX:Number(m[0]),topRightY:Number(m[1])}},Ci(ft),He(Le[B])},ji=function(m,P){var z,X,ie;switch(a=P||a,typeof m=="string"&&(z=L(m.toLowerCase()),Array.isArray(z)&&(X=z[0],ie=z[1])),Array.isArray(m)&&(X=m[0]*it,ie=m[1]*it),isNaN(X)&&(X=n[0],ie=n[1]),(X>14400||ie>14400)&&(It.warn("A page in a PDF can not be wider or taller than 14400 userUnit. jsPDF limits the width/height to 14400"),X=Math.min(14400,X),ie=Math.min(14400,ie)),n=[X,ie],a.substr(0,1)){case"l":ie>X&&(n=[ie,X]);break;case"p":X>ie&&(n=[ie,X])}Bs(n),tt(Hs),U(xs),Gs!==0&&U(Gs+" J"),zs!==0&&U(zs+" j"),_t.publish("addPage",{pageNumber:ft})},Os=function(m){m>0&&m<=ft&&(Le.splice(m,1),Je.splice(m,1),ft--,B>ft&&(B=ft),this.setPage(B))},Ci=function(m){m>0&&m<=ft&&(B=m)},qi=p.__private__.getNumberOfPages=p.getNumberOfPages=function(){return Le.length-1},Ii=function(m,P,z){var X,ie=void 0;return z=z||{},m=m!==void 0?m:ut[De].fontName,P=P!==void 0?P:ut[De].fontStyle,X=m.toLowerCase(),pt[X]!==void 0&&pt[X][P]!==void 0?ie=pt[X][P]:pt[m]!==void 0&&pt[m][P]!==void 0?ie=pt[m][P]:z.disableWarning===!1&&It.warn("Unable to look up font label for font '"+m+"', '"+P+"'. Refer to getFontList() for available fonts."),ie||z.noFallback||(ie=pt.times[P])==null&&(ie=pt.times.normal),ie},Pr=p.__private__.putInfo=function(){var m=Gt(),P=function(X){return X};for(var z in f!==null&&(P=la.encryptor(m,0)),U("<<"),U("/Producer ("+tr(P("jsPDF "+Be.version))+")"),gt)gt.hasOwnProperty(z)&&gt[z]&&U("/"+z.substr(0,1).toUpperCase()+z.substr(1)+" ("+tr(P(gt[z]))+")");U("/CreationDate ("+tr(P(Z))+")"),U(">>"),U("endobj")},hs=p.__private__.putCatalog=function(m){var P=(m=m||{}).rootDictionaryObjId||fn;switch(Gt(),U("<<"),U("/Type /Catalog"),U("/Pages "+P+" 0 R"),Ve||(Ve="fullwidth"),Ve){case"fullwidth":U("/OpenAction [3 0 R /FitH null]");break;case"fullheight":U("/OpenAction [3 0 R /FitV null]");break;case"fullpage":U("/OpenAction [3 0 R /Fit]");break;case"original":U("/OpenAction [3 0 R /XYZ null null 1]");break;default:var z=""+Ve;z.substr(z.length-1)==="%"&&(Ve=parseInt(Ve)/100),typeof Ve=="number"&&U("/OpenAction [3 0 R /XYZ null null "+T(Ve)+"]")}switch(ht||(ht="continuous"),ht){case"continuous":U("/PageLayout /OneColumn");break;case"single":U("/PageLayout /SinglePage");break;case"two":case"twoleft":U("/PageLayout /TwoColumnLeft");break;case"tworight":U("/PageLayout /TwoColumnRight")}Ke&&U("/PageMode /"+Ke),_t.publish("putCatalog"),U(">>"),U("endobj")},el=p.__private__.putTrailer=function(){U("trailer"),U("<<"),U("/Size "+(V+1)),U("/Root "+V+" 0 R"),U("/Info "+(V-1)+" 0 R"),f!==null&&U("/Encrypt "+la.oid+" 0 R"),U("/ID [ <"+se+"> <"+se+"> ]"),U(">>")},sa=p.__private__.putHeader=function(){U("%PDF-"+v),U("%ºß¬à")},Mi=p.__private__.putXRef=function(){var m="0000000000";U("xref"),U("0 "+(V+1)),U("0000000000 65535 f ");for(var P=1;P<=V;P++)typeof re[P]=="function"?U((m+re[P]()).slice(-10)+" 00000 n "):re[P]!==void 0?U((m+re[P]).slice(-10)+" 00000 n "):U("0000000000 00000 n ")},Nr=p.__private__.buildDocument=function(){var m;V=0,me=0,fe=[],re=[],be=[],fn=ma(),ur=ma(),He(fe),_t.publish("buildDocument"),sa(),_r(),function(){_t.publish("putAdditionalObjects");for(var z=0;z<be.length;z++){var X=be[z];ga(X.objId,!0),U(X.content),U("endobj")}_t.publish("postPutAdditionalObjects")}(),m=[],function(){for(var z in ut)ut.hasOwnProperty(z)&&(g===!1||g===!0&&w.hasOwnProperty(z))&&Fn(ut[z])}(),function(){var z;for(z in Ze)Ze.hasOwnProperty(z)&&Qo(Ze[z])}(),function(){for(var z in ka)ka.hasOwnProperty(z)&&ps(ka[z])}(),function(z){var X;for(X in Ge)Ge.hasOwnProperty(X)&&(Ge[X]instanceof ts?fs(Ge[X]):Ge[X]instanceof Es&&ms(Ge[X],z))}(m),_t.publish("putResources"),m.forEach(Rs),Rs({resourcesOid:ur,objectOid:Number.MAX_SAFE_INTEGER}),_t.publish("postPutResources"),f!==null&&(la.oid=Gt(),U("<<"),U("/Filter /Standard"),U("/V "+la.v),U("/R "+la.r),U("/U <"+la.toHexString(la.U)+">"),U("/O <"+la.toHexString(la.O)+">"),U("/P "+la.P),U(">>"),U("endobj")),Pr(),hs();var P=me;return Mi(),el(),U("startxref"),U(""+P),U("%%EOF"),He(Le[B]),fe.join(`
`)},gs=p.__private__.getBlob=function(m){return new Blob([ct(m)],{type:"application/pdf"})},Di=p.output=p.__private__.output=(Qa=function(m,P){switch(typeof(P=P||{})=="string"?P={filename:P}:P.filename=P.filename||"generated.pdf",m){case void 0:return Nr();case"save":p.save(P.filename);break;case"arraybuffer":return ct(Nr());case"blob":return gs(Nr());case"bloburi":case"bloburl":if(Qe.URL!==void 0&&typeof Qe.URL.createObjectURL=="function")return Qe.URL&&Qe.URL.createObjectURL(gs(Nr()))||void 0;It.warn("bloburl is not supported by your system, because URL.createObjectURL is not supported by your browser.");break;case"datauristring":case"dataurlstring":var z="",X=Nr();try{z=hp(X)}catch{z=hp(unescape(encodeURIComponent(X)))}return"data:application/pdf;filename="+P.filename+";base64,"+z;case"pdfobjectnewwindow":if(Object.prototype.toString.call(Qe)==="[object Window]"){var ie="https://cdnjs.cloudflare.com/ajax/libs/pdfobject/2.1.1/pdfobject.min.js",ye=' integrity="sha512-4ze/a9/4jqu+tX9dfOqJYSvyYd5M6qum/3HpCLr+/Jqf0whc37VUbkpNGHR7/8pSnCFw47T1fmIpwBV7UySh3g==" crossorigin="anonymous"';P.pdfObjectUrl&&(ie=P.pdfObjectUrl,ye="");var we='<html><style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style><body><script src="'+ie+'"'+ye+'><\/script><script >PDFObject.embed("'+this.output("dataurlstring")+'", '+JSON.stringify(P)+");<\/script></body></html>",qe=Qe.open();return qe!==null&&qe.document.write(we),qe}throw new Error("The option pdfobjectnewwindow just works in a browser-environment.");case"pdfjsnewwindow":if(Object.prototype.toString.call(Qe)==="[object Window]"){var Fe='<html><style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style><body><iframe id="pdfViewer" src="'+(P.pdfJsUrl||"examples/PDF.js/web/viewer.html")+"?file=&downloadName="+P.filename+'" width="500px" height="400px" /></body></html>',et=Qe.open();if(et!==null){et.document.write(Fe);var ot=this;et.document.documentElement.querySelector("#pdfViewer").onload=function(){et.document.title=P.filename,et.document.documentElement.querySelector("#pdfViewer").contentWindow.PDFViewerApplication.open(ot.output("bloburl"))}}return et}throw new Error("The option pdfjsnewwindow just works in a browser-environment.");case"dataurlnewwindow":if(Object.prototype.toString.call(Qe)!=="[object Window]")throw new Error("The option dataurlnewwindow just works in a browser-environment.");var wt='<html><style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style><body><iframe src="'+this.output("datauristring",P)+'"></iframe></body></html>',Kt=Qe.open();if(Kt!==null&&(Kt.document.write(wt),Kt.document.title=P.filename),Kt||typeof safari>"u")return Kt;break;case"datauri":case"dataurl":return Qe.document.location.href=this.output("datauristring",P);default:return null}},Qa.foo=function(){try{return Qa.apply(this,arguments)}catch(z){var m=z.stack||"";~m.indexOf(" at ")&&(m=m.split(" at ")[1]);var P="Error in function "+m.split(`
`)[0].split("<")[0]+": "+z.message;if(!Qe.console)throw new Error(P);Qe.console.error(P,z),Qe.alert&&alert(P)}},Qa.foo.bar=Qa,Qa.foo),ar=function(m){return Array.isArray(In)===!0&&In.indexOf(m)>-1};switch(r){case"pt":it=1;break;case"mm":it=72/25.4;break;case"cm":it=72/2.54;break;case"in":it=72;break;case"px":it=ar("px_scaling")==1?.75:96/72;break;case"pc":case"em":it=12;break;case"ex":it=6;break;default:if(typeof r!="number")throw new Error("Invalid unit: "+r);it=r}var la=null;ne(),Q();var Kr=p.__private__.getPageInfo=p.getPageInfo=function(m){if(isNaN(m)||m%1!=0)throw new Error("Invalid argument passed to jsPDF.getPageInfo");return{objId:Je[m].objId,pageNumber:m,pageContext:Je[m]}},Fi=p.__private__.getPageInfoByObjId=function(m){if(isNaN(m)||m%1!=0)throw new Error("Invalid argument passed to jsPDF.getPageInfoByObjId");for(var P in Je)if(Je[P].objId===m)break;return Kr(P)},tl=p.__private__.getCurrentPageInfo=p.getCurrentPageInfo=function(){return{objId:Je[B].objId,pageNumber:B,pageContext:Je[B]}};p.addPage=function(){return ji.apply(this,arguments),this},p.setPage=function(){return Ci.apply(this,arguments),He.call(this,Le[B]),this},p.insertPage=function(m){return this.addPage(),this.movePage(B,m),this},p.movePage=function(m,P){var z,X;if(m>P){z=Le[m],X=Je[m];for(var ie=m;ie>P;ie--)Le[ie]=Le[ie-1],Je[ie]=Je[ie-1];Le[P]=z,Je[P]=X,this.setPage(P)}else if(m<P){z=Le[m],X=Je[m];for(var ye=m;ye<P;ye++)Le[ye]=Le[ye+1],Je[ye]=Je[ye+1];Le[P]=z,Je[P]=X,this.setPage(P)}return this},p.deletePage=function(){return Os.apply(this,arguments),this},p.__private__.text=p.text=function(m,P,z,X,ie){var ye,we,qe,Fe,et,ot,wt,Kt,ia,Dt=(X=X||{}).scope||this;if(typeof m=="number"&&typeof P=="number"&&(typeof z=="string"||Array.isArray(z))){var da=z;z=P,P=m,m=da}if(arguments[3]instanceof Ye==0?(qe=arguments[4],Fe=arguments[5],jt(wt=arguments[3])==="object"&&wt!==null||(typeof qe=="string"&&(Fe=qe,qe=null),typeof wt=="string"&&(Fe=wt,wt=null),typeof wt=="number"&&(qe=wt,wt=null),X={flags:wt,angle:qe,align:Fe})):(R("The transform parameter of text() with a Matrix value"),ia=ie),isNaN(P)||isNaN(z)||m==null)throw new Error("Invalid arguments passed to jsPDF.text");if(m.length===0)return Dt;var oa,ba="",Xr=typeof X.lineHeightFactor=="number"?X.lineHeightFactor:Bn,hr=Dt.internal.scaleFactor;function Zr(Pt){return Pt=Pt.split("	").join(Array(X.TabLen||9).join(" ")),tr(Pt,wt)}function Ys(Pt){for(var Ct,Zt=Pt.concat(),ca=[],tn=Zt.length;tn--;)typeof(Ct=Zt.shift())=="string"?ca.push(Ct):Array.isArray(Pt)&&(Ct.length===1||Ct[1]===void 0&&Ct[2]===void 0)?ca.push(Ct[0]):ca.push([Ct[0],Ct[1],Ct[2]]);return ca}function vs(Pt,Ct){var Zt;if(typeof Pt=="string")Zt=Ct(Pt)[0];else if(Array.isArray(Pt)){for(var ca,tn,ii=Pt.concat(),Ss=[],Ji=ii.length;Ji--;)typeof(ca=ii.shift())=="string"?Ss.push(Ct(ca)[0]):Array.isArray(ca)&&typeof ca[0]=="string"&&(tn=Ct(ca[0],ca[1],ca[2]),Ss.push([tn[0],tn[1],tn[2]]));Zt=Ss}return Zt}var mn=!1,Kn=!0;if(typeof m=="string")mn=!0;else if(Array.isArray(m)){var Gn=m.concat();we=[];for(var hn,xa=Gn.length;xa--;)(typeof(hn=Gn.shift())!="string"||Array.isArray(hn)&&typeof hn[0]!="string")&&(Kn=!1);mn=Kn}if(mn===!1)throw new Error('Type of text must be string or Array. "'+m+'" is not recognized.');typeof m=="string"&&(m=m.match(/[\r?\n]/)?m.split(/\r\n|\r|\n/g):[m]);var zn=Se/Dt.internal.scaleFactor,Wn=zn*(Xr-1);switch(X.baseline){case"bottom":z-=Wn;break;case"top":z+=zn-Wn;break;case"hanging":z+=zn-2*Wn;break;case"middle":z+=zn/2-Wn}if((ot=X.maxWidth||0)>0&&(typeof m=="string"?m=Dt.splitTextToSize(m,ot):Object.prototype.toString.call(m)==="[object Array]"&&(m=m.reduce(function(Pt,Ct){return Pt.concat(Dt.splitTextToSize(Ct,ot))},[]))),ye={text:m,x:P,y:z,options:X,mutex:{pdfEscape:tr,activeFontKey:De,fonts:ut,activeFontSize:Se}},_t.publish("preProcessText",ye),m=ye.text,qe=(X=ye.options).angle,ia instanceof Ye==0&&qe&&typeof qe=="number"){qe*=Math.PI/180,X.rotationDirection===0&&(qe=-qe),k===S&&(qe=-qe);var Xs=Math.cos(qe),Zs=Math.sin(qe);ia=new Ye(Xs,Zs,-Zs,Xs,0,0)}else qe&&qe instanceof Ye&&(ia=qe);k!==S||ia||(ia=Hr),(et=X.charSpace||Wr)!==void 0&&(ba+=D(O(et))+` Tc
`,this.setCharSpace(this.getCharSpace()||0)),(Kt=X.horizontalScale)!==void 0&&(ba+=D(100*Kt)+` Tz
`),X.lang;var Na=-1,Qr=X.renderingMode!==void 0?X.renderingMode:X.stroke,ws=Dt.internal.getCurrentPageInfo().pageContext;switch(Qr){case 0:case!1:case"fill":Na=0;break;case 1:case!0:case"stroke":Na=1;break;case 2:case"fillThenStroke":Na=2;break;case 3:case"invisible":Na=3;break;case 4:case"fillAndAddForClipping":Na=4;break;case 5:case"strokeAndAddPathForClipping":Na=5;break;case 6:case"fillThenStrokeAndAddToPathForClipping":Na=6;break;case 7:case"addToPathForClipping":Na=7}var Wi=ws.usedRenderingMode!==void 0?ws.usedRenderingMode:-1;Na!==-1?ba+=Na+` Tr
`:Wi!==-1&&(ba+=`0 Tr
`),Na!==-1&&(ws.usedRenderingMode=Na),Fe=X.align||"left";var rr,Vn=Se*Xr,Qs=Dt.internal.pageSize.getWidth(),ei=ut[De];et=X.charSpace||Wr,ot=X.maxWidth||0,wt=Object.assign({autoencode:!0,noBOM:!0},X.flags);var gn=[],Jn=function(Pt){return Dt.getStringUnitWidth(Pt,{font:ei,charSpace:et,fontSize:Se,doKerning:!1})*Se/hr};if(Object.prototype.toString.call(m)==="[object Array]"){var Ra;we=Ys(m),Fe!=="left"&&(rr=we.map(Jn));var Ba,bn=0;if(Fe==="right"){P-=rr[0],m=[],xa=we.length;for(var en=0;en<xa;en++)en===0?(Ba=Gr(P),Ra=zr(z)):(Ba=O(bn-rr[en]),Ra=-Vn),m.push([we[en],Ba,Ra]),bn=rr[en]}else if(Fe==="center"){P-=rr[0]/2,m=[],xa=we.length;for(var xn=0;xn<xa;xn++)xn===0?(Ba=Gr(P),Ra=zr(z)):(Ba=O((bn-rr[xn])/2),Ra=-Vn),m.push([we[xn],Ba,Ra]),bn=rr[xn]}else if(Fe==="left"){m=[],xa=we.length;for(var ti=0;ti<xa;ti++)m.push(we[ti])}else if(Fe==="justify"&&ei.encoding==="Identity-H"){m=[],xa=we.length,ot=ot!==0?ot:Qs;for(var ks=0,Xt=0;Xt<xa;Xt++)if(Ra=Xt===0?zr(z):-Vn,Ba=Xt===0?Gr(P):ks,Xt<xa-1){var Vi=O((ot-rr[Xt])/(we[Xt].split(" ").length-1)),Tr=we[Xt].split(" ");m.push([Tr[0]+" ",Ba,Ra]),ks=0;for(var Er=1;Er<Tr.length;Er++){var ai=(Jn(Tr[Er-1]+" "+Tr[Er])-Jn(Tr[Er]))*hr+Vi;Er==Tr.length-1?m.push([Tr[Er],ai,0]):m.push([Tr[Er]+" ",ai,0]),ks-=ai}}else m.push([we[Xt],Ba,Ra]);m.push(["",ks,0])}else{if(Fe!=="justify")throw new Error('Unrecognized alignment option, use "left", "center", "right" or "justify".');for(m=[],xa=we.length,ot=ot!==0?ot:Qs,Xt=0;Xt<xa;Xt++){Ra=Xt===0?zr(z):-Vn,Ba=Xt===0?Gr(P):0;var ri=we[Xt].split(" ").length-1,ni=ri>0?(ot-rr[Xt])/ri:0;Xt<xa-1?gn.push(D(O(ni))):gn.push(0),m.push([we[Xt],Ba,Ra])}}}(typeof X.R2L=="boolean"?X.R2L:ze)===!0&&(m=vs(m,function(Pt,Ct,Zt){return[Pt.split("").reverse().join(""),Ct,Zt]})),ye={text:m,x:P,y:z,options:X,mutex:{pdfEscape:tr,activeFontKey:De,fonts:ut,activeFontSize:Se}},_t.publish("postProcessText",ye),m=ye.text,oa=ye.mutex.isHex||!1;var si=ut[De].encoding;si!=="WinAnsiEncoding"&&si!=="StandardEncoding"||(m=vs(m,function(Pt,Ct,Zt){return[Zr(Pt),Ct,Zt]})),we=Ys(m),m=[];for(var yn,vn,wn,Yn=Array.isArray(we[0])?1:0,kn="",Xn=function(Pt,Ct,Zt){var ca="";return Zt instanceof Ye?(Zt=typeof X.angle=="number"?Ur(Zt,new Ye(1,0,0,1,Pt,Ct)):Ur(new Ye(1,0,0,1,Pt,Ct),Zt),k===S&&(Zt=Ur(new Ye(1,0,0,-1,0,0),Zt)),ca=Zt.join(" ")+` Tm
`):ca=D(Pt)+" "+D(Ct)+` Td
`,ca},nr=0;nr<we.length;nr++){switch(kn="",Yn){case 1:wn=(oa?"<":"(")+we[nr][0]+(oa?">":")"),yn=parseFloat(we[nr][1]),vn=parseFloat(we[nr][2]);break;case 0:wn=(oa?"<":"(")+we[nr]+(oa?">":")"),yn=Gr(P),vn=zr(z)}gn!==void 0&&gn[nr]!==void 0&&(kn=gn[nr]+` Tw
`),nr===0?m.push(kn+Xn(yn,vn,ia)+wn):Yn===0?m.push(kn+wn):Yn===1&&m.push(kn+Xn(yn,vn,ia)+wn)}m=Yn===0?m.join(` Tj
T* `):m.join(` Tj
`),m+=` Tj
`;var jr=`BT
/`;return jr+=De+" "+Se+` Tf
`,jr+=D(Se*Xr)+` TL
`,jr+=On+`
`,jr+=ba,jr+=m,U(jr+="ET"),w[De]=!0,Dt};var al=p.__private__.clip=p.clip=function(m){return U(m==="evenodd"?"W*":"W"),this};p.clipEvenOdd=function(){return al("evenodd")},p.__private__.discardPath=p.discardPath=function(){return U("n"),this};var $r=p.__private__.isValidStyle=function(m){var P=!1;return[void 0,null,"S","D","F","DF","FD","f","f*","B","B*","n"].indexOf(m)!==-1&&(P=!0),P};p.__private__.setDefaultPathOperation=p.setDefaultPathOperation=function(m){return $r(m)&&(c=m),this};var Ri=p.__private__.getStyle=p.getStyle=function(m){var P=c;switch(m){case"D":case"S":P="S";break;case"F":P="f";break;case"FD":case"DF":P="B";break;case"f":case"f*":case"B":case"B*":P=m}return P},Bi=p.close=function(){return U("h"),this};p.stroke=function(){return U("S"),this},p.fill=function(m){return bs("f",m),this},p.fillEvenOdd=function(m){return bs("f*",m),this},p.fillStroke=function(m){return bs("B",m),this},p.fillStrokeEvenOdd=function(m){return bs("B*",m),this};var bs=function(m,P){jt(P)==="object"?nl(P,m):U(m)},Rn=function(m){m===null||k===S&&m===void 0||(m=Ri(m),U(m))};function rl(m,P,z,X,ie){var ye=new Es(P||this.boundingBox,z||this.xStep,X||this.yStep,this.gState,ie||this.matrix);ye.stream=this.stream;var we=m+"$$"+this.cloneIndex+++"$$";return Za(we,ye),ye}var nl=function(m,P){var z=Mt[m.key],X=Ge[z];if(X instanceof ts)U("q"),U(sl(P)),X.gState&&p.setGState(X.gState),U(m.matrix.toString()+" cm"),U("/"+z+" sh"),U("Q");else if(X instanceof Es){var ie=new Ye(1,0,0,-1,0,Hn());m.matrix&&(ie=ie.multiply(m.matrix||Hr),z=rl.call(X,m.key,m.boundingBox,m.xStep,m.yStep,ie).id),U("q"),U("/Pattern cs"),U("/"+z+" scn"),X.gState&&p.setGState(X.gState),U(P),U("Q")}},sl=function(m){switch(m){case"f":case"F":case"n":return"W n";case"f*":return"W* n";case"B":case"S":return"W S";case"B*":return"W* S"}},Us=p.moveTo=function(m,P){return U(D(O(m))+" "+D(q(P))+" m"),this},Oi=p.lineTo=function(m,P){return U(D(O(m))+" "+D(q(P))+" l"),this},mr=p.curveTo=function(m,P,z,X,ie,ye){return U([D(O(m)),D(q(P)),D(O(z)),D(q(X)),D(O(ie)),D(q(ye)),"c"].join(" ")),this};p.__private__.line=p.line=function(m,P,z,X,ie){if(isNaN(m)||isNaN(P)||isNaN(z)||isNaN(X)||!$r(ie))throw new Error("Invalid arguments passed to jsPDF.line");return k===_?this.lines([[z-m,X-P]],m,P,[1,1],ie||"S"):this.lines([[z-m,X-P]],m,P,[1,1]).stroke()},p.__private__.lines=p.lines=function(m,P,z,X,ie,ye){var we,qe,Fe,et,ot,wt,Kt,ia,Dt,da,oa,ba;if(typeof m=="number"&&(ba=z,z=P,P=m,m=ba),X=X||[1,1],ye=ye||!1,isNaN(P)||isNaN(z)||!Array.isArray(m)||!Array.isArray(X)||!$r(ie)||typeof ye!="boolean")throw new Error("Invalid arguments passed to jsPDF.lines");for(Us(P,z),we=X[0],qe=X[1],et=m.length,da=P,oa=z,Fe=0;Fe<et;Fe++)(ot=m[Fe]).length===2?(da=ot[0]*we+da,oa=ot[1]*qe+oa,Oi(da,oa)):(wt=ot[0]*we+da,Kt=ot[1]*qe+oa,ia=ot[2]*we+da,Dt=ot[3]*qe+oa,da=ot[4]*we+da,oa=ot[5]*qe+oa,mr(wt,Kt,ia,Dt,da,oa));return ye&&Bi(),Rn(ie),this},p.path=function(m){for(var P=0;P<m.length;P++){var z=m[P],X=z.c;switch(z.op){case"m":Us(X[0],X[1]);break;case"l":Oi(X[0],X[1]);break;case"c":mr.apply(this,X);break;case"h":Bi()}}return this},p.__private__.rect=p.rect=function(m,P,z,X,ie){if(isNaN(m)||isNaN(P)||isNaN(z)||isNaN(X)||!$r(ie))throw new Error("Invalid arguments passed to jsPDF.rect");return k===_&&(X=-X),U([D(O(m)),D(q(P)),D(O(z)),D(O(X)),"re"].join(" ")),Rn(ie),this},p.__private__.triangle=p.triangle=function(m,P,z,X,ie,ye,we){if(isNaN(m)||isNaN(P)||isNaN(z)||isNaN(X)||isNaN(ie)||isNaN(ye)||!$r(we))throw new Error("Invalid arguments passed to jsPDF.triangle");return this.lines([[z-m,X-P],[ie-z,ye-X],[m-ie,P-ye]],m,P,[1,1],we,!0),this},p.__private__.roundedRect=p.roundedRect=function(m,P,z,X,ie,ye,we){if(isNaN(m)||isNaN(P)||isNaN(z)||isNaN(X)||isNaN(ie)||isNaN(ye)||!$r(we))throw new Error("Invalid arguments passed to jsPDF.roundedRect");var qe=4/3*(Math.SQRT2-1);return ie=Math.min(ie,.5*z),ye=Math.min(ye,.5*X),this.lines([[z-2*ie,0],[ie*qe,0,ie,ye-ye*qe,ie,ye],[0,X-2*ye],[0,ye*qe,-ie*qe,ye,-ie,ye],[2*ie-z,0],[-ie*qe,0,-ie,-ye*qe,-ie,-ye],[0,2*ye-X],[0,-ye*qe,ie*qe,-ye,ie,-ye]],m+ie,P,[1,1],we,!0),this},p.__private__.ellipse=p.ellipse=function(m,P,z,X,ie){if(isNaN(m)||isNaN(P)||isNaN(z)||isNaN(X)||!$r(ie))throw new Error("Invalid arguments passed to jsPDF.ellipse");var ye=4/3*(Math.SQRT2-1)*z,we=4/3*(Math.SQRT2-1)*X;return Us(m+z,P),mr(m+z,P-we,m+ye,P-X,m,P-X),mr(m-ye,P-X,m-z,P-we,m-z,P),mr(m-z,P+we,m-ye,P+X,m,P+X),mr(m+ye,P+X,m+z,P+we,m+z,P),Rn(ie),this},p.__private__.circle=p.circle=function(m,P,z,X){if(isNaN(m)||isNaN(P)||isNaN(z)||!$r(X))throw new Error("Invalid arguments passed to jsPDF.circle");return this.ellipse(m,P,z,z,X)},p.setFont=function(m,P,z){return z&&(P=H(P,z)),De=Ii(m,P,{disableWarning:!1}),this};var il=p.__private__.getFont=p.getFont=function(){return ut[Ii.apply(p,arguments)]};p.__private__.getFontList=p.getFontList=function(){var m,P,z={};for(m in pt)if(pt.hasOwnProperty(m))for(P in z[m]=[],pt[m])pt[m].hasOwnProperty(P)&&z[m].push(P);return z},p.addFont=function(m,P,z,X,ie){var ye=["StandardEncoding","MacRomanEncoding","Identity-H","WinAnsiEncoding"];return arguments[3]&&ye.indexOf(arguments[3])!==-1?ie=arguments[3]:arguments[3]&&ye.indexOf(arguments[3])==-1&&(z=H(z,X)),Ei.call(this,m,P,z,ie=ie||"Identity-H")};var Bn,Hs=t.lineWidth||.200025,ol=p.__private__.getLineWidth=p.getLineWidth=function(){return Hs},tt=p.__private__.setLineWidth=p.setLineWidth=function(m){return Hs=m,U(D(O(m))+" w"),this};p.__private__.setLineDash=Be.API.setLineDash=Be.API.setLineDashPattern=function(m,P){if(m=m||[],P=P||0,isNaN(P)||!Array.isArray(m))throw new Error("Invalid arguments passed to jsPDF.setLineDash");return m=m.map(function(z){return D(O(z))}).join(" "),P=D(O(P)),U("["+m+"] "+P+" d"),this};var ll=p.__private__.getLineHeight=p.getLineHeight=function(){return Se*Bn};p.__private__.getLineHeight=p.getLineHeight=function(){return Se*Bn};var dl=p.__private__.setLineHeightFactor=p.setLineHeightFactor=function(m){return typeof(m=m||1.15)=="number"&&(Bn=m),this},cl=p.__private__.getLineHeightFactor=p.getLineHeightFactor=function(){return Bn};dl(t.lineHeight);var Gr=p.__private__.getHorizontalCoordinate=function(m){return O(m)},zr=p.__private__.getVerticalCoordinate=function(m){return k===S?m:Je[B].mediaBox.topRightY-Je[B].mediaBox.bottomLeftY-O(m)},ul=p.__private__.getHorizontalCoordinateString=p.getHorizontalCoordinateString=function(m){return D(Gr(m))},pl=p.__private__.getVerticalCoordinateString=p.getVerticalCoordinateString=function(m){return D(zr(m))},xs=t.strokeColor||"0 G";p.__private__.getStrokeColor=p.getDrawColor=function(){return Ar(xs)},p.__private__.setStrokeColor=p.setDrawColor=function(m,P,z,X){return xs=pr({ch1:m,ch2:P,ch3:z,ch4:X,pdfColorType:"draw",precision:2}),U(xs),this};var Ks=t.fillColor||"0 g";p.__private__.getFillColor=p.getFillColor=function(){return Ar(Ks)},p.__private__.setFillColor=p.setFillColor=function(m,P,z,X){return Ks=pr({ch1:m,ch2:P,ch3:z,ch4:X,pdfColorType:"fill",precision:2}),U(Ks),this};var On=t.textColor||"0 g",fl=p.__private__.getTextColor=p.getTextColor=function(){return Ar(On)};p.__private__.setTextColor=p.setTextColor=function(m,P,z,X){return On=pr({ch1:m,ch2:P,ch3:z,ch4:X,pdfColorType:"text",precision:3}),this};var Wr=t.charSpace,ml=p.__private__.getCharSpace=p.getCharSpace=function(){return parseFloat(Wr||0)};p.__private__.setCharSpace=p.setCharSpace=function(m){if(isNaN(m))throw new Error("Invalid argument passed to jsPDF.setCharSpace");return Wr=m,this};var Gs=0;p.CapJoinStyles={0:0,butt:0,but:0,miter:0,1:1,round:1,rounded:1,circle:1,2:2,projecting:2,project:2,square:2,bevel:2},p.__private__.setLineCap=p.setLineCap=function(m){var P=p.CapJoinStyles[m];if(P===void 0)throw new Error("Line cap style of '"+m+"' is not recognized. See or extend .CapJoinStyles property for valid styles");return Gs=P,U(P+" J"),this};var zs=0;p.__private__.setLineJoin=p.setLineJoin=function(m){var P=p.CapJoinStyles[m];if(P===void 0)throw new Error("Line join style of '"+m+"' is not recognized. See or extend .CapJoinStyles property for valid styles");return zs=P,U(P+" j"),this},p.__private__.setLineMiterLimit=p.__private__.setMiterLimit=p.setLineMiterLimit=p.setMiterLimit=function(m){if(m=m||0,isNaN(m))throw new Error("Invalid argument passed to jsPDF.setLineMiterLimit");return U(D(O(m))+" M"),this},p.GState=Go,p.setGState=function(m){(m=typeof m=="string"?Ze[nt[m]]:Ui(null,m)).equals(Ut)||(U("/"+m.id+" gs"),Ut=m)};var Ui=function(m,P){if(!m||!nt[m]){var z=!1;for(var X in Ze)if(Ze.hasOwnProperty(X)&&Ze[X].equals(P)){z=!0;break}if(z)P=Ze[X];else{var ie="GS"+(Object.keys(Ze).length+1).toString(10);Ze[ie]=P,P.id=ie}return m&&(nt[m]=P.id),_t.publish("addGState",P),P}};p.addGState=function(m,P){return Ui(m,P),this},p.saveGraphicsState=function(){return U("q"),Ot.push({key:De,size:Se,color:On}),this},p.restoreGraphicsState=function(){U("Q");var m=Ot.pop();return De=m.key,Se=m.size,On=m.color,Ut=null,this},p.setCurrentTransformationMatrix=function(m){return U(m.toString()+" cm"),this},p.comment=function(m){return U("#"+m),this};var Vr=function(m,P){var z=m||0;Object.defineProperty(this,"x",{enumerable:!0,get:function(){return z},set:function(ye){isNaN(ye)||(z=parseFloat(ye))}});var X=P||0;Object.defineProperty(this,"y",{enumerable:!0,get:function(){return X},set:function(ye){isNaN(ye)||(X=parseFloat(ye))}});var ie="pt";return Object.defineProperty(this,"type",{enumerable:!0,get:function(){return ie},set:function(ye){ie=ye.toString()}}),this},Ws=function(m,P,z,X){Vr.call(this,m,P),this.type="rect";var ie=z||0;Object.defineProperty(this,"w",{enumerable:!0,get:function(){return ie},set:function(we){isNaN(we)||(ie=parseFloat(we))}});var ye=X||0;return Object.defineProperty(this,"h",{enumerable:!0,get:function(){return ye},set:function(we){isNaN(we)||(ye=parseFloat(we))}}),this},ys=function(){this.page=ft,this.currentPage=B,this.pages=Le.slice(0),this.pagesContext=Je.slice(0),this.x=Oe,this.y=Yt,this.matrix=vt,this.width=Js(B),this.height=Ki(B),this.outputDestination=Ne,this.id="",this.objectNumber=-1};ys.prototype.restore=function(){ft=this.page,B=this.currentPage,Je=this.pagesContext,Le=this.pages,Oe=this.x,Yt=this.y,vt=this.matrix,Hi(B,this.width),Jr(B,this.height),Ne=this.outputDestination};var Vs=function(m,P,z,X,ie){Lr.push(new ys),ft=B=0,Le=[],Oe=m,Yt=P,vt=ie,Bs([z,X])};for(var Un in p.beginFormObject=function(m,P,z,X,ie){return Vs(m,P,z,X,ie),this},p.endFormObject=function(m){return function(P){if(Or[P])Lr.pop().restore();else{var z=new ys,X="Xo"+(Object.keys(ka).length+1).toString(10);z.id=X,Or[P]=X,ka[X]=z,_t.publish("addFormObject",z),Lr.pop().restore()}}(m),this},p.doFormObject=function(m,P){var z=ka[Or[m]];return U("q"),U(P.toString()+" cm"),U("/"+z.id+" Do"),U("Q"),this},p.getFormObject=function(m){var P=ka[Or[m]];return{x:P.x,y:P.y,width:P.width,height:P.height,matrix:P.matrix}},p.save=function(m,P){return m=m||"generated.pdf",(P=P||{}).returnPromise=P.returnPromise||!1,P.returnPromise===!1?(es(gs(Nr()),m),typeof es.unload=="function"&&Qe.setTimeout&&setTimeout(es.unload,911),this):new Promise(function(z,X){try{var ie=es(gs(Nr()),m);typeof es.unload=="function"&&Qe.setTimeout&&setTimeout(es.unload,911),z(ie)}catch(ye){X(ye.message)}})},Be.API)Be.API.hasOwnProperty(Un)&&(Un==="events"&&Be.API.events.length?function(m,P){var z,X,ie;for(ie=P.length-1;ie!==-1;ie--)z=P[ie][0],X=P[ie][1],m.subscribe.apply(m,[z].concat(typeof X=="function"?[X]:X))}(_t,Be.API.events):p[Un]=Be.API[Un]);function Js(m){return Je[m].mediaBox.topRightX-Je[m].mediaBox.bottomLeftX}function Hi(m,P){Je[m].mediaBox.topRightX=P+Je[m].mediaBox.bottomLeftX}function Ki(m){return Je[m].mediaBox.topRightY-Je[m].mediaBox.bottomLeftY}function Jr(m,P){Je[m].mediaBox.topRightY=P+Je[m].mediaBox.bottomLeftY}var Yr=p.getPageWidth=function(m){return Js(m=m||B)/it},Gi=p.setPageWidth=function(m,P){Hi(m,P*it)},Hn=p.getPageHeight=function(m){return Ki(m=m||B)/it},zi=p.setPageHeight=function(m,P){Jr(m,P*it)};return p.internal={pdfEscape:tr,getStyle:Ri,getFont:il,getFontSize:je,getCharSpace:ml,getTextColor:fl,getLineHeight:ll,getLineHeightFactor:cl,getLineWidth:ol,write:Pe,getHorizontalCoordinate:Gr,getVerticalCoordinate:zr,getCoordinateString:ul,getVerticalCoordinateString:pl,collections:{},newObject:Gt,newAdditionalObject:Mn,newObjectDeferred:ma,newObjectDeferredBegin:ga,getFilters:fr,putStream:er,events:_t,scaleFactor:it,pageSize:{getWidth:function(){return Yr(B)},setWidth:function(m){Gi(B,m)},getHeight:function(){return Hn(B)},setHeight:function(m){zi(B,m)}},encryptionOptions:f,encryption:la,getEncryptor:function(m){return f!==null?la.encryptor(m,0):function(P){return P}},output:Di,getNumberOfPages:qi,get pages(){return Le},out:U,f2:T,f3:j,getPageInfo:Kr,getPageInfoByObjId:Fi,getCurrentPageInfo:tl,getPDFVersion:b,Point:Vr,Rectangle:Ws,Matrix:Ye,hasHotfix:ar},Object.defineProperty(p.internal.pageSize,"width",{get:function(){return Yr(B)},set:function(m){Gi(B,m)},enumerable:!0,configurable:!0}),Object.defineProperty(p.internal.pageSize,"height",{get:function(){return Hn(B)},set:function(m){zi(B,m)},enumerable:!0,configurable:!0}),(function(m){for(var P=0,z=We.length;P<z;P++){var X=Ei.call(this,m[P][0],m[P][1],m[P][2],We[P][3],!0);g===!1&&(w[X]=!0);var ie=m[P][0].split("-");Ti({id:X,fontName:ie[0],fontStyle:ie[1]||""})}_t.publish("addFonts",{fonts:ut,dictionary:pt})}).call(p,We),De="F1",ji(n,a),_t.publish("initialized"),p}$s.prototype.lsbFirstWord=function(t){return String.fromCharCode(255&t,t>>8&255,t>>16&255,t>>24&255)},$s.prototype.toHexString=function(t){return t.split("").map(function(e){return("0"+(255&e.charCodeAt(0)).toString(16)).slice(-2)}).join("")},$s.prototype.hexToBytes=function(t){for(var e=[],a=0;a<t.length;a+=2)e.push(String.fromCharCode(parseInt(t.substr(a,2),16)));return e.join("")},$s.prototype.processOwnerPassword=function(t,e){return $d(Nd(e).substr(0,5),t)},$s.prototype.encryptor=function(t,e){var a=Nd(this.encryptionKey+String.fromCharCode(255&t,t>>8&255,t>>16&255,255&e,e>>8&255)).substr(0,10);return function(r){return $d(a,r)}},Go.prototype.equals=function(t){var e,a="id,objectNumber,equals";if(!t||jt(t)!==jt(this))return!1;var r=0;for(e in this)if(!(a.indexOf(e)>=0)){if(this.hasOwnProperty(e)&&!t.hasOwnProperty(e)||this[e]!==t[e])return!1;r++}for(e in t)t.hasOwnProperty(e)&&a.indexOf(e)<0&&r--;return r===0},Be.API={events:[]},Be.version="3.0.4";var Jt=Be.API,tc=1,us=function(t){return t.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")},Ps=function(t){return t.replace(/\\\\/g,"\\").replace(/\\\(/g,"(").replace(/\\\)/g,")")},at=function(t){return t.toFixed(2)},jn=function(t){return t.toFixed(5)};Jt.__acroform__={};var Fa=function(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t},yp=function(t){return t*tc},qr=function(t){var e=new Am,a=Ce.internal.getHeight(t)||0,r=Ce.internal.getWidth(t)||0;return e.BBox=[0,0,Number(at(r)),Number(at(a))],e},Cy=Jt.__acroform__.setBit=function(t,e){if(t=t||0,e=e||0,isNaN(t)||isNaN(e))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.setBit");return t|1<<e},qy=Jt.__acroform__.clearBit=function(t,e){if(t=t||0,e=e||0,isNaN(t)||isNaN(e))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.clearBit");return t&~(1<<e)},Iy=Jt.__acroform__.getBit=function(t,e){if(isNaN(t)||isNaN(e))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.getBit");return t&1<<e?1:0},aa=Jt.__acroform__.getBitForPdf=function(t,e){if(isNaN(t)||isNaN(e))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.getBitForPdf");return Iy(t,e-1)},ra=Jt.__acroform__.setBitForPdf=function(t,e){if(isNaN(t)||isNaN(e))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.setBitForPdf");return Cy(t,e-1)},na=Jt.__acroform__.clearBitForPdf=function(t,e){if(isNaN(t)||isNaN(e))throw new Error("Invalid arguments passed to jsPDF.API.__acroform__.clearBitForPdf");return qy(t,e-1)},My=Jt.__acroform__.calculateCoordinates=function(t,e){var a=e.internal.getHorizontalCoordinate,r=e.internal.getVerticalCoordinate,n=t[0],s=t[1],o=t[2],l=t[3],d={};return d.lowerLeft_X=a(n)||0,d.lowerLeft_Y=r(s+l)||0,d.upperRight_X=a(n+o)||0,d.upperRight_Y=r(s)||0,[Number(at(d.lowerLeft_X)),Number(at(d.lowerLeft_Y)),Number(at(d.upperRight_X)),Number(at(d.upperRight_Y))]},Dy=function(t){if(t.appearanceStreamContent)return t.appearanceStreamContent;if(t.V||t.DV){var e=[],a=t._V||t.DV,r=Td(t,a),n=t.scope.internal.getFont(t.fontName,t.fontStyle).id;e.push("/Tx BMC"),e.push("q"),e.push("BT"),e.push(t.scope.__private__.encodeColorString(t.color)),e.push("/"+n+" "+at(r.fontSize)+" Tf"),e.push("1 0 0 1 0 0 Tm"),e.push(r.text),e.push("ET"),e.push("Q"),e.push("EMC");var s=qr(t);return s.scope=t.scope,s.stream=e.join(`
`),s}},Td=function(t,e){var a=t.fontSize===0?t.maxFontSize:t.fontSize,r={text:"",fontSize:""},n=(e=(e=e.substr(0,1)=="("?e.substr(1):e).substr(e.length-1)==")"?e.substr(0,e.length-1):e).split(" ");n=t.multiline?n.map(function(T){return T.split(`
`)}):n.map(function(T){return[T]});var s=a,o=Ce.internal.getHeight(t)||0;o=o<0?-o:o;var l=Ce.internal.getWidth(t)||0;l=l<0?-l:l;var d=function(T,j,O){if(T+1<n.length){var q=j+" "+n[T+1][0];return Lo(q,t,O).width<=l-4}return!1};s++;e:for(;s>0;){e="",s--;var c,f,g=Lo("3",t,s).height,w=t.multiline?o-s:(o-g)/2,p=w+=2,v=0,b=0,A=0;if(s<=0){e=`(...) Tj
`,e+="% Width of Text: "+Lo(e,t,s=12).width+", FieldWidth:"+l+`
`;break}for(var L="",_=0,S=0;S<n.length;S++)if(n.hasOwnProperty(S)){var k=!1;if(n[S].length!==1&&A!==n[S].length-1){if((g+2)*(_+2)+2>o)continue e;L+=n[S][A],k=!0,b=S,S--}else{L=(L+=n[S][A]+" ").substr(L.length-1)==" "?L.substr(0,L.length-1):L;var $=parseInt(S),M=d($,L,s),H=S>=n.length-1;if(M&&!H){L+=" ",A=0;continue}if(M||H){if(H)b=$;else if(t.multiline&&(g+2)*(_+2)+2>o)continue e}else{if(!t.multiline||(g+2)*(_+2)+2>o)continue e;b=$}}for(var D="",R=v;R<=b;R++){var Y=n[R];if(t.multiline){if(R===b){D+=Y[A]+" ",A=(A+1)%Y.length;continue}if(R===v){D+=Y[Y.length-1]+" ";continue}}D+=Y[0]+" "}switch(D=D.substr(D.length-1)==" "?D.substr(0,D.length-1):D,f=Lo(D,t,s).width,t.textAlign){case"right":c=l-f-2;break;case"center":c=(l-f)/2;break;default:c=2}e+=at(c)+" "+at(p)+` Td
`,e+="("+us(D)+`) Tj
`,e+=-at(c)+` 0 Td
`,p=-(s+2),f=0,v=k?b:b+1,_++,L=""}break}return r.text=e,r.fontSize=s,r},Lo=function(t,e,a){var r=e.scope.internal.getFont(e.fontName,e.fontStyle),n=e.scope.getStringUnitWidth(t,{font:r,fontSize:parseFloat(a),charSpace:0})*parseFloat(a);return{height:e.scope.getStringUnitWidth("3",{font:r,fontSize:parseFloat(a),charSpace:0})*parseFloat(a)*1.5,width:n}},Fy={fields:[],xForms:[],acroFormDictionaryRoot:null,printedOut:!1,internal:null,isInitialized:!1},Ry=function(t,e){var a={type:"reference",object:t};e.internal.getPageInfo(t.page).pageContext.annotations.find(function(r){return r.type===a.type&&r.object===a.object})===void 0&&e.internal.getPageInfo(t.page).pageContext.annotations.push(a)},By=function(t,e){if(e.scope=t,t.internal!==void 0&&(t.internal.acroformPlugin===void 0||t.internal.acroformPlugin.isInitialized===!1)){if(kr.FieldNum=0,t.internal.acroformPlugin=JSON.parse(JSON.stringify(Fy)),t.internal.acroformPlugin.acroFormDictionaryRoot)throw new Error("Exception while creating AcroformDictionary");tc=t.internal.scaleFactor,t.internal.acroformPlugin.acroFormDictionaryRoot=new _m,t.internal.acroformPlugin.acroFormDictionaryRoot.scope=t,t.internal.acroformPlugin.acroFormDictionaryRoot._eventID=t.internal.events.subscribe("postPutResources",function(){(function(a){a.internal.events.unsubscribe(a.internal.acroformPlugin.acroFormDictionaryRoot._eventID),delete a.internal.acroformPlugin.acroFormDictionaryRoot._eventID,a.internal.acroformPlugin.printedOut=!0})(t)}),t.internal.events.subscribe("buildDocument",function(){(function(a){a.internal.acroformPlugin.acroFormDictionaryRoot.objId=void 0;var r=a.internal.acroformPlugin.acroFormDictionaryRoot.Fields;for(var n in r)if(r.hasOwnProperty(n)){var s=r[n];s.objId=void 0,s.hasAnnotation&&Ry(s,a)}})(t)}),t.internal.events.subscribe("putCatalog",function(){(function(a){if(a.internal.acroformPlugin.acroFormDictionaryRoot===void 0)throw new Error("putCatalogCallback: Root missing.");a.internal.write("/AcroForm "+a.internal.acroformPlugin.acroFormDictionaryRoot.objId+" 0 R")})(t)}),t.internal.events.subscribe("postPutPages",function(a){(function(r,n){var s=!r;for(var o in r||(n.internal.newObjectDeferredBegin(n.internal.acroformPlugin.acroFormDictionaryRoot.objId,!0),n.internal.acroformPlugin.acroFormDictionaryRoot.putStream()),r=r||n.internal.acroformPlugin.acroFormDictionaryRoot.Kids)if(r.hasOwnProperty(o)){var l=r[o],d=[],c=l.Rect;if(l.Rect&&(l.Rect=My(l.Rect,n)),n.internal.newObjectDeferredBegin(l.objId,!0),l.DA=Ce.createDefaultAppearanceStream(l),jt(l)==="object"&&typeof l.getKeyValueListForStream=="function"&&(d=l.getKeyValueListForStream()),l.Rect=c,l.hasAppearanceStream&&!l.appearanceStreamContent){var f=Dy(l);d.push({key:"AP",value:"<</N "+f+">>"}),n.internal.acroformPlugin.xForms.push(f)}if(l.appearanceStreamContent){var g="";for(var w in l.appearanceStreamContent)if(l.appearanceStreamContent.hasOwnProperty(w)){var p=l.appearanceStreamContent[w];if(g+="/"+w+" ",g+="<<",Object.keys(p).length>=1||Array.isArray(p)){for(var o in p)if(p.hasOwnProperty(o)){var v=p[o];typeof v=="function"&&(v=v.call(n,l)),g+="/"+o+" "+v+" ",n.internal.acroformPlugin.xForms.indexOf(v)>=0||n.internal.acroformPlugin.xForms.push(v)}}else typeof(v=p)=="function"&&(v=v.call(n,l)),g+="/"+o+" "+v,n.internal.acroformPlugin.xForms.indexOf(v)>=0||n.internal.acroformPlugin.xForms.push(v);g+=">>"}d.push({key:"AP",value:`<<
`+g+">>"})}n.internal.putStream({additionalKeyValues:d,objectId:l.objId}),n.internal.out("endobj")}s&&function(b,A){for(var L in b)if(b.hasOwnProperty(L)){var _=L,S=b[L];A.internal.newObjectDeferredBegin(S.objId,!0),jt(S)==="object"&&typeof S.putStream=="function"&&S.putStream(),delete b[_]}}(n.internal.acroformPlugin.xForms,n)})(a,t)}),t.internal.acroformPlugin.isInitialized=!0}},Lm=Jt.__acroform__.arrayToPdfArray=function(t,e,a){var r=function(o){return o};if(Array.isArray(t)){for(var n="[",s=0;s<t.length;s++)switch(s!==0&&(n+=" "),jt(t[s])){case"boolean":case"number":case"object":n+=t[s].toString();break;case"string":t[s].substr(0,1)!=="/"?(e!==void 0&&a&&(r=a.internal.getEncryptor(e)),n+="("+us(r(t[s].toString()))+")"):n+=t[s].toString()}return n+"]"}throw new Error("Invalid argument passed to jsPDF.__acroform__.arrayToPdfArray")},id=function(t,e,a){var r=function(n){return n};return e!==void 0&&a&&(r=a.internal.getEncryptor(e)),(t=t||"").toString(),"("+us(r(t))+")"},Mr=function(){this._objId=void 0,this._scope=void 0,Object.defineProperty(this,"objId",{get:function(){if(this._objId===void 0){if(this.scope===void 0)return;this._objId=this.scope.internal.newObjectDeferred()}return this._objId},set:function(t){this._objId=t}}),Object.defineProperty(this,"scope",{value:this._scope,writable:!0})};Mr.prototype.toString=function(){return this.objId+" 0 R"},Mr.prototype.putStream=function(){var t=this.getKeyValueListForStream();this.scope.internal.putStream({data:this.stream,additionalKeyValues:t,objectId:this.objId}),this.scope.internal.out("endobj")},Mr.prototype.getKeyValueListForStream=function(){var t=[],e=Object.getOwnPropertyNames(this).filter(function(s){return s!="content"&&s!="appearanceStreamContent"&&s!="scope"&&s!="objId"&&s.substring(0,1)!="_"});for(var a in e)if(Object.getOwnPropertyDescriptor(this,e[a]).configurable===!1){var r=e[a],n=this[r];n&&(Array.isArray(n)?t.push({key:r,value:Lm(n,this.objId,this.scope)}):n instanceof Mr?(n.scope=this.scope,t.push({key:r,value:n.objId+" 0 R"})):typeof n!="function"&&t.push({key:r,value:n}))}return t};var Am=function(){Mr.call(this),Object.defineProperty(this,"Type",{value:"/XObject",configurable:!1,writable:!0}),Object.defineProperty(this,"Subtype",{value:"/Form",configurable:!1,writable:!0}),Object.defineProperty(this,"FormType",{value:1,configurable:!1,writable:!0});var t,e=[];Object.defineProperty(this,"BBox",{configurable:!1,get:function(){return e},set:function(a){e=a}}),Object.defineProperty(this,"Resources",{value:"2 0 R",configurable:!1,writable:!0}),Object.defineProperty(this,"stream",{enumerable:!1,configurable:!0,set:function(a){t=a.trim()},get:function(){return t||null}})};Fa(Am,Mr);var _m=function(){Mr.call(this);var t,e=[];Object.defineProperty(this,"Kids",{enumerable:!1,configurable:!0,get:function(){return e.length>0?e:void 0}}),Object.defineProperty(this,"Fields",{enumerable:!1,configurable:!1,get:function(){return e}}),Object.defineProperty(this,"DA",{enumerable:!1,configurable:!1,get:function(){if(t){var a=function(r){return r};return this.scope&&(a=this.scope.internal.getEncryptor(this.objId)),"("+us(a(t))+")"}},set:function(a){t=a}})};Fa(_m,Mr);var kr=function t(){Mr.call(this);var e=4;Object.defineProperty(this,"F",{enumerable:!1,configurable:!1,get:function(){return e},set:function(L){if(isNaN(L))throw new Error('Invalid value "'+L+'" for attribute F supplied.');e=L}}),Object.defineProperty(this,"showWhenPrinted",{enumerable:!0,configurable:!0,get:function(){return!!aa(e,3)},set:function(L){L?this.F=ra(e,3):this.F=na(e,3)}});var a=0;Object.defineProperty(this,"Ff",{enumerable:!1,configurable:!1,get:function(){return a},set:function(L){if(isNaN(L))throw new Error('Invalid value "'+L+'" for attribute Ff supplied.');a=L}});var r=[];Object.defineProperty(this,"Rect",{enumerable:!1,configurable:!1,get:function(){if(r.length!==0)return r},set:function(L){r=L!==void 0?L:[]}}),Object.defineProperty(this,"x",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[0])?0:r[0]},set:function(L){r[0]=L}}),Object.defineProperty(this,"y",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[1])?0:r[1]},set:function(L){r[1]=L}}),Object.defineProperty(this,"width",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[2])?0:r[2]},set:function(L){r[2]=L}}),Object.defineProperty(this,"height",{enumerable:!0,configurable:!0,get:function(){return!r||isNaN(r[3])?0:r[3]},set:function(L){r[3]=L}});var n="";Object.defineProperty(this,"FT",{enumerable:!0,configurable:!1,get:function(){return n},set:function(L){switch(L){case"/Btn":case"/Tx":case"/Ch":case"/Sig":n=L;break;default:throw new Error('Invalid value "'+L+'" for attribute FT supplied.')}}});var s=null;Object.defineProperty(this,"T",{enumerable:!0,configurable:!1,get:function(){if(!s||s.length<1){if(this instanceof zo)return;s="FieldObject"+t.FieldNum++}var L=function(_){return _};return this.scope&&(L=this.scope.internal.getEncryptor(this.objId)),"("+us(L(s))+")"},set:function(L){s=L.toString()}}),Object.defineProperty(this,"fieldName",{configurable:!0,enumerable:!0,get:function(){return s},set:function(L){s=L}});var o="helvetica";Object.defineProperty(this,"fontName",{enumerable:!0,configurable:!0,get:function(){return o},set:function(L){o=L}});var l="normal";Object.defineProperty(this,"fontStyle",{enumerable:!0,configurable:!0,get:function(){return l},set:function(L){l=L}});var d=0;Object.defineProperty(this,"fontSize",{enumerable:!0,configurable:!0,get:function(){return d},set:function(L){d=L}});var c=void 0;Object.defineProperty(this,"maxFontSize",{enumerable:!0,configurable:!0,get:function(){return c===void 0?50/tc:c},set:function(L){c=L}});var f="black";Object.defineProperty(this,"color",{enumerable:!0,configurable:!0,get:function(){return f},set:function(L){f=L}});var g="/F1 0 Tf 0 g";Object.defineProperty(this,"DA",{enumerable:!0,configurable:!1,get:function(){if(!(!g||this instanceof zo||this instanceof rs))return id(g,this.objId,this.scope)},set:function(L){L=L.toString(),g=L}});var w=null;Object.defineProperty(this,"DV",{enumerable:!1,configurable:!1,get:function(){if(w)return this instanceof ha==0?id(w,this.objId,this.scope):w},set:function(L){L=L.toString(),w=this instanceof ha==0?L.substr(0,1)==="("?Ps(L.substr(1,L.length-2)):Ps(L):L}}),Object.defineProperty(this,"defaultValue",{enumerable:!0,configurable:!0,get:function(){return this instanceof ha==1?Ps(w.substr(1,w.length-1)):w},set:function(L){L=L.toString(),w=this instanceof ha==1?"/"+L:L}});var p=null;Object.defineProperty(this,"_V",{enumerable:!1,configurable:!1,get:function(){if(p)return p},set:function(L){this.V=L}}),Object.defineProperty(this,"V",{enumerable:!1,configurable:!1,get:function(){if(p)return this instanceof ha==0?id(p,this.objId,this.scope):p},set:function(L){L=L.toString(),p=this instanceof ha==0?L.substr(0,1)==="("?Ps(L.substr(1,L.length-2)):Ps(L):L}}),Object.defineProperty(this,"value",{enumerable:!0,configurable:!0,get:function(){return this instanceof ha==1?Ps(p.substr(1,p.length-1)):p},set:function(L){L=L.toString(),p=this instanceof ha==1?"/"+L:L}}),Object.defineProperty(this,"hasAnnotation",{enumerable:!0,configurable:!0,get:function(){return this.Rect}}),Object.defineProperty(this,"Type",{enumerable:!0,configurable:!1,get:function(){return this.hasAnnotation?"/Annot":null}}),Object.defineProperty(this,"Subtype",{enumerable:!0,configurable:!1,get:function(){return this.hasAnnotation?"/Widget":null}});var v,b=!1;Object.defineProperty(this,"hasAppearanceStream",{enumerable:!0,configurable:!0,get:function(){return b},set:function(L){L=!!L,b=L}}),Object.defineProperty(this,"page",{enumerable:!0,configurable:!0,get:function(){if(v)return v},set:function(L){v=L}}),Object.defineProperty(this,"readOnly",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,1)},set:function(L){L?this.Ff=ra(this.Ff,1):this.Ff=na(this.Ff,1)}}),Object.defineProperty(this,"required",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,2)},set:function(L){L?this.Ff=ra(this.Ff,2):this.Ff=na(this.Ff,2)}}),Object.defineProperty(this,"noExport",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,3)},set:function(L){L?this.Ff=ra(this.Ff,3):this.Ff=na(this.Ff,3)}});var A=null;Object.defineProperty(this,"Q",{enumerable:!0,configurable:!1,get:function(){if(A!==null)return A},set:function(L){if([0,1,2].indexOf(L)===-1)throw new Error('Invalid value "'+L+'" for attribute Q supplied.');A=L}}),Object.defineProperty(this,"textAlign",{get:function(){var L;switch(A){case 0:default:L="left";break;case 1:L="center";break;case 2:L="right"}return L},configurable:!0,enumerable:!0,set:function(L){switch(L){case"right":case 2:A=2;break;case"center":case 1:A=1;break;default:A=0}}})};Fa(kr,Mr);var js=function(){kr.call(this),this.FT="/Ch",this.V="()",this.fontName="zapfdingbats";var t=0;Object.defineProperty(this,"TI",{enumerable:!0,configurable:!1,get:function(){return t},set:function(a){t=a}}),Object.defineProperty(this,"topIndex",{enumerable:!0,configurable:!0,get:function(){return t},set:function(a){t=a}});var e=[];Object.defineProperty(this,"Opt",{enumerable:!0,configurable:!1,get:function(){return Lm(e,this.objId,this.scope)},set:function(a){var r,n;n=[],typeof(r=a)=="string"&&(n=function(s,o,l){l||(l=1);for(var d,c=[];d=o.exec(s);)c.push(d[l]);return c}(r,/\((.*?)\)/g)),e=n}}),this.getOptions=function(){return e},this.setOptions=function(a){e=a,this.sort&&e.sort()},this.addOption=function(a){a=(a=a||"").toString(),e.push(a),this.sort&&e.sort()},this.removeOption=function(a,r){for(r=r||!1,a=(a=a||"").toString();e.indexOf(a)!==-1&&(e.splice(e.indexOf(a),1),r!==!1););},Object.defineProperty(this,"combo",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,18)},set:function(a){a?this.Ff=ra(this.Ff,18):this.Ff=na(this.Ff,18)}}),Object.defineProperty(this,"edit",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,19)},set:function(a){this.combo===!0&&(a?this.Ff=ra(this.Ff,19):this.Ff=na(this.Ff,19))}}),Object.defineProperty(this,"sort",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,20)},set:function(a){a?(this.Ff=ra(this.Ff,20),e.sort()):this.Ff=na(this.Ff,20)}}),Object.defineProperty(this,"multiSelect",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,22)},set:function(a){a?this.Ff=ra(this.Ff,22):this.Ff=na(this.Ff,22)}}),Object.defineProperty(this,"doNotSpellCheck",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,23)},set:function(a){a?this.Ff=ra(this.Ff,23):this.Ff=na(this.Ff,23)}}),Object.defineProperty(this,"commitOnSelChange",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,27)},set:function(a){a?this.Ff=ra(this.Ff,27):this.Ff=na(this.Ff,27)}}),this.hasAppearanceStream=!1};Fa(js,kr);var Cs=function(){js.call(this),this.fontName="helvetica",this.combo=!1};Fa(Cs,js);var qs=function(){Cs.call(this),this.combo=!0};Fa(qs,Cs);var Co=function(){qs.call(this),this.edit=!0};Fa(Co,qs);var ha=function(){kr.call(this),this.FT="/Btn",Object.defineProperty(this,"noToggleToOff",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,15)},set:function(a){a?this.Ff=ra(this.Ff,15):this.Ff=na(this.Ff,15)}}),Object.defineProperty(this,"radio",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,16)},set:function(a){a?this.Ff=ra(this.Ff,16):this.Ff=na(this.Ff,16)}}),Object.defineProperty(this,"pushButton",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,17)},set:function(a){a?this.Ff=ra(this.Ff,17):this.Ff=na(this.Ff,17)}}),Object.defineProperty(this,"radioIsUnison",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,26)},set:function(a){a?this.Ff=ra(this.Ff,26):this.Ff=na(this.Ff,26)}});var t,e={};Object.defineProperty(this,"MK",{enumerable:!1,configurable:!1,get:function(){var a=function(s){return s};if(this.scope&&(a=this.scope.internal.getEncryptor(this.objId)),Object.keys(e).length!==0){var r,n=[];for(r in n.push("<<"),e)n.push("/"+r+" ("+us(a(e[r]))+")");return n.push(">>"),n.join(`
`)}},set:function(a){jt(a)==="object"&&(e=a)}}),Object.defineProperty(this,"caption",{enumerable:!0,configurable:!0,get:function(){return e.CA||""},set:function(a){typeof a=="string"&&(e.CA=a)}}),Object.defineProperty(this,"AS",{enumerable:!1,configurable:!1,get:function(){return t},set:function(a){t=a}}),Object.defineProperty(this,"appearanceState",{enumerable:!0,configurable:!0,get:function(){return t.substr(1,t.length-1)},set:function(a){t="/"+a}})};Fa(ha,kr);var qo=function(){ha.call(this),this.pushButton=!0};Fa(qo,ha);var Is=function(){ha.call(this),this.radio=!0,this.pushButton=!1;var t=[];Object.defineProperty(this,"Kids",{enumerable:!0,configurable:!1,get:function(){return t},set:function(e){t=e!==void 0?e:[]}})};Fa(Is,ha);var zo=function(){var t,e;kr.call(this),Object.defineProperty(this,"Parent",{enumerable:!1,configurable:!1,get:function(){return t},set:function(n){t=n}}),Object.defineProperty(this,"optionName",{enumerable:!1,configurable:!0,get:function(){return e},set:function(n){e=n}});var a,r={};Object.defineProperty(this,"MK",{enumerable:!1,configurable:!1,get:function(){var n=function(l){return l};this.scope&&(n=this.scope.internal.getEncryptor(this.objId));var s,o=[];for(s in o.push("<<"),r)o.push("/"+s+" ("+us(n(r[s]))+")");return o.push(">>"),o.join(`
`)},set:function(n){jt(n)==="object"&&(r=n)}}),Object.defineProperty(this,"caption",{enumerable:!0,configurable:!0,get:function(){return r.CA||""},set:function(n){typeof n=="string"&&(r.CA=n)}}),Object.defineProperty(this,"AS",{enumerable:!1,configurable:!1,get:function(){return a},set:function(n){a=n}}),Object.defineProperty(this,"appearanceState",{enumerable:!0,configurable:!0,get:function(){return a.substr(1,a.length-1)},set:function(n){a="/"+n}}),this.caption="l",this.appearanceState="Off",this._AppearanceType=Ce.RadioButton.Circle,this.appearanceStreamContent=this._AppearanceType.createAppearanceStream(this.optionName)};Fa(zo,kr),Is.prototype.setAppearance=function(t){if(!("createAppearanceStream"in t)||!("getCA"in t))throw new Error("Couldn't assign Appearance to RadioButton. Appearance was Invalid!");for(var e in this.Kids)if(this.Kids.hasOwnProperty(e)){var a=this.Kids[e];a.appearanceStreamContent=t.createAppearanceStream(a.optionName),a.caption=t.getCA()}},Is.prototype.createOption=function(t){var e=new zo;return e.Parent=this,e.optionName=t,this.Kids.push(e),Oy.call(this.scope,e),e};var Io=function(){ha.call(this),this.fontName="zapfdingbats",this.caption="3",this.appearanceState="On",this.value="On",this.textAlign="center",this.appearanceStreamContent=Ce.CheckBox.createAppearanceStream()};Fa(Io,ha);var rs=function(){kr.call(this),this.FT="/Tx",Object.defineProperty(this,"multiline",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,13)},set:function(e){e?this.Ff=ra(this.Ff,13):this.Ff=na(this.Ff,13)}}),Object.defineProperty(this,"fileSelect",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,21)},set:function(e){e?this.Ff=ra(this.Ff,21):this.Ff=na(this.Ff,21)}}),Object.defineProperty(this,"doNotSpellCheck",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,23)},set:function(e){e?this.Ff=ra(this.Ff,23):this.Ff=na(this.Ff,23)}}),Object.defineProperty(this,"doNotScroll",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,24)},set:function(e){e?this.Ff=ra(this.Ff,24):this.Ff=na(this.Ff,24)}}),Object.defineProperty(this,"comb",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,25)},set:function(e){e?this.Ff=ra(this.Ff,25):this.Ff=na(this.Ff,25)}}),Object.defineProperty(this,"richText",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,26)},set:function(e){e?this.Ff=ra(this.Ff,26):this.Ff=na(this.Ff,26)}});var t=null;Object.defineProperty(this,"MaxLen",{enumerable:!0,configurable:!1,get:function(){return t},set:function(e){t=e}}),Object.defineProperty(this,"maxLength",{enumerable:!0,configurable:!0,get:function(){return t},set:function(e){Number.isInteger(e)&&(t=e)}}),Object.defineProperty(this,"hasAppearanceStream",{enumerable:!0,configurable:!0,get:function(){return this.V||this.DV}})};Fa(rs,kr);var Mo=function(){rs.call(this),Object.defineProperty(this,"password",{enumerable:!0,configurable:!0,get:function(){return!!aa(this.Ff,14)},set:function(t){t?this.Ff=ra(this.Ff,14):this.Ff=na(this.Ff,14)}}),this.password=!0};Fa(Mo,rs);var Ce={CheckBox:{createAppearanceStream:function(){return{N:{On:Ce.CheckBox.YesNormal},D:{On:Ce.CheckBox.YesPushDown,Off:Ce.CheckBox.OffPushDown}}},YesPushDown:function(t){var e=qr(t);e.scope=t.scope;var a=[],r=t.scope.internal.getFont(t.fontName,t.fontStyle).id,n=t.scope.__private__.encodeColorString(t.color),s=Td(t,t.caption);return a.push("0.749023 g"),a.push("0 0 "+at(Ce.internal.getWidth(t))+" "+at(Ce.internal.getHeight(t))+" re"),a.push("f"),a.push("BMC"),a.push("q"),a.push("0 0 1 rg"),a.push("/"+r+" "+at(s.fontSize)+" Tf "+n),a.push("BT"),a.push(s.text),a.push("ET"),a.push("Q"),a.push("EMC"),e.stream=a.join(`
`),e},YesNormal:function(t){var e=qr(t);e.scope=t.scope;var a=t.scope.internal.getFont(t.fontName,t.fontStyle).id,r=t.scope.__private__.encodeColorString(t.color),n=[],s=Ce.internal.getHeight(t),o=Ce.internal.getWidth(t),l=Td(t,t.caption);return n.push("1 g"),n.push("0 0 "+at(o)+" "+at(s)+" re"),n.push("f"),n.push("q"),n.push("0 0 1 rg"),n.push("0 0 "+at(o-1)+" "+at(s-1)+" re"),n.push("W"),n.push("n"),n.push("0 g"),n.push("BT"),n.push("/"+a+" "+at(l.fontSize)+" Tf "+r),n.push(l.text),n.push("ET"),n.push("Q"),e.stream=n.join(`
`),e},OffPushDown:function(t){var e=qr(t);e.scope=t.scope;var a=[];return a.push("0.749023 g"),a.push("0 0 "+at(Ce.internal.getWidth(t))+" "+at(Ce.internal.getHeight(t))+" re"),a.push("f"),e.stream=a.join(`
`),e}},RadioButton:{Circle:{createAppearanceStream:function(t){var e={D:{Off:Ce.RadioButton.Circle.OffPushDown},N:{}};return e.N[t]=Ce.RadioButton.Circle.YesNormal,e.D[t]=Ce.RadioButton.Circle.YesPushDown,e},getCA:function(){return"l"},YesNormal:function(t){var e=qr(t);e.scope=t.scope;var a=[],r=Ce.internal.getWidth(t)<=Ce.internal.getHeight(t)?Ce.internal.getWidth(t)/4:Ce.internal.getHeight(t)/4;r=Number((.9*r).toFixed(5));var n=Ce.internal.Bezier_C,s=Number((r*n).toFixed(5));return a.push("q"),a.push("1 0 0 1 "+jn(Ce.internal.getWidth(t)/2)+" "+jn(Ce.internal.getHeight(t)/2)+" cm"),a.push(r+" 0 m"),a.push(r+" "+s+" "+s+" "+r+" 0 "+r+" c"),a.push("-"+s+" "+r+" -"+r+" "+s+" -"+r+" 0 c"),a.push("-"+r+" -"+s+" -"+s+" -"+r+" 0 -"+r+" c"),a.push(s+" -"+r+" "+r+" -"+s+" "+r+" 0 c"),a.push("f"),a.push("Q"),e.stream=a.join(`
`),e},YesPushDown:function(t){var e=qr(t);e.scope=t.scope;var a=[],r=Ce.internal.getWidth(t)<=Ce.internal.getHeight(t)?Ce.internal.getWidth(t)/4:Ce.internal.getHeight(t)/4;r=Number((.9*r).toFixed(5));var n=Number((2*r).toFixed(5)),s=Number((n*Ce.internal.Bezier_C).toFixed(5)),o=Number((r*Ce.internal.Bezier_C).toFixed(5));return a.push("0.749023 g"),a.push("q"),a.push("1 0 0 1 "+jn(Ce.internal.getWidth(t)/2)+" "+jn(Ce.internal.getHeight(t)/2)+" cm"),a.push(n+" 0 m"),a.push(n+" "+s+" "+s+" "+n+" 0 "+n+" c"),a.push("-"+s+" "+n+" -"+n+" "+s+" -"+n+" 0 c"),a.push("-"+n+" -"+s+" -"+s+" -"+n+" 0 -"+n+" c"),a.push(s+" -"+n+" "+n+" -"+s+" "+n+" 0 c"),a.push("f"),a.push("Q"),a.push("0 g"),a.push("q"),a.push("1 0 0 1 "+jn(Ce.internal.getWidth(t)/2)+" "+jn(Ce.internal.getHeight(t)/2)+" cm"),a.push(r+" 0 m"),a.push(r+" "+o+" "+o+" "+r+" 0 "+r+" c"),a.push("-"+o+" "+r+" -"+r+" "+o+" -"+r+" 0 c"),a.push("-"+r+" -"+o+" -"+o+" -"+r+" 0 -"+r+" c"),a.push(o+" -"+r+" "+r+" -"+o+" "+r+" 0 c"),a.push("f"),a.push("Q"),e.stream=a.join(`
`),e},OffPushDown:function(t){var e=qr(t);e.scope=t.scope;var a=[],r=Ce.internal.getWidth(t)<=Ce.internal.getHeight(t)?Ce.internal.getWidth(t)/4:Ce.internal.getHeight(t)/4;r=Number((.9*r).toFixed(5));var n=Number((2*r).toFixed(5)),s=Number((n*Ce.internal.Bezier_C).toFixed(5));return a.push("0.749023 g"),a.push("q"),a.push("1 0 0 1 "+jn(Ce.internal.getWidth(t)/2)+" "+jn(Ce.internal.getHeight(t)/2)+" cm"),a.push(n+" 0 m"),a.push(n+" "+s+" "+s+" "+n+" 0 "+n+" c"),a.push("-"+s+" "+n+" -"+n+" "+s+" -"+n+" 0 c"),a.push("-"+n+" -"+s+" -"+s+" -"+n+" 0 -"+n+" c"),a.push(s+" -"+n+" "+n+" -"+s+" "+n+" 0 c"),a.push("f"),a.push("Q"),e.stream=a.join(`
`),e}},Cross:{createAppearanceStream:function(t){var e={D:{Off:Ce.RadioButton.Cross.OffPushDown},N:{}};return e.N[t]=Ce.RadioButton.Cross.YesNormal,e.D[t]=Ce.RadioButton.Cross.YesPushDown,e},getCA:function(){return"8"},YesNormal:function(t){var e=qr(t);e.scope=t.scope;var a=[],r=Ce.internal.calculateCross(t);return a.push("q"),a.push("1 1 "+at(Ce.internal.getWidth(t)-2)+" "+at(Ce.internal.getHeight(t)-2)+" re"),a.push("W"),a.push("n"),a.push(at(r.x1.x)+" "+at(r.x1.y)+" m"),a.push(at(r.x2.x)+" "+at(r.x2.y)+" l"),a.push(at(r.x4.x)+" "+at(r.x4.y)+" m"),a.push(at(r.x3.x)+" "+at(r.x3.y)+" l"),a.push("s"),a.push("Q"),e.stream=a.join(`
`),e},YesPushDown:function(t){var e=qr(t);e.scope=t.scope;var a=Ce.internal.calculateCross(t),r=[];return r.push("0.749023 g"),r.push("0 0 "+at(Ce.internal.getWidth(t))+" "+at(Ce.internal.getHeight(t))+" re"),r.push("f"),r.push("q"),r.push("1 1 "+at(Ce.internal.getWidth(t)-2)+" "+at(Ce.internal.getHeight(t)-2)+" re"),r.push("W"),r.push("n"),r.push(at(a.x1.x)+" "+at(a.x1.y)+" m"),r.push(at(a.x2.x)+" "+at(a.x2.y)+" l"),r.push(at(a.x4.x)+" "+at(a.x4.y)+" m"),r.push(at(a.x3.x)+" "+at(a.x3.y)+" l"),r.push("s"),r.push("Q"),e.stream=r.join(`
`),e},OffPushDown:function(t){var e=qr(t);e.scope=t.scope;var a=[];return a.push("0.749023 g"),a.push("0 0 "+at(Ce.internal.getWidth(t))+" "+at(Ce.internal.getHeight(t))+" re"),a.push("f"),e.stream=a.join(`
`),e}}},createDefaultAppearanceStream:function(t){var e=t.scope.internal.getFont(t.fontName,t.fontStyle).id,a=t.scope.__private__.encodeColorString(t.color);return"/"+e+" "+t.fontSize+" Tf "+a}};Ce.internal={Bezier_C:.551915024494,calculateCross:function(t){var e=Ce.internal.getWidth(t),a=Ce.internal.getHeight(t),r=Math.min(e,a);return{x1:{x:(e-r)/2,y:(a-r)/2+r},x2:{x:(e-r)/2+r,y:(a-r)/2},x3:{x:(e-r)/2,y:(a-r)/2},x4:{x:(e-r)/2+r,y:(a-r)/2+r}}}},Ce.internal.getWidth=function(t){var e=0;return jt(t)==="object"&&(e=yp(t.Rect[2])),e},Ce.internal.getHeight=function(t){var e=0;return jt(t)==="object"&&(e=yp(t.Rect[3])),e};var Oy=Jt.addField=function(t){if(By(this,t),!(t instanceof kr))throw new Error("Invalid argument passed to jsPDF.addField.");var e;return(e=t).scope.internal.acroformPlugin.printedOut&&(e.scope.internal.acroformPlugin.printedOut=!1,e.scope.internal.acroformPlugin.acroFormDictionaryRoot=null),e.scope.internal.acroformPlugin.acroFormDictionaryRoot.Fields.push(e),t.page=t.scope.internal.getCurrentPageInfo().pageNumber,this};Jt.AcroFormChoiceField=js,Jt.AcroFormListBox=Cs,Jt.AcroFormComboBox=qs,Jt.AcroFormEditBox=Co,Jt.AcroFormButton=ha,Jt.AcroFormPushButton=qo,Jt.AcroFormRadioButton=Is,Jt.AcroFormCheckBox=Io,Jt.AcroFormTextField=rs,Jt.AcroFormPasswordField=Mo,Jt.AcroFormAppearance=Ce,Jt.AcroForm={ChoiceField:js,ListBox:Cs,ComboBox:qs,EditBox:Co,Button:ha,PushButton:qo,RadioButton:Is,CheckBox:Io,TextField:rs,PasswordField:Mo,Appearance:Ce},Be.AcroForm={ChoiceField:js,ListBox:Cs,ComboBox:qs,EditBox:Co,Button:ha,PushButton:qo,RadioButton:Is,CheckBox:Io,TextField:rs,PasswordField:Mo,Appearance:Ce};Be.AcroForm;function Pm(t){return t.reduce(function(e,a,r){return e[a]=r,e},{})}(function(t){var e="addImage_";t.__addimage__={};var a="UNKNOWN",r={PNG:[[137,80,78,71]],TIFF:[[77,77,0,42],[73,73,42,0]],JPEG:[[255,216,255,224,void 0,void 0,74,70,73,70,0],[255,216,255,225,void 0,void 0,69,120,105,102,0,0],[255,216,255,219],[255,216,255,238]],JPEG2000:[[0,0,0,12,106,80,32,32]],GIF87a:[[71,73,70,56,55,97]],GIF89a:[[71,73,70,56,57,97]],WEBP:[[82,73,70,70,void 0,void 0,void 0,void 0,87,69,66,80]],BMP:[[66,77],[66,65],[67,73],[67,80],[73,67],[80,84]]},n=t.__addimage__.getImageFileTypeByImageData=function(T,j){var O,q,Z,se,ce,Q=a;if((j=j||a)==="RGBA"||T.data!==void 0&&T.data instanceof Uint8ClampedArray&&"height"in T&&"width"in T)return"RGBA";if(M(T))for(ce in r)for(Z=r[ce],O=0;O<Z.length;O+=1){for(se=!0,q=0;q<Z[O].length;q+=1)if(Z[O][q]!==void 0&&Z[O][q]!==T[q]){se=!1;break}if(se===!0){Q=ce;break}}else for(ce in r)for(Z=r[ce],O=0;O<Z.length;O+=1){for(se=!0,q=0;q<Z[O].length;q+=1)if(Z[O][q]!==void 0&&Z[O][q]!==T.charCodeAt(q)){se=!1;break}if(se===!0){Q=ce;break}}return Q===a&&j!==a&&(Q=j),Q},s=function T(j){for(var O=this.internal.write,q=this.internal.putStream,Z=(0,this.internal.getFilters)();Z.indexOf("FlateEncode")!==-1;)Z.splice(Z.indexOf("FlateEncode"),1);j.objectId=this.internal.newObject();var se=[];if(se.push({key:"Type",value:"/XObject"}),se.push({key:"Subtype",value:"/Image"}),se.push({key:"Width",value:j.width}),se.push({key:"Height",value:j.height}),j.colorSpace===L.INDEXED?se.push({key:"ColorSpace",value:"[/Indexed /DeviceRGB "+(j.palette.length/3-1)+" "+("sMask"in j&&j.sMask!==void 0?j.objectId+2:j.objectId+1)+" 0 R]"}):(se.push({key:"ColorSpace",value:"/"+j.colorSpace}),j.colorSpace===L.DEVICE_CMYK&&se.push({key:"Decode",value:"[1 0 1 0 1 0 1 0]"})),se.push({key:"BitsPerComponent",value:j.bitsPerComponent}),"decodeParameters"in j&&j.decodeParameters!==void 0&&se.push({key:"DecodeParms",value:"<<"+j.decodeParameters+">>"}),"transparency"in j&&Array.isArray(j.transparency)&&j.transparency.length>0){for(var ce="",Q=0,pe=j.transparency.length;Q<pe;Q++)ce+=j.transparency[Q]+" "+j.transparency[Q]+" ";se.push({key:"Mask",value:"["+ce+"]"})}j.sMask!==void 0&&se.push({key:"SMask",value:j.objectId+1+" 0 R"});var ae=j.filter!==void 0?["/"+j.filter]:void 0;if(q({data:j.data,additionalKeyValues:se,alreadyAppliedFilters:ae,objectId:j.objectId}),O("endobj"),"sMask"in j&&j.sMask!==void 0){var ne,y=(ne=j.sMaskBitsPerComponent)!==null&&ne!==void 0?ne:j.bitsPerComponent,B={width:j.width,height:j.height,colorSpace:"DeviceGray",bitsPerComponent:y,data:j.sMask};"filter"in j&&(B.decodeParameters="/Predictor ".concat(j.predictor," /Colors 1 /BitsPerComponent ").concat(y," /Columns ").concat(j.width),B.filter=j.filter),T.call(this,B)}if(j.colorSpace===L.INDEXED){var W=this.internal.newObject();q({data:D(new Uint8Array(j.palette)),objectId:W}),O("endobj")}},o=function(){var T=this.internal.collections[e+"images"];for(var j in T)s.call(this,T[j])},l=function(){var T,j=this.internal.collections[e+"images"],O=this.internal.write;for(var q in j)O("/I"+(T=j[q]).index,T.objectId,"0","R")},d=function(){this.internal.collections[e+"images"]||(this.internal.collections[e+"images"]={},this.internal.events.subscribe("putResources",o),this.internal.events.subscribe("putXobjectDict",l))},c=function(){var T=this.internal.collections[e+"images"];return d.call(this),T},f=function(){return Object.keys(this.internal.collections[e+"images"]).length},g=function(T){return typeof t["process"+T.toUpperCase()]=="function"},w=function(T){return jt(T)==="object"&&T.nodeType===1},p=function(T,j){if(T.nodeName==="IMG"&&T.hasAttribute("src")){var O=""+T.getAttribute("src");if(O.indexOf("data:image/")===0)return jo(unescape(O).split("base64,").pop());var q=t.loadFile(O,!0);if(q!==void 0)return q}if(T.nodeName==="CANVAS"){if(T.width===0||T.height===0)throw new Error("Given canvas must have data. Canvas width: "+T.width+", height: "+T.height);var Z;switch(j){case"PNG":Z="image/png";break;case"WEBP":Z="image/webp";break;default:Z="image/jpeg"}return jo(T.toDataURL(Z,1).split("base64,").pop())}},v=function(T){var j=this.internal.collections[e+"images"];if(j){for(var O in j)if(T===j[O].alias)return j[O]}},b=function(T,j,O){return T||j||(T=-96,j=-96),T<0&&(T=-1*O.width*72/T/this.internal.scaleFactor),j<0&&(j=-1*O.height*72/j/this.internal.scaleFactor),T===0&&(T=j*O.width/O.height),j===0&&(j=T*O.height/O.width),[T,j]},A=function(T,j,O,q,Z,se){var ce=b.call(this,O,q,Z),Q=this.internal.getCoordinateString,pe=this.internal.getVerticalCoordinateString,ae=c.call(this);if(O=ce[0],q=ce[1],ae[Z.index]=Z,se){se*=Math.PI/180;var ne=Math.cos(se),y=Math.sin(se),B=function(J){return J.toFixed(4)},W=[B(ne),B(y),B(-1*y),B(ne),0,0,"cm"]}this.internal.write("q"),se?(this.internal.write([1,"0","0",1,Q(T),pe(j+q),"cm"].join(" ")),this.internal.write(W.join(" ")),this.internal.write([Q(O),"0","0",Q(q),"0","0","cm"].join(" "))):this.internal.write([Q(O),"0","0",Q(q),Q(T),pe(j+q),"cm"].join(" ")),this.isAdvancedAPI()&&this.internal.write([1,0,0,-1,0,0,"cm"].join(" ")),this.internal.write("/I"+Z.index+" Do"),this.internal.write("Q")},L=t.color_spaces={DEVICE_RGB:"DeviceRGB",DEVICE_GRAY:"DeviceGray",DEVICE_CMYK:"DeviceCMYK",CAL_GREY:"CalGray",CAL_RGB:"CalRGB",LAB:"Lab",ICC_BASED:"ICCBased",INDEXED:"Indexed",PATTERN:"Pattern",SEPARATION:"Separation",DEVICE_N:"DeviceN"};t.decode={DCT_DECODE:"DCTDecode",FLATE_DECODE:"FlateDecode",LZW_DECODE:"LZWDecode",JPX_DECODE:"JPXDecode",JBIG2_DECODE:"JBIG2Decode",ASCII85_DECODE:"ASCII85Decode",ASCII_HEX_DECODE:"ASCIIHexDecode",RUN_LENGTH_DECODE:"RunLengthDecode",CCITT_FAX_DECODE:"CCITTFaxDecode"};var _=t.image_compression={NONE:"NONE",FAST:"FAST",MEDIUM:"MEDIUM",SLOW:"SLOW"},S=t.__addimage__.sHashCode=function(T){var j,O,q=0;if(typeof T=="string")for(O=T.length,j=0;j<O;j++)q=(q<<5)-q+T.charCodeAt(j),q|=0;else if(M(T))for(O=T.byteLength/2,j=0;j<O;j++)q=(q<<5)-q+T[j],q|=0;return q},k=t.__addimage__.validateStringAsBase64=function(T){(T=T||"").toString().trim();var j=!0;return T.length===0&&(j=!1),T.length%4!=0&&(j=!1),/^[A-Za-z0-9+/]+$/.test(T.substr(0,T.length-2))===!1&&(j=!1),/^[A-Za-z0-9/][A-Za-z0-9+/]|[A-Za-z0-9+/]=|==$/.test(T.substr(-2))===!1&&(j=!1),j},$=t.__addimage__.extractImageFromDataUrl=function(T){if(T==null||!(T=T.trim()).startsWith("data:"))return null;var j=T.indexOf(",");return j<0?null:T.substring(0,j).trim().endsWith("base64")?T.substring(j+1):null};t.__addimage__.isArrayBuffer=function(T){return T instanceof ArrayBuffer};var M=t.__addimage__.isArrayBufferView=function(T){return T instanceof Int8Array||T instanceof Uint8Array||T instanceof Uint8ClampedArray||T instanceof Int16Array||T instanceof Uint16Array||T instanceof Int32Array||T instanceof Uint32Array||T instanceof Float32Array||T instanceof Float64Array},H=t.__addimage__.binaryStringToUint8Array=function(T){for(var j=T.length,O=new Uint8Array(j),q=0;q<j;q++)O[q]=T.charCodeAt(q);return O},D=t.__addimage__.arrayBufferToBinaryString=function(T){for(var j="",O=M(T)?T:new Uint8Array(T),q=0;q<O.length;q+=8192)j+=String.fromCharCode.apply(null,O.subarray(q,q+8192));return j};t.addImage=function(){var T,j,O,q,Z,se,ce,Q,pe;if(typeof arguments[1]=="number"?(j=a,O=arguments[1],q=arguments[2],Z=arguments[3],se=arguments[4],ce=arguments[5],Q=arguments[6],pe=arguments[7]):(j=arguments[1],O=arguments[2],q=arguments[3],Z=arguments[4],se=arguments[5],ce=arguments[6],Q=arguments[7],pe=arguments[8]),jt(T=arguments[0])==="object"&&!w(T)&&"imageData"in T){var ae=T;T=ae.imageData,j=ae.format||j||a,O=ae.x||O||0,q=ae.y||q||0,Z=ae.w||ae.width||Z,se=ae.h||ae.height||se,ce=ae.alias||ce,Q=ae.compression||Q,pe=ae.rotation||ae.angle||pe}var ne=this.internal.getFilters();if(Q===void 0&&ne.indexOf("FlateEncode")!==-1&&(Q="SLOW"),isNaN(O)||isNaN(q))throw new Error("Invalid coordinates passed to jsPDF.addImage");d.call(this);var y=R.call(this,T,j,ce,Q);return A.call(this,O,q,Z,se,y,pe),this};var R=function(T,j,O,q){var Z,se,ce;if(typeof T=="string"&&n(T)===a){T=unescape(T);var Q=Y(T,!1);(Q!==""||(Q=t.loadFile(T,!0))!==void 0)&&(T=Q)}if(w(T)&&(T=p(T,j)),j=n(T,j),!g(j))throw new Error("addImage does not support files of type '"+j+"', please ensure that a plugin for '"+j+"' support is added.");if(((ce=O)==null||ce.length===0)&&(O=function(pe){return typeof pe=="string"||M(pe)?S(pe):M(pe.data)?S(pe.data):null}(T)),(Z=v.call(this,O))||(T instanceof Uint8Array||j==="RGBA"||(se=T,T=H(T)),Z=this["process"+j.toUpperCase()](T,f.call(this),O,function(pe){return pe&&typeof pe=="string"&&(pe=pe.toUpperCase()),pe in t.image_compression?pe:_.NONE}(q),se)),!Z)throw new Error("An unknown error occurred whilst processing the image.");return Z},Y=t.__addimage__.convertBase64ToBinaryString=function(T,j){j=typeof j!="boolean"||j;var O,q="";if(typeof T=="string"){var Z;O=(Z=$(T))!==null&&Z!==void 0?Z:T;try{q=jo(O)}catch(se){if(j)throw k(O)?new Error("atob-Error in jsPDF.convertBase64ToBinaryString "+se.message):new Error("Supplied Data is not a valid base64-String jsPDF.convertBase64ToBinaryString ")}}return q};t.getImageProperties=function(T){var j,O,q="";if(w(T)&&(T=p(T)),typeof T=="string"&&n(T)===a&&((q=Y(T,!1))===""&&(q=t.loadFile(T)||""),T=q),O=n(T),!g(O))throw new Error("addImage does not support files of type '"+O+"', please ensure that a plugin for '"+O+"' support is added.");if(T instanceof Uint8Array||(T=H(T)),!(j=this["process"+O.toUpperCase()](T)))throw new Error("An unknown error occurred whilst processing the image");return j.fileType=O,j}})(Be.API),function(t){var e=function(a){if(a!==void 0&&a!="")return!0};Be.API.events.push(["addPage",function(a){this.internal.getPageInfo(a.pageNumber).pageContext.annotations=[]}]),t.events.push(["putPage",function(a){for(var r,n,s,o=this.internal.getCoordinateString,l=this.internal.getVerticalCoordinateString,d=this.internal.getPageInfoByObjId(a.objId),c=a.pageContext.annotations,f=!1,g=0;g<c.length&&!f;g++)switch((r=c[g]).type){case"link":(e(r.options.url)||e(r.options.pageNumber))&&(f=!0);break;case"reference":case"text":case"freetext":f=!0}if(f!=0){this.internal.write("/Annots [");for(var w=0;w<c.length;w++){r=c[w];var p=this.internal.pdfEscape,v=this.internal.getEncryptor(a.objId);switch(r.type){case"reference":this.internal.write(" "+r.object.objId+" 0 R ");break;case"text":var b=this.internal.newAdditionalObject(),A=this.internal.newAdditionalObject(),L=this.internal.getEncryptor(b.objId),_=r.title||"Note";s="<</Type /Annot /Subtype /Text "+(n="/Rect ["+o(r.bounds.x)+" "+l(r.bounds.y+r.bounds.h)+" "+o(r.bounds.x+r.bounds.w)+" "+l(r.bounds.y)+"] ")+"/Contents ("+p(L(r.contents))+")",s+=" /Popup "+A.objId+" 0 R",s+=" /P "+d.objId+" 0 R",s+=" /T ("+p(L(_))+") >>",b.content=s;var S=b.objId+" 0 R";s="<</Type /Annot /Subtype /Popup "+(n="/Rect ["+o(r.bounds.x+30)+" "+l(r.bounds.y+r.bounds.h)+" "+o(r.bounds.x+r.bounds.w+30)+" "+l(r.bounds.y)+"] ")+" /Parent "+S,r.open&&(s+=" /Open true"),s+=" >>",A.content=s,this.internal.write(b.objId,"0 R",A.objId,"0 R");break;case"freetext":n="/Rect ["+o(r.bounds.x)+" "+l(r.bounds.y)+" "+o(r.bounds.x+r.bounds.w)+" "+l(r.bounds.y+r.bounds.h)+"] ";var k=r.color||"#000000";s="<</Type /Annot /Subtype /FreeText "+n+"/Contents ("+p(v(r.contents))+")",s+=" /DS(font: Helvetica,sans-serif 12.0pt; text-align:left; color:#"+k+")",s+=" /Border [0 0 0]",s+=" >>",this.internal.write(s);break;case"link":if(r.options.name){var $=this.annotations._nameMap[r.options.name];r.options.pageNumber=$.page,r.options.top=$.y}else r.options.top||(r.options.top=0);if(n="/Rect ["+r.finalBounds.x+" "+r.finalBounds.y+" "+r.finalBounds.w+" "+r.finalBounds.h+"] ",s="",r.options.url)s="<</Type /Annot /Subtype /Link "+n+"/Border [0 0 0] /A <</S /URI /URI ("+p(v(r.options.url))+") >>";else if(r.options.pageNumber)switch(s="<</Type /Annot /Subtype /Link "+n+"/Border [0 0 0] /Dest ["+this.internal.getPageInfo(r.options.pageNumber).objId+" 0 R",r.options.magFactor=r.options.magFactor||"XYZ",r.options.magFactor){case"Fit":s+=" /Fit]";break;case"FitH":s+=" /FitH "+r.options.top+"]";break;case"FitV":r.options.left=r.options.left||0,s+=" /FitV "+r.options.left+"]";break;default:var M=l(r.options.top);r.options.left=r.options.left||0,r.options.zoom===void 0&&(r.options.zoom=0),s+=" /XYZ "+r.options.left+" "+M+" "+r.options.zoom+"]"}s!=""&&(s+=" >>",this.internal.write(s))}}this.internal.write("]")}}]),t.createAnnotation=function(a){var r=this.internal.getCurrentPageInfo();switch(a.type){case"link":this.link(a.bounds.x,a.bounds.y,a.bounds.w,a.bounds.h,a);break;case"text":case"freetext":r.pageContext.annotations.push(a)}},t.link=function(a,r,n,s,o){var l=this.internal.getCurrentPageInfo(),d=this.internal.getCoordinateString,c=this.internal.getVerticalCoordinateString;l.pageContext.annotations.push({finalBounds:{x:d(a),y:c(r),w:d(a+n),h:c(r+s)},options:o,type:"link"})},t.textWithLink=function(a,r,n,s){var o,l,d=this.getTextWidth(a),c=this.internal.getLineHeight()/this.internal.scaleFactor;if(s.maxWidth!==void 0){l=s.maxWidth;var f=this.splitTextToSize(a,l).length;o=Math.ceil(c*f)}else l=d,o=c;return this.text(a,r,n,s),n+=.2*c,s.align==="center"&&(r-=d/2),s.align==="right"&&(r-=d),this.link(r,n-c,l,o,s),d},t.getTextWidth=function(a){var r=this.internal.getFontSize();return this.getStringUnitWidth(a)*r/this.internal.scaleFactor}}(Be.API),function(t){var e={1569:[65152],1570:[65153,65154],1571:[65155,65156],1572:[65157,65158],1573:[65159,65160],1574:[65161,65162,65163,65164],1575:[65165,65166],1576:[65167,65168,65169,65170],1577:[65171,65172],1578:[65173,65174,65175,65176],1579:[65177,65178,65179,65180],1580:[65181,65182,65183,65184],1581:[65185,65186,65187,65188],1582:[65189,65190,65191,65192],1583:[65193,65194],1584:[65195,65196],1585:[65197,65198],1586:[65199,65200],1587:[65201,65202,65203,65204],1588:[65205,65206,65207,65208],1589:[65209,65210,65211,65212],1590:[65213,65214,65215,65216],1591:[65217,65218,65219,65220],1592:[65221,65222,65223,65224],1593:[65225,65226,65227,65228],1594:[65229,65230,65231,65232],1601:[65233,65234,65235,65236],1602:[65237,65238,65239,65240],1603:[65241,65242,65243,65244],1604:[65245,65246,65247,65248],1605:[65249,65250,65251,65252],1606:[65253,65254,65255,65256],1607:[65257,65258,65259,65260],1608:[65261,65262],1609:[65263,65264,64488,64489],1610:[65265,65266,65267,65268],1649:[64336,64337],1655:[64477],1657:[64358,64359,64360,64361],1658:[64350,64351,64352,64353],1659:[64338,64339,64340,64341],1662:[64342,64343,64344,64345],1663:[64354,64355,64356,64357],1664:[64346,64347,64348,64349],1667:[64374,64375,64376,64377],1668:[64370,64371,64372,64373],1670:[64378,64379,64380,64381],1671:[64382,64383,64384,64385],1672:[64392,64393],1676:[64388,64389],1677:[64386,64387],1678:[64390,64391],1681:[64396,64397],1688:[64394,64395],1700:[64362,64363,64364,64365],1702:[64366,64367,64368,64369],1705:[64398,64399,64400,64401],1709:[64467,64468,64469,64470],1711:[64402,64403,64404,64405],1713:[64410,64411,64412,64413],1715:[64406,64407,64408,64409],1722:[64414,64415],1723:[64416,64417,64418,64419],1726:[64426,64427,64428,64429],1728:[64420,64421],1729:[64422,64423,64424,64425],1733:[64480,64481],1734:[64473,64474],1735:[64471,64472],1736:[64475,64476],1737:[64482,64483],1739:[64478,64479],1740:[64508,64509,64510,64511],1744:[64484,64485,64486,64487],1746:[64430,64431],1747:[64432,64433]},a={65247:{65154:65269,65156:65271,65160:65273,65166:65275},65248:{65154:65270,65156:65272,65160:65274,65166:65276},65165:{65247:{65248:{65258:65010}}},1617:{1612:64606,1613:64607,1614:64608,1615:64609,1616:64610}},r={1612:64606,1613:64607,1614:64608,1615:64609,1616:64610},n=[1570,1571,1573,1575];t.__arabicParser__={};var s=t.__arabicParser__.isInArabicSubstitutionA=function(b){return e[b.charCodeAt(0)]!==void 0},o=t.__arabicParser__.isArabicLetter=function(b){return typeof b=="string"&&/^[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+$/.test(b)},l=t.__arabicParser__.isArabicEndLetter=function(b){return o(b)&&s(b)&&e[b.charCodeAt(0)].length<=2},d=t.__arabicParser__.isArabicAlfLetter=function(b){return o(b)&&n.indexOf(b.charCodeAt(0))>=0};t.__arabicParser__.arabicLetterHasIsolatedForm=function(b){return o(b)&&s(b)&&e[b.charCodeAt(0)].length>=1};var c=t.__arabicParser__.arabicLetterHasFinalForm=function(b){return o(b)&&s(b)&&e[b.charCodeAt(0)].length>=2};t.__arabicParser__.arabicLetterHasInitialForm=function(b){return o(b)&&s(b)&&e[b.charCodeAt(0)].length>=3};var f=t.__arabicParser__.arabicLetterHasMedialForm=function(b){return o(b)&&s(b)&&e[b.charCodeAt(0)].length==4},g=t.__arabicParser__.resolveLigatures=function(b){var A=0,L=a,_="",S=0;for(A=0;A<b.length;A+=1)L[b.charCodeAt(A)]!==void 0?(S++,typeof(L=L[b.charCodeAt(A)])=="number"&&(_+=String.fromCharCode(L),L=a,S=0),A===b.length-1&&(L=a,_+=b.charAt(A-(S-1)),A-=S-1,S=0)):(L=a,_+=b.charAt(A-S),A-=S,S=0);return _};t.__arabicParser__.isArabicDiacritic=function(b){return b!==void 0&&r[b.charCodeAt(0)]!==void 0};var w=t.__arabicParser__.getCorrectForm=function(b,A,L){return o(b)?s(b)===!1?-1:!c(b)||!o(A)&&!o(L)||!o(L)&&l(A)||l(b)&&!o(A)||l(b)&&d(A)||l(b)&&l(A)?0:f(b)&&o(A)&&!l(A)&&o(L)&&c(L)?3:l(b)||!o(L)?1:2:-1},p=function(b){var A=0,L=0,_=0,S="",k="",$="",M=(b=b||"").split("\\s+"),H=[];for(A=0;A<M.length;A+=1){for(H.push(""),L=0;L<M[A].length;L+=1)S=M[A][L],k=M[A][L-1],$=M[A][L+1],o(S)?(_=w(S,k,$),H[A]+=_!==-1?String.fromCharCode(e[S.charCodeAt(0)][_]):S):H[A]+=S;H[A]=g(H[A])}return H.join(" ")},v=t.__arabicParser__.processArabic=t.processArabic=function(){var b,A=typeof arguments[0]=="string"?arguments[0]:arguments[0].text,L=[];if(Array.isArray(A)){var _=0;for(L=[],_=0;_<A.length;_+=1)Array.isArray(A[_])?L.push([p(A[_][0]),A[_][1],A[_][2]]):L.push([p(A[_])]);b=L}else b=p(A);return typeof arguments[0]=="string"?b:(arguments[0].text=b,arguments[0])};t.events.push(["preProcessText",v])}(Be.API),Be.API.autoPrint=function(t){var e;return(t=t||{}).variant=t.variant||"non-conform",t.variant==="javascript"?this.addJS("print({});"):(this.internal.events.subscribe("postPutResources",function(){e=this.internal.newObject(),this.internal.out("<<"),this.internal.out("/S /Named"),this.internal.out("/Type /Action"),this.internal.out("/N /Print"),this.internal.out(">>"),this.internal.out("endobj")}),this.internal.events.subscribe("putCatalog",function(){this.internal.out("/OpenAction "+e+" 0 R")})),this},function(t){var e=function(){var a=void 0;Object.defineProperty(this,"pdf",{get:function(){return a},set:function(l){a=l}});var r=150;Object.defineProperty(this,"width",{get:function(){return r},set:function(l){r=isNaN(l)||Number.isInteger(l)===!1||l<0?150:l,this.getContext("2d").pageWrapXEnabled&&(this.getContext("2d").pageWrapX=r+1)}});var n=300;Object.defineProperty(this,"height",{get:function(){return n},set:function(l){n=isNaN(l)||Number.isInteger(l)===!1||l<0?300:l,this.getContext("2d").pageWrapYEnabled&&(this.getContext("2d").pageWrapY=n+1)}});var s=[];Object.defineProperty(this,"childNodes",{get:function(){return s},set:function(l){s=l}});var o={};Object.defineProperty(this,"style",{get:function(){return o},set:function(l){o=l}}),Object.defineProperty(this,"parentNode",{})};e.prototype.getContext=function(a,r){var n;if((a=a||"2d")!=="2d")return null;for(n in r)this.pdf.context2d.hasOwnProperty(n)&&(this.pdf.context2d[n]=r[n]);return this.pdf.context2d._canvas=this,this.pdf.context2d},e.prototype.toDataURL=function(){throw new Error("toDataURL is not implemented.")},t.events.push(["initialized",function(){this.canvas=new e,this.canvas.pdf=this}])}(Be.API),function(t){var e={left:0,top:0,bottom:0,right:0},a=!1,r=function(){this.internal.__cell__===void 0&&(this.internal.__cell__={},this.internal.__cell__.padding=3,this.internal.__cell__.headerFunction=void 0,this.internal.__cell__.margins=Object.assign({},e),this.internal.__cell__.margins.width=this.getPageWidth(),n.call(this))},n=function(){this.internal.__cell__.lastCell=new s,this.internal.__cell__.pages=1},s=function(){var d=arguments[0];Object.defineProperty(this,"x",{enumerable:!0,get:function(){return d},set:function(b){d=b}});var c=arguments[1];Object.defineProperty(this,"y",{enumerable:!0,get:function(){return c},set:function(b){c=b}});var f=arguments[2];Object.defineProperty(this,"width",{enumerable:!0,get:function(){return f},set:function(b){f=b}});var g=arguments[3];Object.defineProperty(this,"height",{enumerable:!0,get:function(){return g},set:function(b){g=b}});var w=arguments[4];Object.defineProperty(this,"text",{enumerable:!0,get:function(){return w},set:function(b){w=b}});var p=arguments[5];Object.defineProperty(this,"lineNumber",{enumerable:!0,get:function(){return p},set:function(b){p=b}});var v=arguments[6];return Object.defineProperty(this,"align",{enumerable:!0,get:function(){return v},set:function(b){v=b}}),this};s.prototype.clone=function(){return new s(this.x,this.y,this.width,this.height,this.text,this.lineNumber,this.align)},s.prototype.toArray=function(){return[this.x,this.y,this.width,this.height,this.text,this.lineNumber,this.align]},t.setHeaderFunction=function(d){return r.call(this),this.internal.__cell__.headerFunction=typeof d=="function"?d:void 0,this},t.getTextDimensions=function(d,c){r.call(this);var f=(c=c||{}).fontSize||this.getFontSize(),g=c.font||this.getFont(),w=c.scaleFactor||this.internal.scaleFactor,p=0,v=0,b=0,A=this;if(!Array.isArray(d)&&typeof d!="string"){if(typeof d!="number")throw new Error("getTextDimensions expects text-parameter to be of type String or type Number or an Array of Strings.");d=String(d)}var L=c.maxWidth;L>0?typeof d=="string"?d=this.splitTextToSize(d,L):Object.prototype.toString.call(d)==="[object Array]"&&(d=d.reduce(function(S,k){return S.concat(A.splitTextToSize(k,L))},[])):d=Array.isArray(d)?d:[d];for(var _=0;_<d.length;_++)p<(b=this.getStringUnitWidth(d[_],{font:g})*f)&&(p=b);return p!==0&&(v=d.length),{w:p/=w,h:Math.max((v*f*this.getLineHeightFactor()-f*(this.getLineHeightFactor()-1))/w,0)}},t.cellAddPage=function(){r.call(this),this.addPage();var d=this.internal.__cell__.margins||e;return this.internal.__cell__.lastCell=new s(d.left,d.top,void 0,void 0),this.internal.__cell__.pages+=1,this};var o=t.cell=function(){var d;d=arguments[0]instanceof s?arguments[0]:new s(arguments[0],arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6]),r.call(this);var c=this.internal.__cell__.lastCell,f=this.internal.__cell__.padding,g=this.internal.__cell__.margins||e,w=this.internal.__cell__.tableHeaderRow,p=this.internal.__cell__.printHeaders;return c.lineNumber!==void 0&&(c.lineNumber===d.lineNumber?(d.x=(c.x||0)+(c.width||0),d.y=c.y||0):c.y+c.height+d.height+g.bottom>this.getPageHeight()?(this.cellAddPage(),d.y=g.top,p&&w&&(this.printHeaderRow(d.lineNumber,!0),d.y+=w[0].height)):d.y=c.y+c.height||d.y),d.text[0]!==void 0&&(this.rect(d.x,d.y,d.width,d.height,a===!0?"FD":void 0),d.align==="right"?this.text(d.text,d.x+d.width-f,d.y+f,{align:"right",baseline:"top"}):d.align==="center"?this.text(d.text,d.x+d.width/2,d.y+f,{align:"center",baseline:"top",maxWidth:d.width-f-f}):this.text(d.text,d.x+f,d.y+f,{align:"left",baseline:"top",maxWidth:d.width-f-f})),this.internal.__cell__.lastCell=d,this};t.table=function(d,c,f,g,w){if(r.call(this),!f)throw new Error("No data for PDF table.");var p,v,b,A,L=[],_=[],S=[],k={},$={},M=[],H=[],D=(w=w||{}).autoSize||!1,R=w.printHeaders!==!1,Y=w.css&&w.css["font-size"]!==void 0?16*w.css["font-size"]:w.fontSize||12,T=w.margins||Object.assign({width:this.getPageWidth()},e),j=typeof w.padding=="number"?w.padding:3,O=w.headerBackgroundColor||"#c8c8c8",q=w.headerTextColor||"#000";if(n.call(this),this.internal.__cell__.printHeaders=R,this.internal.__cell__.margins=T,this.internal.__cell__.table_font_size=Y,this.internal.__cell__.padding=j,this.internal.__cell__.headerBackgroundColor=O,this.internal.__cell__.headerTextColor=q,this.setFontSize(Y),g==null)_=L=Object.keys(f[0]),S=L.map(function(){return"left"});else if(Array.isArray(g)&&jt(g[0])==="object")for(L=g.map(function(ae){return ae.name}),_=g.map(function(ae){return ae.prompt||ae.name||""}),S=g.map(function(ae){return ae.align||"left"}),p=0;p<g.length;p+=1)$[g[p].name]=.7499990551181103*g[p].width;else Array.isArray(g)&&typeof g[0]=="string"&&(_=L=g,S=L.map(function(){return"left"}));if(D||Array.isArray(g)&&typeof g[0]=="string")for(p=0;p<L.length;p+=1){for(k[A=L[p]]=f.map(function(ae){return ae[A]}),this.setFont(void 0,"bold"),M.push(this.getTextDimensions(_[p],{fontSize:this.internal.__cell__.table_font_size,scaleFactor:this.internal.scaleFactor}).w),v=k[A],this.setFont(void 0,"normal"),b=0;b<v.length;b+=1)M.push(this.getTextDimensions(v[b],{fontSize:this.internal.__cell__.table_font_size,scaleFactor:this.internal.scaleFactor}).w);$[A]=Math.max.apply(null,M)+j+j,M=[]}if(R){var Z={};for(p=0;p<L.length;p+=1)Z[L[p]]={},Z[L[p]].text=_[p],Z[L[p]].align=S[p];var se=l.call(this,Z,$);H=L.map(function(ae){return new s(d,c,$[ae],se,Z[ae].text,void 0,Z[ae].align)}),this.setTableHeaderRow(H),this.printHeaderRow(1,!1)}var ce=g.reduce(function(ae,ne){return ae[ne.name]=ne.align,ae},{});for(p=0;p<f.length;p+=1){"rowStart"in w&&w.rowStart instanceof Function&&w.rowStart({row:p,data:f[p]},this);var Q=l.call(this,f[p],$);for(b=0;b<L.length;b+=1){var pe=f[p][L[b]];"cellStart"in w&&w.cellStart instanceof Function&&w.cellStart({row:p,col:b,data:pe},this),o.call(this,new s(d,c,$[L[b]],Q,pe,p+2,ce[L[b]]))}}return this.internal.__cell__.table_x=d,this.internal.__cell__.table_y=c,this};var l=function(d,c){var f=this.internal.__cell__.padding,g=this.internal.__cell__.table_font_size,w=this.internal.scaleFactor;return Object.keys(d).map(function(p){var v=d[p];return this.splitTextToSize(v.hasOwnProperty("text")?v.text:v,c[p]-f-f)},this).map(function(p){return this.getLineHeightFactor()*p.length*g/w+f+f},this).reduce(function(p,v){return Math.max(p,v)},0)};t.setTableHeaderRow=function(d){r.call(this),this.internal.__cell__.tableHeaderRow=d},t.printHeaderRow=function(d,c){if(r.call(this),!this.internal.__cell__.tableHeaderRow)throw new Error("Property tableHeaderRow does not exist.");var f;if(a=!0,typeof this.internal.__cell__.headerFunction=="function"){var g=this.internal.__cell__.headerFunction(this,this.internal.__cell__.pages);this.internal.__cell__.lastCell=new s(g[0],g[1],g[2],g[3],void 0,-1)}this.setFont(void 0,"bold");for(var w=[],p=0;p<this.internal.__cell__.tableHeaderRow.length;p+=1){f=this.internal.__cell__.tableHeaderRow[p].clone(),c&&(f.y=this.internal.__cell__.margins.top||0,w.push(f)),f.lineNumber=d;var v=this.getTextColor();this.setTextColor(this.internal.__cell__.headerTextColor),this.setFillColor(this.internal.__cell__.headerBackgroundColor),o.call(this,f),this.setTextColor(v)}w.length>0&&this.setTableHeaderRow(w),this.setFont(void 0,"normal"),a=!1}}(Be.API);var Nm={italic:["italic","oblique","normal"],oblique:["oblique","italic","normal"],normal:["normal","oblique","italic"]},$m=["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded"],Ed=Pm($m),Tm=[100,200,300,400,500,600,700,800,900],Uy=Pm(Tm);function od(t){var e=t.family.replace(/"|'/g,"").toLowerCase(),a=function(s){return Nm[s=s||"normal"]?s:"normal"}(t.style),r=function(s){return s?typeof s=="number"?s>=100&&s<=900&&s%100==0?s:400:/^\d00$/.test(s)?parseInt(s):s==="bold"?700:400:400}(t.weight),n=function(s){return typeof Ed[s=s||"normal"]=="number"?s:"normal"}(t.stretch);return{family:e,style:a,weight:r,stretch:n,src:t.src||[],ref:t.ref||{name:e,style:[n,a,r].join(" ")}}}function vp(t,e,a,r){var n;for(n=a;n>=0&&n<e.length;n+=r)if(t[e[n]])return t[e[n]];for(n=a;n>=0&&n<e.length;n-=r)if(t[e[n]])return t[e[n]]}var Hy={"sans-serif":"helvetica",fixed:"courier",monospace:"courier",terminal:"courier",cursive:"times",fantasy:"times",serif:"times"},wp={caption:"times",icon:"times",menu:"times","message-box":"times","small-caption":"times","status-bar":"times"};function kp(t){return[t.stretch,t.style,t.weight,t.family].join(" ")}function Sp(t){return t.trimLeft()}function Ky(t,e){for(var a=0;a<t.length;){if(t.charAt(a)===e)return[t.substring(0,a),t.substring(a+1)];a+=1}return null}function Gy(t){var e=t.match(/^(-[a-z_]|[a-z_])[a-z0-9_-]*/i);return e===null?null:[e[0],t.substring(e[0].length)]}var Ao,Lp,Ap,Ns,_o,_p,Pp,Np,ld=["times"];function $p(t,e,a,r,n){var s=4,o=Ep;switch(n){case Be.API.image_compression.FAST:s=1,o=Tp;break;case Be.API.image_compression.MEDIUM:s=6,o=jp;break;case Be.API.image_compression.SLOW:s=9,o=Cp}t=function(d,c,f,g){for(var w,p=d.length/c,v=new Uint8Array(d.length+p),b=[zy,Tp,Ep,jp,Cp],A=0;A<p;A+=1){var L=A*c,_=d.subarray(L,L+c);if(g)v.set(g(_,f,w),L+A);else{for(var S=b.length,k=[],$=0;$<S;$+=1)k[$]=b[$](_,f,w);var M=Vy(k.concat());v.set(k[M],L+A)}w=_}return v}(t,e,Math.ceil(a*r/8),o);var l=Ld(t,{level:s});return Be.API.__addimage__.arrayBufferToBinaryString(l)}function zy(t){var e=Array.apply([],t);return e.unshift(0),e}function Tp(t,e){var a=t.length,r=[];r[0]=1;for(var n=0;n<a;n+=1){var s=t[n-e]||0;r[n+1]=t[n]-s+256&255}return r}function Ep(t,e,a){var r=t.length,n=[];n[0]=2;for(var s=0;s<r;s+=1){var o=a&&a[s]||0;n[s+1]=t[s]-o+256&255}return n}function jp(t,e,a){var r=t.length,n=[];n[0]=3;for(var s=0;s<r;s+=1){var o=t[s-e]||0,l=a&&a[s]||0;n[s+1]=t[s]+256-(o+l>>>1)&255}return n}function Cp(t,e,a){var r=t.length,n=[];n[0]=4;for(var s=0;s<r;s+=1){var o=Wy(t[s-e]||0,a&&a[s]||0,a&&a[s-e]||0);n[s+1]=t[s]-o+256&255}return n}function Wy(t,e,a){if(t===e&&e===a)return t;var r=Math.abs(e-a),n=Math.abs(t-a),s=Math.abs(t+e-a-a);return r<=n&&r<=s?t:n<=s?e:a}function Vy(t){var e=t.map(function(a){return a.reduce(function(r,n){return r+Math.abs(n)},0)});return e.indexOf(Math.min.apply(null,e))}function dd(t,e,a){var r=e*a,n=Math.floor(r/8),s=16-(r-8*n+a),o=(1<<a)-1;return Em(t,n)>>s&o}function qp(t,e,a,r){var n=a*r,s=Math.floor(n/8),o=16-(n-8*s+r),l=(1<<r)-1,d=(e&l)<<o;(function(c,f,g){if(f+1<c.byteLength)c.setUint16(f,g,!1);else{var w=g>>8&255;c.setUint8(f,w)}})(t,s,Em(t,s)&~(l<<o)&65535|d)}function Em(t,e){return e+1<t.byteLength?t.getUint16(e,!1):t.getUint8(e)<<8}function Jy(t){var e=0;if(t[e++]!==71||t[e++]!==73||t[e++]!==70||t[e++]!==56||(t[e++]+1&253)!=56||t[e++]!==97)throw new Error("Invalid GIF 87a/89a header.");var a=t[e++]|t[e++]<<8,r=t[e++]|t[e++]<<8,n=t[e++],s=n>>7,o=1<<1+(7&n);t[e++],t[e++];var l=null,d=null;s&&(l=e,d=o,e+=3*o);var c=!0,f=[],g=0,w=null,p=0,v=null;for(this.width=a,this.height=r;c&&e<t.length;)switch(t[e++]){case 33:switch(t[e++]){case 255:if(t[e]!==11||t[e+1]==78&&t[e+2]==69&&t[e+3]==84&&t[e+4]==83&&t[e+5]==67&&t[e+6]==65&&t[e+7]==80&&t[e+8]==69&&t[e+9]==50&&t[e+10]==46&&t[e+11]==48&&t[e+12]==3&&t[e+13]==1&&t[e+16]==0)e+=14,v=t[e++]|t[e++]<<8,e++;else for(e+=12;;){if(!((T=t[e++])>=0))throw Error("Invalid block size");if(T===0)break;e+=T}break;case 249:if(t[e++]!==4||t[e+4]!==0)throw new Error("Invalid graphics extension block.");var b=t[e++];g=t[e++]|t[e++]<<8,w=t[e++],1&b||(w=null),p=b>>2&7,e++;break;case 254:for(;;){if(!((T=t[e++])>=0))throw Error("Invalid block size");if(T===0)break;e+=T}break;default:throw new Error("Unknown graphic control label: 0x"+t[e-1].toString(16))}break;case 44:var A=t[e++]|t[e++]<<8,L=t[e++]|t[e++]<<8,_=t[e++]|t[e++]<<8,S=t[e++]|t[e++]<<8,k=t[e++],$=k>>6&1,M=1<<1+(7&k),H=l,D=d,R=!1;k>>7&&(R=!0,H=e,D=M,e+=3*M);var Y=e;for(e++;;){var T;if(!((T=t[e++])>=0))throw Error("Invalid block size");if(T===0)break;e+=T}f.push({x:A,y:L,width:_,height:S,has_local_palette:R,palette_offset:H,palette_size:D,data_offset:Y,data_length:e-Y,transparent_index:w,interlaced:!!$,delay:g,disposal:p});break;case 59:c=!1;break;default:throw new Error("Unknown gif block: 0x"+t[e-1].toString(16))}this.numFrames=function(){return f.length},this.loopCount=function(){return v},this.frameInfo=function(j){if(j<0||j>=f.length)throw new Error("Frame index out of range.");return f[j]},this.decodeAndBlitFrameBGRA=function(j,O){var q=this.frameInfo(j),Z=q.width*q.height,se=new Uint8Array(Z);Ip(t,q.data_offset,se,Z);var ce=q.palette_offset,Q=q.transparent_index;Q===null&&(Q=256);var pe=q.width,ae=a-pe,ne=pe,y=4*(q.y*a+q.x),B=4*((q.y+q.height)*a+q.x),W=y,J=4*ae;q.interlaced===!0&&(J+=4*a*7);for(var V=8,re=0,fe=se.length;re<fe;++re){var me=se[re];if(ne===0&&(ne=pe,(W+=J)>=B&&(J=4*ae+4*a*(V-1),W=y+(pe+ae)*(V<<1),V>>=1)),me===Q)W+=4;else{var be=t[ce+3*me],Le=t[ce+3*me+1],$e=t[ce+3*me+2];O[W++]=$e,O[W++]=Le,O[W++]=be,O[W++]=255}--ne}},this.decodeAndBlitFrameRGBA=function(j,O){var q=this.frameInfo(j),Z=q.width*q.height,se=new Uint8Array(Z);Ip(t,q.data_offset,se,Z);var ce=q.palette_offset,Q=q.transparent_index;Q===null&&(Q=256);var pe=q.width,ae=a-pe,ne=pe,y=4*(q.y*a+q.x),B=4*((q.y+q.height)*a+q.x),W=y,J=4*ae;q.interlaced===!0&&(J+=4*a*7);for(var V=8,re=0,fe=se.length;re<fe;++re){var me=se[re];if(ne===0&&(ne=pe,(W+=J)>=B&&(J=4*ae+4*a*(V-1),W=y+(pe+ae)*(V<<1),V>>=1)),me===Q)W+=4;else{var be=t[ce+3*me],Le=t[ce+3*me+1],$e=t[ce+3*me+2];O[W++]=be,O[W++]=Le,O[W++]=$e,O[W++]=255}--ne}}}function Ip(t,e,a,r){for(var n=t[e++],s=1<<n,o=s+1,l=o+1,d=n+1,c=(1<<d)-1,f=0,g=0,w=0,p=t[e++],v=new Int32Array(4096),b=null;;){for(;f<16&&p!==0;)g|=t[e++]<<f,f+=8,p===1?p=t[e++]:--p;if(f<d)break;var A=g&c;if(g>>=d,f-=d,A!==s){if(A===o)break;for(var L=A<l?A:b,_=0,S=L;S>s;)S=v[S]>>8,++_;var k=S;if(w+_+(L!==A?1:0)>r)return void It.log("Warning, gif stream longer than expected.");a[w++]=k;var $=w+=_;for(L!==A&&(a[w++]=k),S=L;_--;)S=v[S],a[--$]=255&S,S>>=8;b!==null&&l<4096&&(v[l++]=b<<8|k,l>=c+1&&d<12&&(++d,c=c<<1|1)),b=A}else l=o+1,c=(1<<(d=n+1))-1,b=null}return w!==r&&It.log("Warning, gif stream shorter than expected."),a}/**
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
*/function cd(t){var e,a,r,n,s,o=Math.floor,l=new Array(64),d=new Array(64),c=new Array(64),f=new Array(64),g=new Array(65535),w=new Array(65535),p=new Array(64),v=new Array(64),b=[],A=0,L=7,_=new Array(64),S=new Array(64),k=new Array(64),$=new Array(256),M=new Array(2048),H=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],D=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],R=[0,1,2,3,4,5,6,7,8,9,10,11],Y=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],T=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],j=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],q=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],Z=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function se(y,B){for(var W=0,J=0,V=new Array,re=1;re<=16;re++){for(var fe=1;fe<=y[re];fe++)V[B[J]]=[],V[B[J]][0]=W,V[B[J]][1]=re,J++,W++;W*=2}return V}function ce(y){for(var B=y[0],W=y[1]-1;W>=0;)B&1<<W&&(A|=1<<L),W--,--L<0&&(A==255?(Q(255),Q(0)):Q(A),L=7,A=0)}function Q(y){b.push(y)}function pe(y){Q(y>>8&255),Q(255&y)}function ae(y,B,W,J,V){for(var re,fe=V[0],me=V[240],be=function(Se,Ve){var je,ze,Ke,At,ht,rt,bt,gt,De,it,Oe=0;for(De=0;De<8;++De){je=Se[Oe],ze=Se[Oe+1],Ke=Se[Oe+2],At=Se[Oe+3],ht=Se[Oe+4],rt=Se[Oe+5],bt=Se[Oe+6];var Yt=je+(gt=Se[Oe+7]),vt=je-gt,ut=ze+bt,pt=ze-bt,Ot=Ke+rt,Ge=Ke-rt,Mt=At+ht,Ze=At-ht,nt=Yt+Mt,Ut=Yt-Mt,ft=ut+Ot,Je=ut-Ot;Se[Oe]=nt+ft,Se[Oe+4]=nt-ft;var _t=.707106781*(Je+Ut);Se[Oe+2]=Ut+_t,Se[Oe+6]=Ut-_t;var In=.382683433*((nt=Ze+Ge)-(Je=pt+vt)),ka=.5411961*nt+In,Or=1.306562965*Je+In,Lr=.707106781*(ft=Ge+pt),Ye=vt+Lr,Ur=vt-Lr;Se[Oe+5]=Ur+ka,Se[Oe+3]=Ur-ka,Se[Oe+1]=Ye+Or,Se[Oe+7]=Ye-Or,Oe+=8}for(Oe=0,De=0;De<8;++De){je=Se[Oe],ze=Se[Oe+8],Ke=Se[Oe+16],At=Se[Oe+24],ht=Se[Oe+32],rt=Se[Oe+40],bt=Se[Oe+48];var Hr=je+(gt=Se[Oe+56]),Za=je-gt,Qa=ze+bt,Gt=ze-bt,ma=Ke+rt,ga=Ke-rt,Mn=At+ht,fn=At-ht,ur=Hr+Mn,Ar=Hr-Mn,pr=Qa+ma,fr=Qa-ma;Se[Oe]=ur+pr,Se[Oe+32]=ur-pr;var er=.707106781*(fr+Ar);Se[Oe+16]=Ar+er,Se[Oe+48]=Ar-er;var Dn=.382683433*((ur=fn+ga)-(fr=Gt+Za)),_r=.5411961*ur+Dn,Fn=1.306562965*fr+Dn,ps=.707106781*(pr=ga+Gt),fs=Za+ps,ms=Za-ps;Se[Oe+40]=ms+_r,Se[Oe+24]=ms-_r,Se[Oe+8]=fs+Fn,Se[Oe+56]=fs-Fn,Oe++}for(De=0;De<64;++De)it=Se[De]*Ve[De],p[De]=it>0?it+.5|0:it-.5|0;return p}(y,B),Le=0;Le<64;++Le)v[H[Le]]=be[Le];var $e=v[0]-W;W=v[0],$e==0?ce(J[0]):(ce(J[w[re=32767+$e]]),ce(g[re]));for(var Ne=63;Ne>0&&v[Ne]==0;)Ne--;if(Ne==0)return ce(fe),W;for(var He,U=1;U<=Ne;){for(var Pe=U;v[U]==0&&U<=Ne;)++U;var ct=U-Pe;if(ct>=16){He=ct>>4;for(var We=1;We<=He;++We)ce(me);ct&=15}re=32767+v[U],ce(V[(ct<<4)+w[re]]),ce(g[re]),U++}return Ne!=63&&ce(fe),W}function ne(y){y=Math.min(Math.max(y,1),100),s!=y&&(function(B){for(var W=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],J=0;J<64;J++){var V=o((W[J]*B+50)/100);V=Math.min(Math.max(V,1),255),l[H[J]]=V}for(var re=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],fe=0;fe<64;fe++){var me=o((re[fe]*B+50)/100);me=Math.min(Math.max(me,1),255),d[H[fe]]=me}for(var be=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],Le=0,$e=0;$e<8;$e++)for(var Ne=0;Ne<8;Ne++)c[Le]=1/(l[H[Le]]*be[$e]*be[Ne]*8),f[Le]=1/(d[H[Le]]*be[$e]*be[Ne]*8),Le++}(y<50?Math.floor(5e3/y):Math.floor(200-2*y)),s=y)}this.encode=function(y,B){B&&ne(B),b=new Array,A=0,L=7,pe(65496),pe(65504),pe(16),Q(74),Q(70),Q(73),Q(70),Q(0),Q(1),Q(1),Q(0),pe(1),pe(1),Q(0),Q(0),function(){pe(65499),pe(132),Q(0);for(var ze=0;ze<64;ze++)Q(l[ze]);Q(1);for(var Ke=0;Ke<64;Ke++)Q(d[Ke])}(),function(ze,Ke){pe(65472),pe(17),Q(8),pe(Ke),pe(ze),Q(3),Q(1),Q(17),Q(0),Q(2),Q(17),Q(1),Q(3),Q(17),Q(1)}(y.width,y.height),function(){pe(65476),pe(418),Q(0);for(var ze=0;ze<16;ze++)Q(D[ze+1]);for(var Ke=0;Ke<=11;Ke++)Q(R[Ke]);Q(16);for(var At=0;At<16;At++)Q(Y[At+1]);for(var ht=0;ht<=161;ht++)Q(T[ht]);Q(1);for(var rt=0;rt<16;rt++)Q(j[rt+1]);for(var bt=0;bt<=11;bt++)Q(O[bt]);Q(17);for(var gt=0;gt<16;gt++)Q(q[gt+1]);for(var De=0;De<=161;De++)Q(Z[De])}(),pe(65498),pe(12),Q(3),Q(1),Q(0),Q(2),Q(17),Q(3),Q(17),Q(0),Q(63),Q(0);var W=0,J=0,V=0;A=0,L=7,this.encode.displayName="_encode_";for(var re,fe,me,be,Le,$e,Ne,He,U,Pe=y.data,ct=y.width,We=y.height,Se=4*ct,Ve=0;Ve<We;){for(re=0;re<Se;){for(Le=Se*Ve+re,Ne=-1,He=0,U=0;U<64;U++)$e=Le+(He=U>>3)*Se+(Ne=4*(7&U)),Ve+He>=We&&($e-=Se*(Ve+1+He-We)),re+Ne>=Se&&($e-=re+Ne-Se+4),fe=Pe[$e++],me=Pe[$e++],be=Pe[$e++],_[U]=(M[fe]+M[me+256|0]+M[be+512|0]>>16)-128,S[U]=(M[fe+768|0]+M[me+1024|0]+M[be+1280|0]>>16)-128,k[U]=(M[fe+1280|0]+M[me+1536|0]+M[be+1792|0]>>16)-128;W=ae(_,c,W,e,r),J=ae(S,f,J,a,n),V=ae(k,f,V,a,n),re+=32}Ve+=8}if(L>=0){var je=[];je[1]=L+1,je[0]=(1<<L+1)-1,ce(je)}return pe(65497),new Uint8Array(b)},t=t||50,function(){for(var y=String.fromCharCode,B=0;B<256;B++)$[B]=y(B)}(),e=se(D,R),a=se(j,O),r=se(Y,T),n=se(q,Z),function(){for(var y=1,B=2,W=1;W<=15;W++){for(var J=y;J<B;J++)w[32767+J]=W,g[32767+J]=[],g[32767+J][1]=W,g[32767+J][0]=J;for(var V=-(B-1);V<=-y;V++)w[32767+V]=W,g[32767+V]=[],g[32767+V][1]=W,g[32767+V][0]=B-1+V;y<<=1,B<<=1}}(),function(){for(var y=0;y<256;y++)M[y]=19595*y,M[y+256|0]=38470*y,M[y+512|0]=7471*y+32768,M[y+768|0]=-11059*y,M[y+1024|0]=-21709*y,M[y+1280|0]=32768*y+8421375,M[y+1536|0]=-27439*y,M[y+1792|0]=-5329*y}(),ne(t)}/**
 * @license
 * Copyright (c) 2017 Aras Abbasi
 *
 * Licensed under the MIT License.
 * http://opensource.org/licenses/mit-license
 */function yr(t,e){if(this.pos=0,this.buffer=t,this.datav=new DataView(t.buffer),this.is_with_alpha=!!e,this.bottom_up=!0,this.flag=String.fromCharCode(this.buffer[0])+String.fromCharCode(this.buffer[1]),this.pos+=2,["BM","BA","CI","CP","IC","PT"].indexOf(this.flag)===-1)throw new Error("Invalid BMP File");this.parseHeader(),this.parseBGR()}function Mp(t){function e(R){if(!R)throw Error("assert :P")}function a(R,Y,T){for(var j=0;4>j;j++)if(R[Y+j]!=T.charCodeAt(j))return!0;return!1}function r(R,Y,T,j,O){for(var q=0;q<O;q++)R[Y+q]=T[j+q]}function n(R,Y,T,j){for(var O=0;O<j;O++)R[Y+O]=T}function s(R){return new Int32Array(R)}function o(R,Y){for(var T=[],j=0;j<R;j++)T.push(new Y);return T}function l(R,Y){var T=[];return function j(O,q,Z){for(var se=Z[q],ce=0;ce<se&&(O.push(Z.length>q+1?[]:new Y),!(Z.length<q+1));ce++)j(O[ce],q+1,Z)}(T,0,R),T}var d=function(){var R=this;function Y(i,u){for(var h=1<<u-1>>>0;i&h;)h>>>=1;return h?(i&h-1)+h:i}function T(i,u,h,x,N){e(!(x%h));do i[u+(x-=h)]=N;while(0<x)}function j(i,u,h,x,N){if(e(2328>=N),512>=N)var E=s(512);else if((E=s(N))==null)return 0;return function(C,I,F,K,ee,de){var G,te,oe=I,he=1<<F,le=s(16),xe=s(16);for(e(ee!=0),e(K!=null),e(C!=null),e(0<F),te=0;te<ee;++te){if(15<K[te])return 0;++le[K[te]]}if(le[0]==ee)return 0;for(xe[1]=0,G=1;15>G;++G){if(le[G]>1<<G)return 0;xe[G+1]=xe[G]+le[G]}for(te=0;te<ee;++te)G=K[te],0<K[te]&&(de[xe[G]++]=te);if(xe[15]==1)return(K=new O).g=0,K.value=de[0],T(C,oe,1,he,K),he;var ve,Ae=-1,ke=he-1,Re=0,Ee=1,lt=1,Ie=1<<F;for(te=0,G=1,ee=2;G<=F;++G,ee<<=1){if(Ee+=lt<<=1,0>(lt-=le[G]))return 0;for(;0<le[G];--le[G])(K=new O).g=G,K.value=de[te++],T(C,oe+Re,ee,Ie,K),Re=Y(Re,G)}for(G=F+1,ee=2;15>=G;++G,ee<<=1){if(Ee+=lt<<=1,0>(lt-=le[G]))return 0;for(;0<le[G];--le[G]){if(K=new O,(Re&ke)!=Ae){for(oe+=Ie,ve=1<<(Ae=G)-F;15>Ae&&!(0>=(ve-=le[Ae]));)++Ae,ve<<=1;he+=Ie=1<<(ve=Ae-F),C[I+(Ae=Re&ke)].g=ve+F,C[I+Ae].value=oe-I-Ae}K.g=G-F,K.value=de[te++],T(C,oe+(Re>>F),ee,Ie,K),Re=Y(Re,G)}}return Ee!=2*xe[15]-1?0:he}(i,u,h,x,N,E)}function O(){this.value=this.g=0}function q(){this.value=this.g=0}function Z(){this.G=o(5,O),this.H=s(5),this.jc=this.Qb=this.qb=this.nd=0,this.pd=o(Jn,q)}function se(i,u,h,x){e(i!=null),e(u!=null),e(2147483648>x),i.Ca=254,i.I=0,i.b=-8,i.Ka=0,i.oa=u,i.pa=h,i.Jd=u,i.Yc=h+x,i.Zc=4<=x?h+x-4+1:h,fe(i)}function ce(i,u){for(var h=0;0<u--;)h|=be(i,128)<<u;return h}function Q(i,u){var h=ce(i,u);return me(i)?-h:h}function pe(i,u,h,x){var N,E=0;for(e(i!=null),e(u!=null),e(4294967288>x),i.Sb=x,i.Ra=0,i.u=0,i.h=0,4<x&&(x=4),N=0;N<x;++N)E+=u[h+N]<<8*N;i.Ra=E,i.bb=x,i.oa=u,i.pa=h}function ae(i){for(;8<=i.u&&i.bb<i.Sb;)i.Ra>>>=8,i.Ra+=i.oa[i.pa+i.bb]<<bn-8>>>0,++i.bb,i.u-=8;J(i)&&(i.h=1,i.u=0)}function ne(i,u){if(e(0<=u),!i.h&&u<=Ba){var h=W(i)&Ra[u];return i.u+=u,ae(i),h}return i.h=1,i.u=0}function y(){this.b=this.Ca=this.I=0,this.oa=[],this.pa=0,this.Jd=[],this.Yc=0,this.Zc=[],this.Ka=0}function B(){this.Ra=0,this.oa=[],this.h=this.u=this.bb=this.Sb=this.pa=0}function W(i){return i.Ra>>>(i.u&bn-1)>>>0}function J(i){return e(i.bb<=i.Sb),i.h||i.bb==i.Sb&&i.u>bn}function V(i,u){i.u=u,i.h=J(i)}function re(i){i.u>=en&&(e(i.u>=en),ae(i))}function fe(i){e(i!=null&&i.oa!=null),i.pa<i.Zc?(i.I=(i.oa[i.pa++]|i.I<<8)>>>0,i.b+=8):(e(i!=null&&i.oa!=null),i.pa<i.Yc?(i.b+=8,i.I=i.oa[i.pa++]|i.I<<8):i.Ka?i.b=0:(i.I<<=8,i.b+=8,i.Ka=1))}function me(i){return ce(i,1)}function be(i,u){var h=i.Ca;0>i.b&&fe(i);var x=i.b,N=h*u>>>8,E=(i.I>>>x>N)+0;for(E?(h-=N,i.I-=N+1<<x>>>0):h=N+1,x=h,N=0;256<=x;)N+=8,x>>=8;return x=7^N+xn[x],i.b-=x,i.Ca=(h<<x)-1,E}function Le(i,u,h){i[u+0]=h>>24&255,i[u+1]=h>>16&255,i[u+2]=h>>8&255,i[u+3]=255&h}function $e(i,u){return i[u+0]|i[u+1]<<8}function Ne(i,u){return $e(i,u)|i[u+2]<<16}function He(i,u){return $e(i,u)|$e(i,u+2)<<16}function U(i,u){var h=1<<u;return e(i!=null),e(0<u),i.X=s(h),i.X==null?0:(i.Mb=32-u,i.Xa=u,1)}function Pe(i,u){e(i!=null),e(u!=null),e(i.Xa==u.Xa),r(u.X,0,i.X,0,1<<u.Xa)}function ct(){this.X=[],this.Xa=this.Mb=0}function We(i,u,h,x){e(h!=null),e(x!=null);var N=h[0],E=x[0];return N==0&&(N=(i*E+u/2)/u),E==0&&(E=(u*N+i/2)/i),0>=N||0>=E?0:(h[0]=N,x[0]=E,1)}function Se(i,u){return i+(1<<u)-1>>>u}function Ve(i,u){return((4278255360&i)+(4278255360&u)>>>0&4278255360)+((16711935&i)+(16711935&u)>>>0&16711935)>>>0}function je(i,u){R[u]=function(h,x,N,E,C,I,F){var K;for(K=0;K<C;++K){var ee=R[i](I[F+K-1],N,E+K);I[F+K]=Ve(h[x+K],ee)}}}function ze(){this.ud=this.hd=this.jd=0}function Ke(i,u){return((4278124286&(i^u))>>>1)+(i&u)>>>0}function At(i){return 0<=i&&256>i?i:0>i?0:255<i?255:void 0}function ht(i,u){return At(i+(i-u+.5>>1))}function rt(i,u,h){return Math.abs(u-h)-Math.abs(i-h)}function bt(i,u,h,x,N,E,C){for(x=E[C-1],h=0;h<N;++h)E[C+h]=x=Ve(i[u+h],x)}function gt(i,u,h,x,N){var E;for(E=0;E<h;++E){var C=i[u+E],I=C>>8&255,F=16711935&(F=(F=16711935&C)+((I<<16)+I));x[N+E]=(4278255360&C)+F>>>0}}function De(i,u){u.jd=255&i,u.hd=i>>8&255,u.ud=i>>16&255}function it(i,u,h,x,N,E){var C;for(C=0;C<x;++C){var I=u[h+C],F=I>>>8,K=I,ee=255&(ee=(ee=I>>>16)+((i.jd<<24>>24)*(F<<24>>24)>>>5));K=255&(K=(K+=(i.hd<<24>>24)*(F<<24>>24)>>>5)+((i.ud<<24>>24)*(ee<<24>>24)>>>5)),N[E+C]=(4278255360&I)+(ee<<16)+K}}function Oe(i,u,h,x,N){R[u]=function(E,C,I,F,K,ee,de,G,te){for(F=de;F<G;++F)for(de=0;de<te;++de)K[ee++]=N(I[x(E[C++])])},R[i]=function(E,C,I,F,K,ee,de){var G=8>>E.b,te=E.Ea,oe=E.K[0],he=E.w;if(8>G)for(E=(1<<E.b)-1,he=(1<<G)-1;C<I;++C){var le,xe=0;for(le=0;le<te;++le)le&E||(xe=x(F[K++])),ee[de++]=N(oe[xe&he]),xe>>=G}else R["VP8LMapColor"+h](F,K,oe,he,ee,de,C,I,te)}}function Yt(i,u,h,x,N){for(h=u+h;u<h;){var E=i[u++];x[N++]=E>>16&255,x[N++]=E>>8&255,x[N++]=255&E}}function vt(i,u,h,x,N){for(h=u+h;u<h;){var E=i[u++];x[N++]=E>>16&255,x[N++]=E>>8&255,x[N++]=255&E,x[N++]=E>>24&255}}function ut(i,u,h,x,N){for(h=u+h;u<h;){var E=(C=i[u++])>>16&240|C>>12&15,C=240&C|C>>28&15;x[N++]=E,x[N++]=C}}function pt(i,u,h,x,N){for(h=u+h;u<h;){var E=(C=i[u++])>>16&248|C>>13&7,C=C>>5&224|C>>3&31;x[N++]=E,x[N++]=C}}function Ot(i,u,h,x,N){for(h=u+h;u<h;){var E=i[u++];x[N++]=255&E,x[N++]=E>>8&255,x[N++]=E>>16&255}}function Ge(i,u,h,x,N,E){if(E==0)for(h=u+h;u<h;)Le(x,((E=i[u++])[0]>>24|E[1]>>8&65280|E[2]<<8&16711680|E[3]<<24)>>>0),N+=32;else r(x,N,i,u,h)}function Mt(i,u){R[u][0]=R[i+"0"],R[u][1]=R[i+"1"],R[u][2]=R[i+"2"],R[u][3]=R[i+"3"],R[u][4]=R[i+"4"],R[u][5]=R[i+"5"],R[u][6]=R[i+"6"],R[u][7]=R[i+"7"],R[u][8]=R[i+"8"],R[u][9]=R[i+"9"],R[u][10]=R[i+"10"],R[u][11]=R[i+"11"],R[u][12]=R[i+"12"],R[u][13]=R[i+"13"],R[u][14]=R[i+"0"],R[u][15]=R[i+"0"]}function Ze(i){return i==bl||i==xl||i==to||i==yl}function nt(){this.eb=[],this.size=this.A=this.fb=0}function Ut(){this.y=[],this.f=[],this.ea=[],this.F=[],this.Tc=this.Ed=this.Cd=this.Fd=this.lb=this.Db=this.Ab=this.fa=this.J=this.W=this.N=this.O=0}function ft(){this.Rd=this.height=this.width=this.S=0,this.f={},this.f.RGBA=new nt,this.f.kb=new Ut,this.sd=null}function Je(){this.width=[0],this.height=[0],this.Pd=[0],this.Qd=[0],this.format=[0]}function _t(){this.Id=this.fd=this.Md=this.hb=this.ib=this.da=this.bd=this.cd=this.j=this.v=this.Da=this.Sd=this.ob=0}function In(i){return alert("todo:WebPSamplerProcessPlane"),i.T}function ka(i,u){var h=i.T,x=u.ba.f.RGBA,N=x.eb,E=x.fb+i.ka*x.A,C=ir[u.ba.S],I=i.y,F=i.O,K=i.f,ee=i.N,de=i.ea,G=i.W,te=u.cc,oe=u.dc,he=u.Mc,le=u.Nc,xe=i.ka,ve=i.ka+i.T,Ae=i.U,ke=Ae+1>>1;for(xe==0?C(I,F,null,null,K,ee,de,G,K,ee,de,G,N,E,null,null,Ae):(C(u.ec,u.fc,I,F,te,oe,he,le,K,ee,de,G,N,E-x.A,N,E,Ae),++h);xe+2<ve;xe+=2)te=K,oe=ee,he=de,le=G,ee+=i.Rc,G+=i.Rc,E+=2*x.A,C(I,(F+=2*i.fa)-i.fa,I,F,te,oe,he,le,K,ee,de,G,N,E-x.A,N,E,Ae);return F+=i.fa,i.j+ve<i.o?(r(u.ec,u.fc,I,F,Ae),r(u.cc,u.dc,K,ee,ke),r(u.Mc,u.Nc,de,G,ke),h--):1&ve||C(I,F,null,null,K,ee,de,G,K,ee,de,G,N,E+x.A,null,null,Ae),h}function Or(i,u,h){var x=i.F,N=[i.J];if(x!=null){var E=i.U,C=u.ba.S,I=C==eo||C==to;u=u.ba.f.RGBA;var F=[0],K=i.ka;F[0]=i.T,i.Kb&&(K==0?--F[0]:(--K,N[0]-=i.width),i.j+i.ka+i.T==i.o&&(F[0]=i.o-i.j-K));var ee=u.eb;K=u.fb+K*u.A,i=uc(x,N[0],i.width,E,F,ee,K+(I?0:3),u.A),e(h==F),i&&Ze(C)&&oi(ee,K,I,E,F,u.A)}return 0}function Lr(i){var u=i.ma,h=u.ba.S,x=11>h,N=h==Zi||h==Qi||h==eo||h==gl||h==12||Ze(h);if(u.memory=null,u.Ib=null,u.Jb=null,u.Nd=null,!Qs(u.Oa,i,N?11:12))return 0;if(N&&Ze(h)&&Ys(),i.da)alert("todo:use_scaling");else{if(x){if(u.Ib=In,i.Kb){if(h=i.U+1>>1,u.memory=s(i.U+2*h),u.memory==null)return 0;u.ec=u.memory,u.fc=0,u.cc=u.ec,u.dc=u.fc+i.U,u.Mc=u.cc,u.Nc=u.dc+h,u.Ib=ka,Ys()}}else alert("todo:EmitYUV");N&&(u.Jb=Or,x&&hr())}if(x&&!Pc){for(i=0;256>i;++i)th[i]=89858*(i-128)+ro>>ao,nh[i]=-22014*(i-128)+ro,rh[i]=-45773*(i-128),ah[i]=113618*(i-128)+ro>>ao;for(i=di;i<kl;++i)u=76283*(i-16)+ro>>ao,sh[i-di]=Pr(u,255),ih[i-di]=Pr(u+8>>4,15);Pc=1}return 1}function Ye(i){var u=i.ma,h=i.U,x=i.T;return e(!(1&i.ka)),0>=h||0>=x?0:(h=u.Ib(i,u),u.Jb!=null&&u.Jb(i,u,h),u.Dc+=h,1)}function Ur(i){i.ma.memory=null}function Hr(i,u,h,x){return ne(i,8)!=47?0:(u[0]=ne(i,14)+1,h[0]=ne(i,14)+1,x[0]=ne(i,1),ne(i,3)!=0?0:!i.h)}function Za(i,u){if(4>i)return i+1;var h=i-2>>1;return(2+(1&i)<<h)+ne(u,h)+1}function Qa(i,u){return 120<u?u-120:1<=(h=((h=Om[u-1])>>4)*i+(8-(15&h)))?h:1;var h}function Gt(i,u,h){var x=W(h),N=i[u+=255&x].g-8;return 0<N&&(V(h,h.u+8),x=W(h),u+=i[u].value,u+=x&(1<<N)-1),V(h,h.u+i[u].g),i[u].value}function ma(i,u,h){return h.g+=i.g,h.value+=i.value<<u>>>0,e(8>=h.g),i.g}function ga(i,u,h){var x=i.xc;return e((u=x==0?0:i.vc[i.md*(h>>x)+(u>>x)])<i.Wb),i.Ya[u]}function Mn(i,u,h,x){var N=i.ab,E=i.c*u,C=i.C;u=C+u;var I=h,F=x;for(x=i.Ta,h=i.Ua;0<N--;){var K=i.gc[N],ee=C,de=u,G=I,te=F,oe=(F=x,I=h,K.Ea);switch(e(ee<de),e(de<=K.nc),K.hc){case 2:Xt(G,te,(de-ee)*oe,F,I);break;case 0:var he=ee,le=de,xe=F,ve=I,Ae=(Ie=K).Ea;he==0&&(ti(G,te,null,null,1,xe,ve),bt(G,te+1,0,0,Ae-1,xe,ve+1),te+=Ae,ve+=Ae,++he);for(var ke=1<<Ie.b,Re=ke-1,Ee=Se(Ae,Ie.b),lt=Ie.K,Ie=Ie.w+(he>>Ie.b)*Ee;he<le;){var xt=lt,ua=Ie,dt=1;for(ks(G,te,xe,ve-Ae,1,xe,ve);dt<Ae;){var Me=(dt&~Re)+ke;Me>Ae&&(Me=Ae),(0,ri[xt[ua++]>>8&15])(G,te+ +dt,xe,ve+dt-Ae,Me-dt,xe,ve+dt),dt=Me}te+=Ae,ve+=Ae,++he&Re||(Ie+=Ee)}de!=K.nc&&r(F,I-oe,F,I+(de-ee-1)*oe,oe);break;case 1:for(oe=G,le=te,Ae=(G=K.Ea)-(ve=G&~(xe=(te=1<<K.b)-1)),he=Se(G,K.b),ke=K.K,K=K.w+(ee>>K.b)*he;ee<de;){for(Re=ke,Ee=K,lt=new ze,Ie=le+ve,xt=le+G;le<Ie;)De(Re[Ee++],lt),ni(lt,oe,le,te,F,I),le+=te,I+=te;le<xt&&(De(Re[Ee++],lt),ni(lt,oe,le,Ae,F,I),le+=Ae,I+=Ae),++ee&xe||(K+=he)}break;case 3:if(G==F&&te==I&&0<K.b){for(le=F,G=oe=I+(de-ee)*oe-(ve=(de-ee)*Se(K.Ea,K.b)),te=F,xe=I,he=[],ve=(Ae=ve)-1;0<=ve;--ve)he[ve]=te[xe+ve];for(ve=Ae-1;0<=ve;--ve)le[G+ve]=he[ve];Vi(K,ee,de,F,oe,F,I)}else Vi(K,ee,de,G,te,F,I)}I=x,F=h}F!=h&&r(x,h,I,F,E)}function fn(i,u){var h=i.V,x=i.Ba+i.c*i.C,N=u-i.C;if(e(u<=i.l.o),e(16>=N),0<N){var E=i.l,C=i.Ta,I=i.Ua,F=E.width;if(Mn(i,N,h,x),N=I=[I],e((h=i.C)<(x=u)),e(E.v<E.va),x>E.o&&(x=E.o),h<E.j){var K=E.j-h;h=E.j,N[0]+=K*F}if(h>=x?h=0:(N[0]+=4*E.v,E.ka=h-E.j,E.U=E.va-E.v,E.T=x-h,h=1),h){if(I=I[0],11>(h=i.ca).S){var ee=h.f.RGBA,de=(x=h.S,N=E.U,E=E.T,K=ee.eb,ee.A),G=E;for(ee=ee.fb+i.Ma*ee.A;0<G--;){var te=C,oe=I,he=N,le=K,xe=ee;switch(x){case Xi:si(te,oe,he,le,xe);break;case Zi:yn(te,oe,he,le,xe);break;case bl:yn(te,oe,he,le,xe),oi(le,xe,0,he,1,0);break;case xc:Yn(te,oe,he,le,xe);break;case Qi:Ge(te,oe,he,le,xe,1);break;case xl:Ge(te,oe,he,le,xe,1),oi(le,xe,0,he,1,0);break;case eo:Ge(te,oe,he,le,xe,0);break;case to:Ge(te,oe,he,le,xe,0),oi(le,xe,1,he,1,0);break;case gl:vn(te,oe,he,le,xe);break;case yl:vn(te,oe,he,le,xe),cc(le,xe,he,1,0);break;case yc:wn(te,oe,he,le,xe);break;default:e(0)}I+=F,ee+=de}i.Ma+=E}else alert("todo:EmitRescaledRowsYUVA");e(i.Ma<=h.height)}}i.C=u,e(i.C<=i.i)}function ur(i){var u;if(0<i.ua)return 0;for(u=0;u<i.Wb;++u){var h=i.Ya[u].G,x=i.Ya[u].H;if(0<h[1][x[1]+0].g||0<h[2][x[2]+0].g||0<h[3][x[3]+0].g)return 0}return 1}function Ar(i,u,h,x,N,E){if(i.Z!=0){var C=i.qd,I=i.rd;for(e(Ln[i.Z]!=null);u<h;++u)Ln[i.Z](C,I,x,N,x,N,E),C=x,I=N,N+=E;i.qd=C,i.rd=I}}function pr(i,u){var h=i.l.ma,x=h.Z==0||h.Z==1?i.l.j:i.C;if(x=i.C<x?x:i.C,e(u<=i.l.o),u>x){var N=i.l.width,E=h.ca,C=h.tb+N*x,I=i.V,F=i.Ba+i.c*x,K=i.gc;e(i.ab==1),e(K[0].hc==3),Er(K[0],x,u,I,F,E,C),Ar(h,x,u,E,C,N)}i.C=i.Ma=u}function fr(i,u,h,x,N,E,C){var I=i.$/x,F=i.$%x,K=i.m,ee=i.s,de=h+i.$,G=de;N=h+x*N;var te=h+x*E,oe=280+ee.ua,he=i.Pb?I:16777216,le=0<ee.ua?ee.Wa:null,xe=ee.wc,ve=de<te?ga(ee,F,I):null;e(i.C<E),e(te<=N);var Ae=!1;e:for(;;){for(;Ae||de<te;){var ke=0;if(I>=he){var Re=de-h;e((he=i).Pb),he.wd=he.m,he.xd=Re,0<he.s.ua&&Pe(he.s.Wa,he.s.vb),he=I+Hm}if(F&xe||(ve=ga(ee,F,I)),e(ve!=null),ve.Qb&&(u[de]=ve.qb,Ae=!0),!Ae)if(re(K),ve.jc){ke=K,Re=u;var Ee=de,lt=ve.pd[W(ke)&Jn-1];e(ve.jc),256>lt.g?(V(ke,ke.u+lt.g),Re[Ee]=lt.value,ke=0):(V(ke,ke.u+lt.g-256),e(256<=lt.value),ke=lt.value),ke==0&&(Ae=!0)}else ke=Gt(ve.G[0],ve.H[0],K);if(K.h)break;if(Ae||256>ke){if(!Ae)if(ve.nd)u[de]=(ve.qb|ke<<8)>>>0;else{if(re(K),Ae=Gt(ve.G[1],ve.H[1],K),re(K),Re=Gt(ve.G[2],ve.H[2],K),Ee=Gt(ve.G[3],ve.H[3],K),K.h)break;u[de]=(Ee<<24|Ae<<16|ke<<8|Re)>>>0}if(Ae=!1,++de,++F>=x&&(F=0,++I,C!=null&&I<=E&&!(I%16)&&C(i,I),le!=null))for(;G<de;)ke=u[G++],le.X[(506832829*ke&4294967295)>>>le.Mb]=ke}else if(280>ke){if(ke=Za(ke-256,K),Re=Gt(ve.G[4],ve.H[4],K),re(K),Re=Qa(x,Re=Za(Re,K)),K.h)break;if(de-h<Re||N-de<ke)break e;for(Ee=0;Ee<ke;++Ee)u[de+Ee]=u[de+Ee-Re];for(de+=ke,F+=ke;F>=x;)F-=x,++I,C!=null&&I<=E&&!(I%16)&&C(i,I);if(e(de<=N),F&xe&&(ve=ga(ee,F,I)),le!=null)for(;G<de;)ke=u[G++],le.X[(506832829*ke&4294967295)>>>le.Mb]=ke}else{if(!(ke<oe))break e;for(Ae=ke-280,e(le!=null);G<de;)ke=u[G++],le.X[(506832829*ke&4294967295)>>>le.Mb]=ke;ke=de,e(!(Ae>>>(Re=le).Xa)),u[ke]=Re.X[Ae],Ae=!0}Ae||e(K.h==J(K))}if(i.Pb&&K.h&&de<N)e(i.m.h),i.a=5,i.m=i.wd,i.$=i.xd,0<i.s.ua&&Pe(i.s.vb,i.s.Wa);else{if(K.h)break e;C!=null&&C(i,I>E?E:I),i.a=0,i.$=de-h}return 1}return i.a=3,0}function er(i){e(i!=null),i.vc=null,i.yc=null,i.Ya=null;var u=i.Wa;u!=null&&(u.X=null),i.vb=null,e(i!=null)}function Dn(){var i=new et;return i==null?null:(i.a=0,i.xb=kc,Mt("Predictor","VP8LPredictors"),Mt("Predictor","VP8LPredictors_C"),Mt("PredictorAdd","VP8LPredictorsAdd"),Mt("PredictorAdd","VP8LPredictorsAdd_C"),Xt=gt,ni=it,si=Yt,yn=vt,vn=ut,wn=pt,Yn=Ot,R.VP8LMapColor32b=Tr,R.VP8LMapColor8b=ai,i)}function _r(i,u,h,x,N){var E=1,C=[i],I=[u],F=x.m,K=x.s,ee=null,de=0;e:for(;;){if(h)for(;E&&ne(F,1);){var G=C,te=I,oe=x,he=1,le=oe.m,xe=oe.gc[oe.ab],ve=ne(le,2);if(oe.Oc&1<<ve)E=0;else{switch(oe.Oc|=1<<ve,xe.hc=ve,xe.Ea=G[0],xe.nc=te[0],xe.K=[null],++oe.ab,e(4>=oe.ab),ve){case 0:case 1:xe.b=ne(le,3)+2,he=_r(Se(xe.Ea,xe.b),Se(xe.nc,xe.b),0,oe,xe.K),xe.K=xe.K[0];break;case 3:var Ae,ke=ne(le,8)+1,Re=16<ke?0:4<ke?1:2<ke?2:3;if(G[0]=Se(xe.Ea,Re),xe.b=Re,Ae=he=_r(ke,1,0,oe,xe.K)){var Ee,lt=ke,Ie=xe,xt=1<<(8>>Ie.b),ua=s(xt);if(ua==null)Ae=0;else{var dt=Ie.K[0],Me=Ie.w;for(ua[0]=Ie.K[0][0],Ee=1;Ee<1*lt;++Ee)ua[Ee]=Ve(dt[Me+Ee],ua[Ee-1]);for(;Ee<4*xt;++Ee)ua[Ee]=0;Ie.K[0]=null,Ie.K[0]=ua,Ae=1}}he=Ae;break;case 2:break;default:e(0)}E=he}}if(C=C[0],I=I[0],E&&ne(F,1)&&!(E=1<=(de=ne(F,4))&&11>=de)){x.a=3;break e}var _e;if(_e=E)t:{var Qt,st,yt,Rt=x,ya=C,$a=I,zt=de,Sa=h,Ta=Rt.m,pa=Rt.s,kt=[null],Nt=1,Wt=0,$t=Um[zt];a:for(;;){if(Sa&&ne(Ta,1)){var va=ne(Ta,3)+2,br=Se(ya,va),ea=Se($a,va),ja=br*ea;if(!_r(br,ea,0,Rt,kt))break a;for(kt=kt[0],pa.xc=va,Qt=0;Qt<ja;++Qt){var qt=kt[Qt]>>8&65535;kt[Qt]=qt,qt>=Nt&&(Nt=qt+1)}}if(Ta.h)break a;for(st=0;5>st;++st){var fa=vc[st];!st&&0<zt&&(fa+=1<<zt),Wt<fa&&(Wt=fa)}var Ua=o(Nt*$t,O),Ea=Nt,Ha=o(Ea,Z);if(Ha==null)var Ka=null;else e(65536>=Ea),Ka=Ha;var Ca=s(Wt);if(Ka==null||Ca==null||Ua==null){Rt.a=1;break a}var Ga=Ua;for(Qt=yt=0;Qt<Nt;++Qt){var Ft=Ka[Qt],za=Ft.G,xr=Ft.H,Zn=0,rn=1,wa=0;for(st=0;5>st;++st){fa=vc[st],za[st]=Ga,xr[st]=yt,!st&&0<zt&&(fa+=1<<zt);n:{var so,Sl=fa,io=Rt,ci=Ca,dh=Ga,ch=yt,Ll=0,An=io.m,uh=ne(An,1);if(n(ci,0,0,Sl),uh){var ph=ne(An,1)+1,fh=ne(An,1),Tc=ne(An,fh==0?1:8);ci[Tc]=1,ph==2&&(ci[Tc=ne(An,8)]=1);var oo=1}else{var Ec=s(19),jc=ne(An,4)+4;if(19<jc){io.a=3;var lo=0;break n}for(so=0;so<jc;++so)Ec[Bm[so]]=ne(An,3);var Al=void 0,ui=void 0,Cc=io,mh=Ec,co=Sl,qc=ci,_l=0,_n=Cc.m,Ic=8,Mc=o(128,O);r:for(;j(Mc,0,7,mh,19);){if(ne(_n,1)){var hh=2+2*ne(_n,3);if((Al=2+ne(_n,hh))>co)break r}else Al=co;for(ui=0;ui<co&&Al--;){re(_n);var Dc=Mc[0+(127&W(_n))];V(_n,_n.u+Dc.g);var Ls=Dc.value;if(16>Ls)qc[ui++]=Ls,Ls!=0&&(Ic=Ls);else{var gh=Ls==16,Fc=Ls-16,bh=Fm[Fc],Rc=ne(_n,Dm[Fc])+bh;if(ui+Rc>co)break r;for(var xh=gh?Ic:0;0<Rc--;)qc[ui++]=xh}}_l=1;break r}_l||(Cc.a=3),oo=_l}(oo=oo&&!An.h)&&(Ll=j(dh,ch,8,ci,Sl)),oo&&Ll!=0?lo=Ll:(io.a=3,lo=0)}if(lo==0)break a;if(rn&&Rm[st]==1&&(rn=Ga[yt].g==0),Zn+=Ga[yt].g,yt+=lo,3>=st){var pi,Pl=Ca[0];for(pi=1;pi<fa;++pi)Ca[pi]>Pl&&(Pl=Ca[pi]);wa+=Pl}}if(Ft.nd=rn,Ft.Qb=0,rn&&(Ft.qb=(za[3][xr[3]+0].value<<24|za[1][xr[1]+0].value<<16|za[2][xr[2]+0].value)>>>0,Zn==0&&256>za[0][xr[0]+0].value&&(Ft.Qb=1,Ft.qb+=za[0][xr[0]+0].value<<8)),Ft.jc=!Ft.Qb&&6>wa,Ft.jc){var uo,nn=Ft;for(uo=0;uo<Jn;++uo){var Pn=uo,Nn=nn.pd[Pn],po=nn.G[0][nn.H[0]+Pn];256<=po.value?(Nn.g=po.g+256,Nn.value=po.value):(Nn.g=0,Nn.value=0,Pn>>=ma(po,8,Nn),Pn>>=ma(nn.G[1][nn.H[1]+Pn],16,Nn),Pn>>=ma(nn.G[2][nn.H[2]+Pn],0,Nn),ma(nn.G[3][nn.H[3]+Pn],24,Nn))}}}pa.vc=kt,pa.Wb=Nt,pa.Ya=Ka,pa.yc=Ua,_e=1;break t}_e=0}if(!(E=_e)){x.a=3;break e}if(0<de){if(K.ua=1<<de,!U(K.Wa,de)){x.a=1,E=0;break e}}else K.ua=0;var Nl=x,Bc=C,yh=I,$l=Nl.s,Tl=$l.xc;if(Nl.c=Bc,Nl.i=yh,$l.md=Se(Bc,Tl),$l.wc=Tl==0?-1:(1<<Tl)-1,h){x.xb=Ym;break e}if((ee=s(C*I))==null){x.a=1,E=0;break e}E=(E=fr(x,ee,0,C,I,I,null))&&!F.h;break e}return E?(N!=null?N[0]=ee:(e(ee==null),e(h)),x.$=0,h||er(K)):er(K),E}function Fn(i,u){var h=i.c*i.i,x=h+u+16*u;return e(i.c<=u),i.V=s(x),i.V==null?(i.Ta=null,i.Ua=0,i.a=1,0):(i.Ta=i.V,i.Ua=i.Ba+h+u,1)}function ps(i,u){var h=i.C,x=u-h,N=i.V,E=i.Ba+i.c*h;for(e(u<=i.l.o);0<x;){var C=16<x?16:x,I=i.l.ma,F=i.l.width,K=F*C,ee=I.ca,de=I.tb+F*h,G=i.Ta,te=i.Ua;Mn(i,C,N,E),pc(G,te,ee,de,K),Ar(I,h,h+C,ee,de,F),x-=C,N+=C*i.c,h+=C}e(h==u),i.C=i.Ma=u}function fs(){this.ub=this.yd=this.td=this.Rb=0}function ms(){this.Kd=this.Ld=this.Ud=this.Td=this.i=this.c=0}function Qo(){this.Fb=this.Bb=this.Cb=0,this.Zb=s(4),this.Lb=s(4)}function Rs(){this.Yb=function(){var i=[];return function u(h,x,N){for(var E=N[x],C=0;C<E&&(h.push(N.length>x+1?[]:0),!(N.length<x+1));C++)u(h[C],x+1,N)}(i,0,[3,11]),i}()}function Ti(){this.jb=s(3),this.Wc=l([4,8],Rs),this.Xc=l([4,17],Rs)}function Ei(){this.Pc=this.wb=this.Tb=this.zd=0,this.vd=new s(4),this.od=new s(4)}function tr(){this.ld=this.La=this.dd=this.tc=0}function Bs(){this.Na=this.la=0}function ji(){this.Sc=[0,0],this.Eb=[0,0],this.Qc=[0,0],this.ia=this.lc=0}function Os(){this.ad=s(384),this.Za=0,this.Ob=s(16),this.$b=this.Ad=this.ia=this.Gc=this.Hc=this.Dd=0}function Ci(){this.uc=this.M=this.Nb=0,this.wa=Array(new tr),this.Y=0,this.ya=Array(new Os),this.aa=0,this.l=new hs}function qi(){this.y=s(16),this.f=s(8),this.ea=s(8)}function Ii(){this.cb=this.a=0,this.sc="",this.m=new y,this.Od=new fs,this.Kc=new ms,this.ed=new Ei,this.Qa=new Qo,this.Ic=this.$c=this.Aa=0,this.D=new Ci,this.Xb=this.Va=this.Hb=this.zb=this.yb=this.Ub=this.za=0,this.Jc=o(8,y),this.ia=0,this.pb=o(4,ji),this.Pa=new Ti,this.Bd=this.kc=0,this.Ac=[],this.Bc=0,this.zc=[0,0,0,0],this.Gd=Array(new qi),this.Hd=0,this.rb=Array(new Bs),this.sb=0,this.wa=Array(new tr),this.Y=0,this.oc=[],this.pc=0,this.sa=[],this.ta=0,this.qa=[],this.ra=0,this.Ha=[],this.B=this.R=this.Ia=0,this.Ec=[],this.M=this.ja=this.Vb=this.Fc=0,this.ya=Array(new Os),this.L=this.aa=0,this.gd=l([4,2],tr),this.ga=null,this.Fa=[],this.Cc=this.qc=this.P=0,this.Gb=[],this.Uc=0,this.mb=[],this.nb=0,this.rc=[],this.Ga=this.Vc=0}function Pr(i,u){return 0>i?0:i>u?u:i}function hs(){this.T=this.U=this.ka=this.height=this.width=0,this.y=[],this.f=[],this.ea=[],this.Rc=this.fa=this.W=this.N=this.O=0,this.ma="void",this.put="VP8IoPutHook",this.ac="VP8IoSetupHook",this.bc="VP8IoTeardownHook",this.ha=this.Kb=0,this.data=[],this.hb=this.ib=this.da=this.o=this.j=this.va=this.v=this.Da=this.ob=this.w=0,this.F=[],this.J=0}function el(){var i=new Ii;return i!=null&&(i.a=0,i.sc="OK",i.cb=0,i.Xb=0,li||(li=gs)),i}function sa(i,u,h){return i.a==0&&(i.a=u,i.sc=h,i.cb=0),0}function Mi(i,u,h){return 3<=h&&i[u+0]==157&&i[u+1]==1&&i[u+2]==42}function Nr(i,u){if(i==null)return 0;if(i.a=0,i.sc="OK",u==null)return sa(i,2,"null VP8Io passed to VP8GetHeaders()");var h=u.data,x=u.w,N=u.ha;if(4>N)return sa(i,7,"Truncated header.");var E=h[x+0]|h[x+1]<<8|h[x+2]<<16,C=i.Od;if(C.Rb=!(1&E),C.td=E>>1&7,C.yd=E>>4&1,C.ub=E>>5,3<C.td)return sa(i,3,"Incorrect keyframe parameters.");if(!C.yd)return sa(i,4,"Frame not displayable.");x+=3,N-=3;var I=i.Kc;if(C.Rb){if(7>N)return sa(i,7,"cannot parse picture header");if(!Mi(h,x,N))return sa(i,3,"Bad code word");I.c=16383&(h[x+4]<<8|h[x+3]),I.Td=h[x+4]>>6,I.i=16383&(h[x+6]<<8|h[x+5]),I.Ud=h[x+6]>>6,x+=7,N-=7,i.za=I.c+15>>4,i.Ub=I.i+15>>4,u.width=I.c,u.height=I.i,u.Da=0,u.j=0,u.v=0,u.va=u.width,u.o=u.height,u.da=0,u.ib=u.width,u.hb=u.height,u.U=u.width,u.T=u.height,n((E=i.Pa).jb,0,255,E.jb.length),e((E=i.Qa)!=null),E.Cb=0,E.Bb=0,E.Fb=1,n(E.Zb,0,0,E.Zb.length),n(E.Lb,0,0,E.Lb)}if(C.ub>N)return sa(i,7,"bad partition length");se(E=i.m,h,x,C.ub),x+=C.ub,N-=C.ub,C.Rb&&(I.Ld=me(E),I.Kd=me(E)),I=i.Qa;var F,K=i.Pa;if(e(E!=null),e(I!=null),I.Cb=me(E),I.Cb){if(I.Bb=me(E),me(E)){for(I.Fb=me(E),F=0;4>F;++F)I.Zb[F]=me(E)?Q(E,7):0;for(F=0;4>F;++F)I.Lb[F]=me(E)?Q(E,6):0}if(I.Bb)for(F=0;3>F;++F)K.jb[F]=me(E)?ce(E,8):255}else I.Bb=0;if(E.Ka)return sa(i,3,"cannot parse segment header");if((I=i.ed).zd=me(E),I.Tb=ce(E,6),I.wb=ce(E,3),I.Pc=me(E),I.Pc&&me(E)){for(K=0;4>K;++K)me(E)&&(I.vd[K]=Q(E,6));for(K=0;4>K;++K)me(E)&&(I.od[K]=Q(E,6))}if(i.L=I.Tb==0?0:I.zd?1:2,E.Ka)return sa(i,3,"cannot parse filter header");var ee=N;if(N=F=x,x=F+ee,I=ee,i.Xb=(1<<ce(i.m,2))-1,ee<3*(K=i.Xb))h=7;else{for(F+=3*K,I-=3*K,ee=0;ee<K;++ee){var de=h[N+0]|h[N+1]<<8|h[N+2]<<16;de>I&&(de=I),se(i.Jc[+ee],h,F,de),F+=de,I-=de,N+=3}se(i.Jc[+K],h,F,I),h=F<x?0:5}if(h!=0)return sa(i,h,"cannot parse partitions");for(h=ce(F=i.m,7),N=me(F)?Q(F,4):0,x=me(F)?Q(F,4):0,I=me(F)?Q(F,4):0,K=me(F)?Q(F,4):0,F=me(F)?Q(F,4):0,ee=i.Qa,de=0;4>de;++de){if(ee.Cb){var G=ee.Zb[de];ee.Fb||(G+=h)}else{if(0<de){i.pb[de]=i.pb[0];continue}G=h}var te=i.pb[de];te.Sc[0]=vl[Pr(G+N,127)],te.Sc[1]=wl[Pr(G+0,127)],te.Eb[0]=2*vl[Pr(G+x,127)],te.Eb[1]=101581*wl[Pr(G+I,127)]>>16,8>te.Eb[1]&&(te.Eb[1]=8),te.Qc[0]=vl[Pr(G+K,117)],te.Qc[1]=wl[Pr(G+F,127)],te.lc=G+F}if(!C.Rb)return sa(i,4,"Not a key frame.");for(me(E),C=i.Pa,h=0;4>h;++h){for(N=0;8>N;++N)for(x=0;3>x;++x)for(I=0;11>I;++I)K=be(E,Vm[h][N][x][I])?ce(E,8):zm[h][N][x][I],C.Wc[h][N].Yb[x][I]=K;for(N=0;17>N;++N)C.Xc[h][N]=C.Wc[h][Jm[N]]}return i.kc=me(E),i.kc&&(i.Bd=ce(E,8)),i.cb=1}function gs(i,u,h,x,N,E,C){var I=u[N].Yb[h];for(h=0;16>N;++N){if(!be(i,I[h+0]))return N;for(;!be(i,I[h+1]);)if(I=u[++N].Yb[0],h=0,N==16)return 16;var F=u[N+1].Yb;if(be(i,I[h+2])){var K=i,ee=0;if(be(K,(G=I)[(de=h)+3]))if(be(K,G[de+6])){for(I=0,de=2*(ee=be(K,G[de+8]))+(G=be(K,G[de+9+ee])),ee=0,G=Km[de];G[I];++I)ee+=ee+be(K,G[I]);ee+=3+(8<<de)}else be(K,G[de+7])?(ee=7+2*be(K,165),ee+=be(K,145)):ee=5+be(K,159);else ee=be(K,G[de+4])?3+be(K,G[de+5]):2;I=F[2]}else ee=1,I=F[1];F=C+Gm[N],0>(K=i).b&&fe(K);var de,G=K.b,te=(de=K.Ca>>1)-(K.I>>G)>>31;--K.b,K.Ca+=te,K.Ca|=1,K.I-=(de+1&te)<<G,E[F]=((ee^te)-te)*x[(0<N)+0]}return 16}function Di(i){var u=i.rb[i.sb-1];u.la=0,u.Na=0,n(i.zc,0,0,i.zc.length),i.ja=0}function ar(i,u,h,x,N){N=i[u+h+32*x]+(N>>3),i[u+h+32*x]=-256&N?0>N?0:255:N}function la(i,u,h,x,N,E){ar(i,u,0,h,x+N),ar(i,u,1,h,x+E),ar(i,u,2,h,x-E),ar(i,u,3,h,x-N)}function Kr(i){return(20091*i>>16)+i}function Fi(i,u,h,x){var N,E=0,C=s(16);for(N=0;4>N;++N){var I=i[u+0]+i[u+8],F=i[u+0]-i[u+8],K=(35468*i[u+4]>>16)-Kr(i[u+12]),ee=Kr(i[u+4])+(35468*i[u+12]>>16);C[E+0]=I+ee,C[E+1]=F+K,C[E+2]=F-K,C[E+3]=I-ee,E+=4,u++}for(N=E=0;4>N;++N)I=(i=C[E+0]+4)+C[E+8],F=i-C[E+8],K=(35468*C[E+4]>>16)-Kr(C[E+12]),ar(h,x,0,0,I+(ee=Kr(C[E+4])+(35468*C[E+12]>>16))),ar(h,x,1,0,F+K),ar(h,x,2,0,F-K),ar(h,x,3,0,I-ee),E++,x+=32}function tl(i,u,h,x){var N=i[u+0]+4,E=35468*i[u+4]>>16,C=Kr(i[u+4]),I=35468*i[u+1]>>16;la(h,x,0,N+C,i=Kr(i[u+1]),I),la(h,x,1,N+E,i,I),la(h,x,2,N-E,i,I),la(h,x,3,N-C,i,I)}function al(i,u,h,x,N){Fi(i,u,h,x),N&&Fi(i,u+16,h,x+4)}function $r(i,u,h,x){Xn(i,u+0,h,x,1),Xn(i,u+32,h,x+128,1)}function Ri(i,u,h,x){var N;for(i=i[u+0]+4,N=0;4>N;++N)for(u=0;4>u;++u)ar(h,x,u,N,i)}function Bi(i,u,h,x){i[u+0]&&Pt(i,u+0,h,x),i[u+16]&&Pt(i,u+16,h,x+4),i[u+32]&&Pt(i,u+32,h,x+128),i[u+48]&&Pt(i,u+48,h,x+128+4)}function bs(i,u,h,x){var N,E=s(16);for(N=0;4>N;++N){var C=i[u+0+N]+i[u+12+N],I=i[u+4+N]+i[u+8+N],F=i[u+4+N]-i[u+8+N],K=i[u+0+N]-i[u+12+N];E[0+N]=C+I,E[8+N]=C-I,E[4+N]=K+F,E[12+N]=K-F}for(N=0;4>N;++N)C=(i=E[0+4*N]+3)+E[3+4*N],I=E[1+4*N]+E[2+4*N],F=E[1+4*N]-E[2+4*N],K=i-E[3+4*N],h[x+0]=C+I>>3,h[x+16]=K+F>>3,h[x+32]=C-I>>3,h[x+48]=K-F>>3,x+=64}function Rn(i,u,h){var x,N=u-32,E=Oa,C=255-i[N-1];for(x=0;x<h;++x){var I,F=E,K=C+i[u-1];for(I=0;I<h;++I)i[u+I]=F[K+i[N+I]];u+=32}}function rl(i,u){Rn(i,u,4)}function nl(i,u){Rn(i,u,8)}function sl(i,u){Rn(i,u,16)}function Us(i,u){var h;for(h=0;16>h;++h)r(i,u+32*h,i,u-32,16)}function Oi(i,u){var h;for(h=16;0<h;--h)n(i,u,i[u-1],16),u+=32}function mr(i,u,h){var x;for(x=0;16>x;++x)n(u,h+32*x,i,16)}function il(i,u){var h,x=16;for(h=0;16>h;++h)x+=i[u-1+32*h]+i[u+h-32];mr(x>>5,i,u)}function Bn(i,u){var h,x=8;for(h=0;16>h;++h)x+=i[u-1+32*h];mr(x>>4,i,u)}function Hs(i,u){var h,x=8;for(h=0;16>h;++h)x+=i[u+h-32];mr(x>>4,i,u)}function ol(i,u){mr(128,i,u)}function tt(i,u,h){return i+2*u+h+2>>2}function ll(i,u){var h,x=u-32;for(x=new Uint8Array([tt(i[x-1],i[x+0],i[x+1]),tt(i[x+0],i[x+1],i[x+2]),tt(i[x+1],i[x+2],i[x+3]),tt(i[x+2],i[x+3],i[x+4])]),h=0;4>h;++h)r(i,u+32*h,x,0,x.length)}function dl(i,u){var h=i[u-1],x=i[u-1+32],N=i[u-1+64],E=i[u-1+96];Le(i,u+0,16843009*tt(i[u-1-32],h,x)),Le(i,u+32,16843009*tt(h,x,N)),Le(i,u+64,16843009*tt(x,N,E)),Le(i,u+96,16843009*tt(N,E,E))}function cl(i,u){var h,x=4;for(h=0;4>h;++h)x+=i[u+h-32]+i[u-1+32*h];for(x>>=3,h=0;4>h;++h)n(i,u+32*h,x,4)}function Gr(i,u){var h=i[u-1+0],x=i[u-1+32],N=i[u-1+64],E=i[u-1-32],C=i[u+0-32],I=i[u+1-32],F=i[u+2-32],K=i[u+3-32];i[u+0+96]=tt(x,N,i[u-1+96]),i[u+1+96]=i[u+0+64]=tt(h,x,N),i[u+2+96]=i[u+1+64]=i[u+0+32]=tt(E,h,x),i[u+3+96]=i[u+2+64]=i[u+1+32]=i[u+0+0]=tt(C,E,h),i[u+3+64]=i[u+2+32]=i[u+1+0]=tt(I,C,E),i[u+3+32]=i[u+2+0]=tt(F,I,C),i[u+3+0]=tt(K,F,I)}function zr(i,u){var h=i[u+1-32],x=i[u+2-32],N=i[u+3-32],E=i[u+4-32],C=i[u+5-32],I=i[u+6-32],F=i[u+7-32];i[u+0+0]=tt(i[u+0-32],h,x),i[u+1+0]=i[u+0+32]=tt(h,x,N),i[u+2+0]=i[u+1+32]=i[u+0+64]=tt(x,N,E),i[u+3+0]=i[u+2+32]=i[u+1+64]=i[u+0+96]=tt(N,E,C),i[u+3+32]=i[u+2+64]=i[u+1+96]=tt(E,C,I),i[u+3+64]=i[u+2+96]=tt(C,I,F),i[u+3+96]=tt(I,F,F)}function ul(i,u){var h=i[u-1+0],x=i[u-1+32],N=i[u-1+64],E=i[u-1-32],C=i[u+0-32],I=i[u+1-32],F=i[u+2-32],K=i[u+3-32];i[u+0+0]=i[u+1+64]=E+C+1>>1,i[u+1+0]=i[u+2+64]=C+I+1>>1,i[u+2+0]=i[u+3+64]=I+F+1>>1,i[u+3+0]=F+K+1>>1,i[u+0+96]=tt(N,x,h),i[u+0+64]=tt(x,h,E),i[u+0+32]=i[u+1+96]=tt(h,E,C),i[u+1+32]=i[u+2+96]=tt(E,C,I),i[u+2+32]=i[u+3+96]=tt(C,I,F),i[u+3+32]=tt(I,F,K)}function pl(i,u){var h=i[u+0-32],x=i[u+1-32],N=i[u+2-32],E=i[u+3-32],C=i[u+4-32],I=i[u+5-32],F=i[u+6-32],K=i[u+7-32];i[u+0+0]=h+x+1>>1,i[u+1+0]=i[u+0+64]=x+N+1>>1,i[u+2+0]=i[u+1+64]=N+E+1>>1,i[u+3+0]=i[u+2+64]=E+C+1>>1,i[u+0+32]=tt(h,x,N),i[u+1+32]=i[u+0+96]=tt(x,N,E),i[u+2+32]=i[u+1+96]=tt(N,E,C),i[u+3+32]=i[u+2+96]=tt(E,C,I),i[u+3+64]=tt(C,I,F),i[u+3+96]=tt(I,F,K)}function xs(i,u){var h=i[u-1+0],x=i[u-1+32],N=i[u-1+64],E=i[u-1+96];i[u+0+0]=h+x+1>>1,i[u+2+0]=i[u+0+32]=x+N+1>>1,i[u+2+32]=i[u+0+64]=N+E+1>>1,i[u+1+0]=tt(h,x,N),i[u+3+0]=i[u+1+32]=tt(x,N,E),i[u+3+32]=i[u+1+64]=tt(N,E,E),i[u+3+64]=i[u+2+64]=i[u+0+96]=i[u+1+96]=i[u+2+96]=i[u+3+96]=E}function Ks(i,u){var h=i[u-1+0],x=i[u-1+32],N=i[u-1+64],E=i[u-1+96],C=i[u-1-32],I=i[u+0-32],F=i[u+1-32],K=i[u+2-32];i[u+0+0]=i[u+2+32]=h+C+1>>1,i[u+0+32]=i[u+2+64]=x+h+1>>1,i[u+0+64]=i[u+2+96]=N+x+1>>1,i[u+0+96]=E+N+1>>1,i[u+3+0]=tt(I,F,K),i[u+2+0]=tt(C,I,F),i[u+1+0]=i[u+3+32]=tt(h,C,I),i[u+1+32]=i[u+3+64]=tt(x,h,C),i[u+1+64]=i[u+3+96]=tt(N,x,h),i[u+1+96]=tt(E,N,x)}function On(i,u){var h;for(h=0;8>h;++h)r(i,u+32*h,i,u-32,8)}function fl(i,u){var h;for(h=0;8>h;++h)n(i,u,i[u-1],8),u+=32}function Wr(i,u,h){var x;for(x=0;8>x;++x)n(u,h+32*x,i,8)}function ml(i,u){var h,x=8;for(h=0;8>h;++h)x+=i[u+h-32]+i[u-1+32*h];Wr(x>>4,i,u)}function Gs(i,u){var h,x=4;for(h=0;8>h;++h)x+=i[u+h-32];Wr(x>>3,i,u)}function zs(i,u){var h,x=4;for(h=0;8>h;++h)x+=i[u-1+32*h];Wr(x>>3,i,u)}function Ui(i,u){Wr(128,i,u)}function Vr(i,u,h){var x=i[u-h],N=i[u+0],E=3*(N-x)+hl[1020+i[u-2*h]-i[u+h]],C=Yi[112+(E+4>>3)];i[u-h]=Oa[255+x+Yi[112+(E+3>>3)]],i[u+0]=Oa[255+N-C]}function Ws(i,u,h,x){var N=i[u+0],E=i[u+h];return sr[255+i[u-2*h]-i[u-h]]>x||sr[255+E-N]>x}function ys(i,u,h,x){return 4*sr[255+i[u-h]-i[u+0]]+sr[255+i[u-2*h]-i[u+h]]<=x}function Vs(i,u,h,x,N){var E=i[u-3*h],C=i[u-2*h],I=i[u-h],F=i[u+0],K=i[u+h],ee=i[u+2*h],de=i[u+3*h];return 4*sr[255+I-F]+sr[255+C-K]>x?0:sr[255+i[u-4*h]-E]<=N&&sr[255+E-C]<=N&&sr[255+C-I]<=N&&sr[255+de-ee]<=N&&sr[255+ee-K]<=N&&sr[255+K-F]<=N}function Un(i,u,h,x){var N=2*x+1;for(x=0;16>x;++x)ys(i,u+x,h,N)&&Vr(i,u+x,h)}function Js(i,u,h,x){var N=2*x+1;for(x=0;16>x;++x)ys(i,u+x*h,1,N)&&Vr(i,u+x*h,1)}function Hi(i,u,h,x){var N;for(N=3;0<N;--N)Un(i,u+=4*h,h,x)}function Ki(i,u,h,x){var N;for(N=3;0<N;--N)Js(i,u+=4,h,x)}function Jr(i,u,h,x,N,E,C,I){for(E=2*E+1;0<N--;){if(Vs(i,u,h,E,C))if(Ws(i,u,h,I))Vr(i,u,h);else{var F=i,K=u,ee=h,de=F[K-2*ee],G=F[K-ee],te=F[K+0],oe=F[K+ee],he=F[K+2*ee],le=27*(ve=hl[1020+3*(te-G)+hl[1020+de-oe]])+63>>7,xe=18*ve+63>>7,ve=9*ve+63>>7;F[K-3*ee]=Oa[255+F[K-3*ee]+ve],F[K-2*ee]=Oa[255+de+xe],F[K-ee]=Oa[255+G+le],F[K+0]=Oa[255+te-le],F[K+ee]=Oa[255+oe-xe],F[K+2*ee]=Oa[255+he-ve]}u+=x}}function Yr(i,u,h,x,N,E,C,I){for(E=2*E+1;0<N--;){if(Vs(i,u,h,E,C))if(Ws(i,u,h,I))Vr(i,u,h);else{var F=i,K=u,ee=h,de=F[K-ee],G=F[K+0],te=F[K+ee],oe=Yi[112+(4+(he=3*(G-de))>>3)],he=Yi[112+(he+3>>3)],le=oe+1>>1;F[K-2*ee]=Oa[255+F[K-2*ee]+le],F[K-ee]=Oa[255+de+he],F[K+0]=Oa[255+G-oe],F[K+ee]=Oa[255+te-le]}u+=x}}function Gi(i,u,h,x,N,E){Jr(i,u,h,1,16,x,N,E)}function Hn(i,u,h,x,N,E){Jr(i,u,1,h,16,x,N,E)}function zi(i,u,h,x,N,E){var C;for(C=3;0<C;--C)Yr(i,u+=4*h,h,1,16,x,N,E)}function m(i,u,h,x,N,E){var C;for(C=3;0<C;--C)Yr(i,u+=4,1,h,16,x,N,E)}function P(i,u,h,x,N,E,C,I){Jr(i,u,N,1,8,E,C,I),Jr(h,x,N,1,8,E,C,I)}function z(i,u,h,x,N,E,C,I){Jr(i,u,1,N,8,E,C,I),Jr(h,x,1,N,8,E,C,I)}function X(i,u,h,x,N,E,C,I){Yr(i,u+4*N,N,1,8,E,C,I),Yr(h,x+4*N,N,1,8,E,C,I)}function ie(i,u,h,x,N,E,C,I){Yr(i,u+4,1,N,8,E,C,I),Yr(h,x+4,1,N,8,E,C,I)}function ye(){this.ba=new ft,this.ec=[],this.cc=[],this.Mc=[],this.Dc=this.Nc=this.dc=this.fc=0,this.Oa=new _t,this.memory=0,this.Ib="OutputFunc",this.Jb="OutputAlphaFunc",this.Nd="OutputRowFunc"}function we(){this.data=[],this.offset=this.kd=this.ha=this.w=0,this.na=[],this.xa=this.gb=this.Ja=this.Sa=this.P=0}function qe(){this.nc=this.Ea=this.b=this.hc=0,this.K=[],this.w=0}function Fe(){this.ua=0,this.Wa=new ct,this.vb=new ct,this.md=this.xc=this.wc=0,this.vc=[],this.Wb=0,this.Ya=new Z,this.yc=new O}function et(){this.xb=this.a=0,this.l=new hs,this.ca=new ft,this.V=[],this.Ba=0,this.Ta=[],this.Ua=0,this.m=new B,this.Pb=0,this.wd=new B,this.Ma=this.$=this.C=this.i=this.c=this.xd=0,this.s=new Fe,this.ab=0,this.gc=o(4,qe),this.Oc=0}function ot(){this.Lc=this.Z=this.$a=this.i=this.c=0,this.l=new hs,this.ic=0,this.ca=[],this.tb=0,this.qd=null,this.rd=0}function wt(i,u,h,x,N,E,C){for(i=i==null?0:i[u+0],u=0;u<C;++u)N[E+u]=i+h[x+u]&255,i=N[E+u]}function Kt(i,u,h,x,N,E,C){var I;if(i==null)wt(null,null,h,x,N,E,C);else for(I=0;I<C;++I)N[E+I]=i[u+I]+h[x+I]&255}function ia(i,u,h,x,N,E,C){if(i==null)wt(null,null,h,x,N,E,C);else{var I,F=i[u+0],K=F,ee=F;for(I=0;I<C;++I)K=ee+(F=i[u+I])-K,ee=h[x+I]+(-256&K?0>K?0:255:K)&255,K=F,N[E+I]=ee}}function Dt(i,u,h,x){var N=u.width,E=u.o;if(e(i!=null&&u!=null),0>h||0>=x||h+x>E)return null;if(!i.Cc){if(i.ga==null){var C;if(i.ga=new ot,(C=i.ga==null)||(C=u.width*u.o,e(i.Gb.length==0),i.Gb=s(C),i.Uc=0,i.Gb==null?C=0:(i.mb=i.Gb,i.nb=i.Uc,i.rc=null,C=1),C=!C),!C){C=i.ga;var I=i.Fa,F=i.P,K=i.qc,ee=i.mb,de=i.nb,G=F+1,te=K-1,oe=C.l;if(e(I!=null&&ee!=null&&u!=null),Ln[0]=null,Ln[1]=wt,Ln[2]=Kt,Ln[3]=ia,C.ca=ee,C.tb=de,C.c=u.width,C.i=u.height,e(0<C.c&&0<C.i),1>=K)u=0;else if(C.$a=3&I[F+0],C.Z=I[F+0]>>2&3,C.Lc=I[F+0]>>4&3,F=I[F+0]>>6&3,0>C.$a||1<C.$a||4<=C.Z||1<C.Lc||F)u=0;else if(oe.put=Ye,oe.ac=Lr,oe.bc=Ur,oe.ma=C,oe.width=u.width,oe.height=u.height,oe.Da=u.Da,oe.v=u.v,oe.va=u.va,oe.j=u.j,oe.o=u.o,C.$a)e:{e(C.$a==1),u=Dn();t:for(;;){if(u==null){u=0;break e}if(e(C!=null),C.mc=u,u.c=C.c,u.i=C.i,u.l=C.l,u.l.ma=C,u.l.width=C.c,u.l.height=C.i,u.a=0,pe(u.m,I,G,te),!_r(C.c,C.i,1,u,null)||(u.ab==1&&u.gc[0].hc==3&&ur(u.s)?(C.ic=1,I=u.c*u.i,u.Ta=null,u.Ua=0,u.V=s(I),u.Ba=0,u.V==null?(u.a=1,u=0):u=1):(C.ic=0,u=Fn(u,C.c)),!u))break t;u=1;break e}C.mc=null,u=0}else u=te>=C.c*C.i;C=!u}if(C)return null;i.ga.Lc!=1?i.Ga=0:x=E-h}e(i.ga!=null),e(h+x<=E);e:{if(u=(I=i.ga).c,E=I.l.o,I.$a==0){if(G=i.rc,te=i.Vc,oe=i.Fa,F=i.P+1+h*u,K=i.mb,ee=i.nb+h*u,e(F<=i.P+i.qc),I.Z!=0)for(e(Ln[I.Z]!=null),C=0;C<x;++C)Ln[I.Z](G,te,oe,F,K,ee,u),G=K,te=ee,ee+=u,F+=u;else for(C=0;C<x;++C)r(K,ee,oe,F,u),G=K,te=ee,ee+=u,F+=u;i.rc=G,i.Vc=te}else{if(e(I.mc!=null),u=h+x,e((C=I.mc)!=null),e(u<=C.i),C.C>=u)u=1;else if(I.ic||hr(),I.ic){I=C.V,G=C.Ba,te=C.c;var he=C.i,le=(oe=1,F=C.$/te,K=C.$%te,ee=C.m,de=C.s,C.$),xe=te*he,ve=te*u,Ae=de.wc,ke=le<ve?ga(de,K,F):null;e(le<=xe),e(u<=he),e(ur(de));t:for(;;){for(;!ee.h&&le<ve;){if(K&Ae||(ke=ga(de,K,F)),e(ke!=null),re(ee),256>(he=Gt(ke.G[0],ke.H[0],ee)))I[G+le]=he,++le,++K>=te&&(K=0,++F<=u&&!(F%16)&&pr(C,F));else{if(!(280>he)){oe=0;break t}he=Za(he-256,ee);var Re,Ee=Gt(ke.G[4],ke.H[4],ee);if(re(ee),!(le>=(Ee=Qa(te,Ee=Za(Ee,ee)))&&xe-le>=he)){oe=0;break t}for(Re=0;Re<he;++Re)I[G+le+Re]=I[G+le+Re-Ee];for(le+=he,K+=he;K>=te;)K-=te,++F<=u&&!(F%16)&&pr(C,F);le<ve&&K&Ae&&(ke=ga(de,K,F))}e(ee.h==J(ee))}pr(C,F>u?u:F);break t}!oe||ee.h&&le<xe?(oe=0,C.a=ee.h?5:3):C.$=le,u=oe}else u=fr(C,C.V,C.Ba,C.c,C.i,u,ps);if(!u){x=0;break e}}h+x>=E&&(i.Cc=1),x=1}if(!x)return null;if(i.Cc&&((x=i.ga)!=null&&(x.mc=null),i.ga=null,0<i.Ga))return alert("todo:WebPDequantizeLevels"),null}return i.nb+h*N}function da(i,u,h,x,N,E){for(;0<N--;){var C,I=i,F=u+(h?1:0),K=i,ee=u+(h?0:3);for(C=0;C<x;++C){var de=K[ee+4*C];de!=255&&(de*=32897,I[F+4*C+0]=I[F+4*C+0]*de>>23,I[F+4*C+1]=I[F+4*C+1]*de>>23,I[F+4*C+2]=I[F+4*C+2]*de>>23)}u+=E}}function oa(i,u,h,x,N){for(;0<x--;){var E;for(E=0;E<h;++E){var C=i[u+2*E+0],I=15&(K=i[u+2*E+1]),F=4369*I,K=(240&K|K>>4)*F>>16;i[u+2*E+0]=(240&C|C>>4)*F>>16&240|(15&C|C<<4)*F>>16>>4&15,i[u+2*E+1]=240&K|I}u+=N}}function ba(i,u,h,x,N,E,C,I){var F,K,ee=255;for(K=0;K<N;++K){for(F=0;F<x;++F){var de=i[u+F];E[C+4*F]=de,ee&=de}u+=h,C+=I}return ee!=255}function Xr(i,u,h,x,N){var E;for(E=0;E<N;++E)h[x+E]=i[u+E]>>8}function hr(){oi=da,cc=oa,uc=ba,pc=Xr}function Zr(i,u,h){R[i]=function(x,N,E,C,I,F,K,ee,de,G,te,oe,he,le,xe,ve,Ae){var ke,Re=Ae-1>>1,Ee=I[F+0]|K[ee+0]<<16,lt=de[G+0]|te[oe+0]<<16;e(x!=null);var Ie=3*Ee+lt+131074>>2;for(u(x[N+0],255&Ie,Ie>>16,he,le),E!=null&&(Ie=3*lt+Ee+131074>>2,u(E[C+0],255&Ie,Ie>>16,xe,ve)),ke=1;ke<=Re;++ke){var xt=I[F+ke]|K[ee+ke]<<16,ua=de[G+ke]|te[oe+ke]<<16,dt=Ee+xt+lt+ua+524296,Me=dt+2*(xt+lt)>>3;Ie=Me+Ee>>1,Ee=(dt=dt+2*(Ee+ua)>>3)+xt>>1,u(x[N+2*ke-1],255&Ie,Ie>>16,he,le+(2*ke-1)*h),u(x[N+2*ke-0],255&Ee,Ee>>16,he,le+(2*ke-0)*h),E!=null&&(Ie=dt+lt>>1,Ee=Me+ua>>1,u(E[C+2*ke-1],255&Ie,Ie>>16,xe,ve+(2*ke-1)*h),u(E[C+2*ke+0],255&Ee,Ee>>16,xe,ve+(2*ke+0)*h)),Ee=xt,lt=ua}1&Ae||(Ie=3*Ee+lt+131074>>2,u(x[N+Ae-1],255&Ie,Ie>>16,he,le+(Ae-1)*h),E!=null&&(Ie=3*lt+Ee+131074>>2,u(E[C+Ae-1],255&Ie,Ie>>16,xe,ve+(Ae-1)*h)))}}function Ys(){ir[Xi]=Xm,ir[Zi]=Sc,ir[xc]=Zm,ir[Qi]=Lc,ir[eo]=Ac,ir[gl]=_c,ir[yc]=Qm,ir[bl]=Sc,ir[xl]=Lc,ir[to]=Ac,ir[yl]=_c}function vs(i){return i&-16384?0>i?0:255:i>>eh}function mn(i,u){return vs((19077*i>>8)+(26149*u>>8)-14234)}function Kn(i,u,h){return vs((19077*i>>8)-(6419*u>>8)-(13320*h>>8)+8708)}function Gn(i,u){return vs((19077*i>>8)+(33050*u>>8)-17685)}function hn(i,u,h,x,N){x[N+0]=mn(i,h),x[N+1]=Kn(i,u,h),x[N+2]=Gn(i,u)}function xa(i,u,h,x,N){x[N+0]=Gn(i,u),x[N+1]=Kn(i,u,h),x[N+2]=mn(i,h)}function zn(i,u,h,x,N){var E=Kn(i,u,h);u=E<<3&224|Gn(i,u)>>3,x[N+0]=248&mn(i,h)|E>>5,x[N+1]=u}function Wn(i,u,h,x,N){var E=240&Gn(i,u)|15;x[N+0]=240&mn(i,h)|Kn(i,u,h)>>4,x[N+1]=E}function Xs(i,u,h,x,N){x[N+0]=255,hn(i,u,h,x,N+1)}function Zs(i,u,h,x,N){xa(i,u,h,x,N),x[N+3]=255}function Na(i,u,h,x,N){hn(i,u,h,x,N),x[N+3]=255}function Qr(i,u,h){R[i]=function(x,N,E,C,I,F,K,ee,de){for(var G=ee+(-2&de)*h;ee!=G;)u(x[N+0],E[C+0],I[F+0],K,ee),u(x[N+1],E[C+0],I[F+0],K,ee+h),N+=2,++C,++F,ee+=2*h;1&de&&u(x[N+0],E[C+0],I[F+0],K,ee)}}function ws(i,u,h){return h==0?i==0?u==0?6:5:u==0?4:0:h}function Wi(i,u,h,x,N){switch(i>>>30){case 3:Xn(u,h,x,N,0);break;case 2:nr(u,h,x,N);break;case 1:Pt(u,h,x,N)}}function rr(i,u){var h,x,N=u.M,E=u.Nb,C=i.oc,I=i.pc+40,F=i.oc,K=i.pc+584,ee=i.oc,de=i.pc+600;for(h=0;16>h;++h)C[I+32*h-1]=129;for(h=0;8>h;++h)F[K+32*h-1]=129,ee[de+32*h-1]=129;for(0<N?C[I-1-32]=F[K-1-32]=ee[de-1-32]=129:(n(C,I-32-1,127,21),n(F,K-32-1,127,9),n(ee,de-32-1,127,9)),x=0;x<i.za;++x){var G=u.ya[u.aa+x];if(0<x){for(h=-1;16>h;++h)r(C,I+32*h-4,C,I+32*h+12,4);for(h=-1;8>h;++h)r(F,K+32*h-4,F,K+32*h+4,4),r(ee,de+32*h-4,ee,de+32*h+4,4)}var te=i.Gd,oe=i.Hd+x,he=G.ad,le=G.Hc;if(0<N&&(r(C,I-32,te[oe].y,0,16),r(F,K-32,te[oe].f,0,8),r(ee,de-32,te[oe].ea,0,8)),G.Za){var xe=C,ve=I-32+16;for(0<N&&(x>=i.za-1?n(xe,ve,te[oe].y[15],4):r(xe,ve,te[oe+1].y,0,4)),h=0;4>h;h++)xe[ve+128+h]=xe[ve+256+h]=xe[ve+384+h]=xe[ve+0+h];for(h=0;16>h;++h,le<<=2)xe=C,ve=I+Nc[h],gr[G.Ob[h]](xe,ve),Wi(le,he,16*+h,xe,ve)}else if(xe=ws(x,N,G.Ob[0]),Sn[xe](C,I),le!=0)for(h=0;16>h;++h,le<<=2)Wi(le,he,16*+h,C,I+Nc[h]);for(h=G.Gc,xe=ws(x,N,G.Dd),an[xe](F,K),an[xe](ee,de),le=he,xe=F,ve=K,255&(G=0|h)&&(170&G?jr(le,256,xe,ve):Ct(le,256,xe,ve)),G=ee,le=de,255&(h>>=8)&&(170&h?jr(he,320,G,le):Ct(he,320,G,le)),N<i.Ub-1&&(r(te[oe].y,0,C,I+480,16),r(te[oe].f,0,F,K+224,8),r(te[oe].ea,0,ee,de+224,8)),h=8*E*i.B,te=i.sa,oe=i.ta+16*x+16*E*i.R,he=i.qa,G=i.ra+8*x+h,le=i.Ha,xe=i.Ia+8*x+h,h=0;16>h;++h)r(te,oe+h*i.R,C,I+32*h,16);for(h=0;8>h;++h)r(he,G+h*i.B,F,K+32*h,8),r(le,xe+h*i.B,ee,de+32*h,8)}}function Vn(i,u,h,x,N,E,C,I,F){var K=[0],ee=[0],de=0,G=F!=null?F.kd:0,te=F??new we;if(i==null||12>h)return 7;te.data=i,te.w=u,te.ha=h,u=[u],h=[h],te.gb=[te.gb];e:{var oe=u,he=h,le=te.gb;if(e(i!=null),e(he!=null),e(le!=null),le[0]=0,12<=he[0]&&!a(i,oe[0],"RIFF")){if(a(i,oe[0]+8,"WEBP")){le=3;break e}var xe=He(i,oe[0]+4);if(12>xe||4294967286<xe){le=3;break e}if(G&&xe>he[0]-8){le=7;break e}le[0]=xe,oe[0]+=12,he[0]-=12}le=0}if(le!=0)return le;for(xe=0<te.gb[0],h=h[0];;){e:{var ve=i;he=u,le=h;var Ae=K,ke=ee,Re=oe=[0];if((Ie=de=[de])[0]=0,8>le[0])le=7;else{if(!a(ve,he[0],"VP8X")){if(He(ve,he[0]+4)!=10){le=3;break e}if(18>le[0]){le=7;break e}var Ee=He(ve,he[0]+8),lt=1+Ne(ve,he[0]+12);if(2147483648<=lt*(ve=1+Ne(ve,he[0]+15))){le=3;break e}Re!=null&&(Re[0]=Ee),Ae!=null&&(Ae[0]=lt),ke!=null&&(ke[0]=ve),he[0]+=18,le[0]-=18,Ie[0]=1}le=0}}if(de=de[0],oe=oe[0],le!=0)return le;if(he=!!(2&oe),!xe&&de)return 3;if(E!=null&&(E[0]=!!(16&oe)),C!=null&&(C[0]=he),I!=null&&(I[0]=0),C=K[0],oe=ee[0],de&&he&&F==null){le=0;break}if(4>h){le=7;break}if(xe&&de||!xe&&!de&&!a(i,u[0],"ALPH")){h=[h],te.na=[te.na],te.P=[te.P],te.Sa=[te.Sa];e:{Ee=i,le=u,xe=h;var Ie=te.gb;Ae=te.na,ke=te.P,Re=te.Sa,lt=22,e(Ee!=null),e(xe!=null),ve=le[0];var xt=xe[0];for(e(Ae!=null),e(Re!=null),Ae[0]=null,ke[0]=null,Re[0]=0;;){if(le[0]=ve,xe[0]=xt,8>xt){le=7;break e}var ua=He(Ee,ve+4);if(4294967286<ua){le=3;break e}var dt=8+ua+1&-2;if(lt+=dt,0<Ie&&lt>Ie){le=3;break e}if(!a(Ee,ve,"VP8 ")||!a(Ee,ve,"VP8L")){le=0;break e}if(xt[0]<dt){le=7;break e}a(Ee,ve,"ALPH")||(Ae[0]=Ee,ke[0]=ve+8,Re[0]=ua),ve+=dt,xt-=dt}}if(h=h[0],te.na=te.na[0],te.P=te.P[0],te.Sa=te.Sa[0],le!=0)break}h=[h],te.Ja=[te.Ja],te.xa=[te.xa];e:if(Ie=i,le=u,xe=h,Ae=te.gb[0],ke=te.Ja,Re=te.xa,Ee=le[0],ve=!a(Ie,Ee,"VP8 "),lt=!a(Ie,Ee,"VP8L"),e(Ie!=null),e(xe!=null),e(ke!=null),e(Re!=null),8>xe[0])le=7;else{if(ve||lt){if(Ie=He(Ie,Ee+4),12<=Ae&&Ie>Ae-12){le=3;break e}if(G&&Ie>xe[0]-8){le=7;break e}ke[0]=Ie,le[0]+=8,xe[0]-=8,Re[0]=lt}else Re[0]=5<=xe[0]&&Ie[Ee+0]==47&&!(Ie[Ee+4]>>5),ke[0]=xe[0];le=0}if(h=h[0],te.Ja=te.Ja[0],te.xa=te.xa[0],u=u[0],le!=0)break;if(4294967286<te.Ja)return 3;if(I==null||he||(I[0]=te.xa?2:1),C=[C],oe=[oe],te.xa){if(5>h){le=7;break}I=C,G=oe,he=E,i==null||5>h?i=0:5<=h&&i[u+0]==47&&!(i[u+4]>>5)?(xe=[0],Ie=[0],Ae=[0],pe(ke=new B,i,u,h),Hr(ke,xe,Ie,Ae)?(I!=null&&(I[0]=xe[0]),G!=null&&(G[0]=Ie[0]),he!=null&&(he[0]=Ae[0]),i=1):i=0):i=0}else{if(10>h){le=7;break}I=oe,i==null||10>h||!Mi(i,u+3,h-3)?i=0:(G=i[u+0]|i[u+1]<<8|i[u+2]<<16,he=16383&(i[u+7]<<8|i[u+6]),i=16383&(i[u+9]<<8|i[u+8]),1&G||3<(G>>1&7)||!(G>>4&1)||G>>5>=te.Ja||!he||!i?i=0:(C&&(C[0]=he),I&&(I[0]=i),i=1))}if(!i||(C=C[0],oe=oe[0],de&&(K[0]!=C||ee[0]!=oe)))return 3;F!=null&&(F[0]=te,F.offset=u-F.w,e(4294967286>u-F.w),e(F.offset==F.ha-h));break}return le==0||le==7&&de&&F==null?(E!=null&&(E[0]|=te.na!=null&&0<te.na.length),x!=null&&(x[0]=C),N!=null&&(N[0]=oe),0):le}function Qs(i,u,h){var x=u.width,N=u.height,E=0,C=0,I=x,F=N;if(u.Da=i!=null&&0<i.Da,u.Da&&(I=i.cd,F=i.bd,E=i.v,C=i.j,11>h||(E&=-2,C&=-2),0>E||0>C||0>=I||0>=F||E+I>x||C+F>N))return 0;if(u.v=E,u.j=C,u.va=E+I,u.o=C+F,u.U=I,u.T=F,u.da=i!=null&&0<i.da,u.da){if(!We(I,F,h=[i.ib],E=[i.hb]))return 0;u.ib=h[0],u.hb=E[0]}return u.ob=i!=null&&i.ob,u.Kb=i==null||!i.Sd,u.da&&(u.ob=u.ib<3*x/4&&u.hb<3*N/4,u.Kb=0),1}function ei(i){if(i==null)return 2;if(11>i.S){var u=i.f.RGBA;u.fb+=(i.height-1)*u.A,u.A=-u.A}else u=i.f.kb,i=i.height,u.O+=(i-1)*u.fa,u.fa=-u.fa,u.N+=(i-1>>1)*u.Ab,u.Ab=-u.Ab,u.W+=(i-1>>1)*u.Db,u.Db=-u.Db,u.F!=null&&(u.J+=(i-1)*u.lb,u.lb=-u.lb);return 0}function gn(i,u,h,x){if(x==null||0>=i||0>=u)return 2;if(h!=null){if(h.Da){var N=h.cd,E=h.bd,C=-2&h.v,I=-2&h.j;if(0>C||0>I||0>=N||0>=E||C+N>i||I+E>u)return 2;i=N,u=E}if(h.da){if(!We(i,u,N=[h.ib],E=[h.hb]))return 2;i=N[0],u=E[0]}}x.width=i,x.height=u;e:{var F=x.width,K=x.height;if(i=x.S,0>=F||0>=K||!(i>=Xi&&13>i))i=2;else{if(0>=x.Rd&&x.sd==null){C=E=N=u=0;var ee=(I=F*$c[i])*K;if(11>i||(E=(K+1)/2*(u=(F+1)/2),i==12&&(C=(N=F)*K)),(K=s(ee+2*E+C))==null){i=1;break e}x.sd=K,11>i?((F=x.f.RGBA).eb=K,F.fb=0,F.A=I,F.size=ee):((F=x.f.kb).y=K,F.O=0,F.fa=I,F.Fd=ee,F.f=K,F.N=0+ee,F.Ab=u,F.Cd=E,F.ea=K,F.W=0+ee+E,F.Db=u,F.Ed=E,i==12&&(F.F=K,F.J=0+ee+2*E),F.Tc=C,F.lb=N)}if(u=1,N=x.S,E=x.width,C=x.height,N>=Xi&&13>N)if(11>N)i=x.f.RGBA,u&=(I=Math.abs(i.A))*(C-1)+E<=i.size,u&=I>=E*$c[N],u&=i.eb!=null;else{i=x.f.kb,I=(E+1)/2,ee=(C+1)/2,F=Math.abs(i.fa),K=Math.abs(i.Ab);var de=Math.abs(i.Db),G=Math.abs(i.lb),te=G*(C-1)+E;u&=F*(C-1)+E<=i.Fd,u&=K*(ee-1)+I<=i.Cd,u=(u&=de*(ee-1)+I<=i.Ed)&F>=E&K>=I&de>=I,u&=i.y!=null,u&=i.f!=null,u&=i.ea!=null,N==12&&(u&=G>=E,u&=te<=i.Tc,u&=i.F!=null)}else u=0;i=u?0:2}}return i!=0||h!=null&&h.fd&&(i=ei(x)),i}var Jn=64,Ra=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215],Ba=24,bn=32,en=8,xn=[0,0,1,1,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7];je("Predictor0","PredictorAdd0"),R.Predictor0=function(){return 4278190080},R.Predictor1=function(i){return i},R.Predictor2=function(i,u,h){return u[h+0]},R.Predictor3=function(i,u,h){return u[h+1]},R.Predictor4=function(i,u,h){return u[h-1]},R.Predictor5=function(i,u,h){return Ke(Ke(i,u[h+1]),u[h+0])},R.Predictor6=function(i,u,h){return Ke(i,u[h-1])},R.Predictor7=function(i,u,h){return Ke(i,u[h+0])},R.Predictor8=function(i,u,h){return Ke(u[h-1],u[h+0])},R.Predictor9=function(i,u,h){return Ke(u[h+0],u[h+1])},R.Predictor10=function(i,u,h){return Ke(Ke(i,u[h-1]),Ke(u[h+0],u[h+1]))},R.Predictor11=function(i,u,h){var x=u[h+0];return 0>=rt(x>>24&255,i>>24&255,(u=u[h-1])>>24&255)+rt(x>>16&255,i>>16&255,u>>16&255)+rt(x>>8&255,i>>8&255,u>>8&255)+rt(255&x,255&i,255&u)?x:i},R.Predictor12=function(i,u,h){var x=u[h+0];return(At((i>>24&255)+(x>>24&255)-((u=u[h-1])>>24&255))<<24|At((i>>16&255)+(x>>16&255)-(u>>16&255))<<16|At((i>>8&255)+(x>>8&255)-(u>>8&255))<<8|At((255&i)+(255&x)-(255&u)))>>>0},R.Predictor13=function(i,u,h){var x=u[h-1];return(ht((i=Ke(i,u[h+0]))>>24&255,x>>24&255)<<24|ht(i>>16&255,x>>16&255)<<16|ht(i>>8&255,x>>8&255)<<8|ht(255&i,255&x))>>>0};var ti=R.PredictorAdd0;R.PredictorAdd1=bt,je("Predictor2","PredictorAdd2"),je("Predictor3","PredictorAdd3"),je("Predictor4","PredictorAdd4"),je("Predictor5","PredictorAdd5"),je("Predictor6","PredictorAdd6"),je("Predictor7","PredictorAdd7"),je("Predictor8","PredictorAdd8"),je("Predictor9","PredictorAdd9"),je("Predictor10","PredictorAdd10"),je("Predictor11","PredictorAdd11"),je("Predictor12","PredictorAdd12"),je("Predictor13","PredictorAdd13");var ks=R.PredictorAdd2;Oe("ColorIndexInverseTransform","MapARGB","32b",function(i){return i>>8&255},function(i){return i}),Oe("VP8LColorIndexInverseTransformAlpha","MapAlpha","8b",function(i){return i},function(i){return i>>8&255});var Xt,Vi=R.ColorIndexInverseTransform,Tr=R.MapARGB,Er=R.VP8LColorIndexInverseTransformAlpha,ai=R.MapAlpha,ri=R.VP8LPredictorsAdd=[];ri.length=16,(R.VP8LPredictors=[]).length=16,(R.VP8LPredictorsAdd_C=[]).length=16,(R.VP8LPredictors_C=[]).length=16;var ni,si,yn,vn,wn,Yn,kn,Xn,nr,jr,Pt,Ct,Zt,ca,tn,ii,Ss,Ji,nc,sc,ic,oc,lc,dc,oi,cc,uc,pc,fc=s(511),mc=s(2041),hc=s(225),gc=s(767),bc=0,hl=mc,Yi=hc,Oa=gc,sr=fc,Xi=0,Zi=1,xc=2,Qi=3,eo=4,gl=5,yc=6,bl=7,xl=8,to=9,yl=10,Dm=[2,3,7],Fm=[3,3,11],vc=[280,256,256,256,40],Rm=[0,1,1,1,0],Bm=[17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],Om=[24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],Um=[2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],Hm=8,vl=[4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],wl=[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],li=null,Km=[[173,148,140,0],[176,155,140,135,0],[180,157,141,134,130,0],[254,254,243,230,196,177,153,140,133,130,129,0]],Gm=[0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],wc=[-0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],zm=[[[[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128]],[[253,136,254,255,228,219,128,128,128,128,128],[189,129,242,255,227,213,255,219,128,128,128],[106,126,227,252,214,209,255,255,128,128,128]],[[1,98,248,255,236,226,255,255,128,128,128],[181,133,238,254,221,234,255,154,128,128,128],[78,134,202,247,198,180,255,219,128,128,128]],[[1,185,249,255,243,255,128,128,128,128,128],[184,150,247,255,236,224,128,128,128,128,128],[77,110,216,255,236,230,128,128,128,128,128]],[[1,101,251,255,241,255,128,128,128,128,128],[170,139,241,252,236,209,255,255,128,128,128],[37,116,196,243,228,255,255,255,128,128,128]],[[1,204,254,255,245,255,128,128,128,128,128],[207,160,250,255,238,128,128,128,128,128,128],[102,103,231,255,211,171,128,128,128,128,128]],[[1,152,252,255,240,255,128,128,128,128,128],[177,135,243,255,234,225,128,128,128,128,128],[80,129,211,255,194,224,128,128,128,128,128]],[[1,1,255,128,128,128,128,128,128,128,128],[246,1,255,128,128,128,128,128,128,128,128],[255,128,128,128,128,128,128,128,128,128,128]]],[[[198,35,237,223,193,187,162,160,145,155,62],[131,45,198,221,172,176,220,157,252,221,1],[68,47,146,208,149,167,221,162,255,223,128]],[[1,149,241,255,221,224,255,255,128,128,128],[184,141,234,253,222,220,255,199,128,128,128],[81,99,181,242,176,190,249,202,255,255,128]],[[1,129,232,253,214,197,242,196,255,255,128],[99,121,210,250,201,198,255,202,128,128,128],[23,91,163,242,170,187,247,210,255,255,128]],[[1,200,246,255,234,255,128,128,128,128,128],[109,178,241,255,231,245,255,255,128,128,128],[44,130,201,253,205,192,255,255,128,128,128]],[[1,132,239,251,219,209,255,165,128,128,128],[94,136,225,251,218,190,255,255,128,128,128],[22,100,174,245,186,161,255,199,128,128,128]],[[1,182,249,255,232,235,128,128,128,128,128],[124,143,241,255,227,234,128,128,128,128,128],[35,77,181,251,193,211,255,205,128,128,128]],[[1,157,247,255,236,231,255,255,128,128,128],[121,141,235,255,225,227,255,255,128,128,128],[45,99,188,251,195,217,255,224,128,128,128]],[[1,1,251,255,213,255,128,128,128,128,128],[203,1,248,255,255,128,128,128,128,128,128],[137,1,177,255,224,255,128,128,128,128,128]]],[[[253,9,248,251,207,208,255,192,128,128,128],[175,13,224,243,193,185,249,198,255,255,128],[73,17,171,221,161,179,236,167,255,234,128]],[[1,95,247,253,212,183,255,255,128,128,128],[239,90,244,250,211,209,255,255,128,128,128],[155,77,195,248,188,195,255,255,128,128,128]],[[1,24,239,251,218,219,255,205,128,128,128],[201,51,219,255,196,186,128,128,128,128,128],[69,46,190,239,201,218,255,228,128,128,128]],[[1,191,251,255,255,128,128,128,128,128,128],[223,165,249,255,213,255,128,128,128,128,128],[141,124,248,255,255,128,128,128,128,128,128]],[[1,16,248,255,255,128,128,128,128,128,128],[190,36,230,255,236,255,128,128,128,128,128],[149,1,255,128,128,128,128,128,128,128,128]],[[1,226,255,128,128,128,128,128,128,128,128],[247,192,255,128,128,128,128,128,128,128,128],[240,128,255,128,128,128,128,128,128,128,128]],[[1,134,252,255,255,128,128,128,128,128,128],[213,62,250,255,255,128,128,128,128,128,128],[55,93,255,128,128,128,128,128,128,128,128]],[[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128],[128,128,128,128,128,128,128,128,128,128,128]]],[[[202,24,213,235,186,191,220,160,240,175,255],[126,38,182,232,169,184,228,174,255,187,128],[61,46,138,219,151,178,240,170,255,216,128]],[[1,112,230,250,199,191,247,159,255,255,128],[166,109,228,252,211,215,255,174,128,128,128],[39,77,162,232,172,180,245,178,255,255,128]],[[1,52,220,246,198,199,249,220,255,255,128],[124,74,191,243,183,193,250,221,255,255,128],[24,71,130,219,154,170,243,182,255,255,128]],[[1,182,225,249,219,240,255,224,128,128,128],[149,150,226,252,216,205,255,171,128,128,128],[28,108,170,242,183,194,254,223,255,255,128]],[[1,81,230,252,204,203,255,192,128,128,128],[123,102,209,247,188,196,255,233,128,128,128],[20,95,153,243,164,173,255,203,128,128,128]],[[1,222,248,255,216,213,128,128,128,128,128],[168,175,246,252,235,205,255,255,128,128,128],[47,116,215,255,211,212,255,255,128,128,128]],[[1,121,236,253,212,214,255,255,128,128,128],[141,84,213,252,201,202,255,219,128,128,128],[42,80,160,240,162,185,255,205,128,128,128]],[[1,1,255,128,128,128,128,128,128,128,128],[244,1,255,128,128,128,128,128,128,128,128],[238,1,255,128,128,128,128,128,128,128,128]]]],Wm=[[[231,120,48,89,115,113,120,152,112],[152,179,64,126,170,118,46,70,95],[175,69,143,80,85,82,72,155,103],[56,58,10,171,218,189,17,13,152],[114,26,17,163,44,195,21,10,173],[121,24,80,195,26,62,44,64,85],[144,71,10,38,171,213,144,34,26],[170,46,55,19,136,160,33,206,71],[63,20,8,114,114,208,12,9,226],[81,40,11,96,182,84,29,16,36]],[[134,183,89,137,98,101,106,165,148],[72,187,100,130,157,111,32,75,80],[66,102,167,99,74,62,40,234,128],[41,53,9,178,241,141,26,8,107],[74,43,26,146,73,166,49,23,157],[65,38,105,160,51,52,31,115,128],[104,79,12,27,217,255,87,17,7],[87,68,71,44,114,51,15,186,23],[47,41,14,110,182,183,21,17,194],[66,45,25,102,197,189,23,18,22]],[[88,88,147,150,42,46,45,196,205],[43,97,183,117,85,38,35,179,61],[39,53,200,87,26,21,43,232,171],[56,34,51,104,114,102,29,93,77],[39,28,85,171,58,165,90,98,64],[34,22,116,206,23,34,43,166,73],[107,54,32,26,51,1,81,43,31],[68,25,106,22,64,171,36,225,114],[34,19,21,102,132,188,16,76,124],[62,18,78,95,85,57,50,48,51]],[[193,101,35,159,215,111,89,46,111],[60,148,31,172,219,228,21,18,111],[112,113,77,85,179,255,38,120,114],[40,42,1,196,245,209,10,25,109],[88,43,29,140,166,213,37,43,154],[61,63,30,155,67,45,68,1,209],[100,80,8,43,154,1,51,26,71],[142,78,78,16,255,128,34,197,171],[41,40,5,102,211,183,4,1,221],[51,50,17,168,209,192,23,25,82]],[[138,31,36,171,27,166,38,44,229],[67,87,58,169,82,115,26,59,179],[63,59,90,180,59,166,93,73,154],[40,40,21,116,143,209,34,39,175],[47,15,16,183,34,223,49,45,183],[46,17,33,183,6,98,15,32,183],[57,46,22,24,128,1,54,17,37],[65,32,73,115,28,128,23,128,205],[40,3,9,115,51,192,18,6,223],[87,37,9,115,59,77,64,21,47]],[[104,55,44,218,9,54,53,130,226],[64,90,70,205,40,41,23,26,57],[54,57,112,184,5,41,38,166,213],[30,34,26,133,152,116,10,32,134],[39,19,53,221,26,114,32,73,255],[31,9,65,234,2,15,1,118,73],[75,32,12,51,192,255,160,43,51],[88,31,35,67,102,85,55,186,85],[56,21,23,111,59,205,45,37,192],[55,38,70,124,73,102,1,34,98]],[[125,98,42,88,104,85,117,175,82],[95,84,53,89,128,100,113,101,45],[75,79,123,47,51,128,81,171,1],[57,17,5,71,102,57,53,41,49],[38,33,13,121,57,73,26,1,85],[41,10,67,138,77,110,90,47,114],[115,21,2,10,102,255,166,23,6],[101,29,16,10,85,128,101,196,26],[57,18,10,102,102,213,34,20,43],[117,20,15,36,163,128,68,1,26]],[[102,61,71,37,34,53,31,243,192],[69,60,71,38,73,119,28,222,37],[68,45,128,34,1,47,11,245,171],[62,17,19,70,146,85,55,62,70],[37,43,37,154,100,163,85,160,1],[63,9,92,136,28,64,32,201,85],[75,15,9,9,64,255,184,119,16],[86,6,28,5,64,255,25,248,1],[56,8,17,132,137,255,55,116,128],[58,15,20,82,135,57,26,121,40]],[[164,50,31,137,154,133,25,35,218],[51,103,44,131,131,123,31,6,158],[86,40,64,135,148,224,45,183,128],[22,26,17,131,240,154,14,1,209],[45,16,21,91,64,222,7,1,197],[56,21,39,155,60,138,23,102,213],[83,12,13,54,192,255,68,47,28],[85,26,85,85,128,128,32,146,171],[18,11,7,63,144,171,4,4,246],[35,27,10,146,174,171,12,26,128]],[[190,80,35,99,180,80,126,54,45],[85,126,47,87,176,51,41,20,32],[101,75,128,139,118,146,116,128,85],[56,41,15,176,236,85,37,9,62],[71,30,17,119,118,255,17,18,138],[101,38,60,138,55,70,43,26,142],[146,36,19,30,171,255,97,27,20],[138,45,61,62,219,1,81,188,64],[32,41,20,117,151,142,20,21,163],[112,19,12,61,195,128,48,4,24]]],Vm=[[[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[176,246,255,255,255,255,255,255,255,255,255],[223,241,252,255,255,255,255,255,255,255,255],[249,253,253,255,255,255,255,255,255,255,255]],[[255,244,252,255,255,255,255,255,255,255,255],[234,254,254,255,255,255,255,255,255,255,255],[253,255,255,255,255,255,255,255,255,255,255]],[[255,246,254,255,255,255,255,255,255,255,255],[239,253,254,255,255,255,255,255,255,255,255],[254,255,254,255,255,255,255,255,255,255,255]],[[255,248,254,255,255,255,255,255,255,255,255],[251,255,254,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,253,254,255,255,255,255,255,255,255,255],[251,254,254,255,255,255,255,255,255,255,255],[254,255,254,255,255,255,255,255,255,255,255]],[[255,254,253,255,254,255,255,255,255,255,255],[250,255,254,255,254,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]],[[[217,255,255,255,255,255,255,255,255,255,255],[225,252,241,253,255,255,254,255,255,255,255],[234,250,241,250,253,255,253,254,255,255,255]],[[255,254,255,255,255,255,255,255,255,255,255],[223,254,254,255,255,255,255,255,255,255,255],[238,253,254,254,255,255,255,255,255,255,255]],[[255,248,254,255,255,255,255,255,255,255,255],[249,254,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,253,255,255,255,255,255,255,255,255,255],[247,254,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,253,254,255,255,255,255,255,255,255,255],[252,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,254,254,255,255,255,255,255,255,255,255],[253,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,254,253,255,255,255,255,255,255,255,255],[250,255,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]],[[[186,251,250,255,255,255,255,255,255,255,255],[234,251,244,254,255,255,255,255,255,255,255],[251,251,243,253,254,255,254,255,255,255,255]],[[255,253,254,255,255,255,255,255,255,255,255],[236,253,254,255,255,255,255,255,255,255,255],[251,253,253,254,254,255,255,255,255,255,255]],[[255,254,254,255,255,255,255,255,255,255,255],[254,254,254,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,254,255,255,255,255,255,255,255,255,255],[254,254,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]],[[[248,255,255,255,255,255,255,255,255,255,255],[250,254,252,254,255,255,255,255,255,255,255],[248,254,249,253,255,255,255,255,255,255,255]],[[255,253,253,255,255,255,255,255,255,255,255],[246,253,253,255,255,255,255,255,255,255,255],[252,254,251,254,254,255,255,255,255,255,255]],[[255,254,252,255,255,255,255,255,255,255,255],[248,254,253,255,255,255,255,255,255,255,255],[253,255,254,254,255,255,255,255,255,255,255]],[[255,251,254,255,255,255,255,255,255,255,255],[245,251,254,255,255,255,255,255,255,255,255],[253,253,254,255,255,255,255,255,255,255,255]],[[255,251,253,255,255,255,255,255,255,255,255],[252,253,254,255,255,255,255,255,255,255,255],[255,254,255,255,255,255,255,255,255,255,255]],[[255,252,255,255,255,255,255,255,255,255,255],[249,255,254,255,255,255,255,255,255,255,255],[255,255,254,255,255,255,255,255,255,255,255]],[[255,255,253,255,255,255,255,255,255,255,255],[250,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]],[[255,255,255,255,255,255,255,255,255,255,255],[254,255,255,255,255,255,255,255,255,255,255],[255,255,255,255,255,255,255,255,255,255,255]]]],Jm=[0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],Sn=[],gr=[],an=[],Ym=1,kc=2,Ln=[],ir=[];Zr("UpsampleRgbLinePair",hn,3),Zr("UpsampleBgrLinePair",xa,3),Zr("UpsampleRgbaLinePair",Na,4),Zr("UpsampleBgraLinePair",Zs,4),Zr("UpsampleArgbLinePair",Xs,4),Zr("UpsampleRgba4444LinePair",Wn,2),Zr("UpsampleRgb565LinePair",zn,2);var Xm=R.UpsampleRgbLinePair,Zm=R.UpsampleBgrLinePair,Sc=R.UpsampleRgbaLinePair,Lc=R.UpsampleBgraLinePair,Ac=R.UpsampleArgbLinePair,_c=R.UpsampleRgba4444LinePair,Qm=R.UpsampleRgb565LinePair,ao=16,ro=1<<ao-1,di=-227,kl=482,eh=6,Pc=0,th=s(256),ah=s(256),rh=s(256),nh=s(256),sh=s(kl-di),ih=s(kl-di);Qr("YuvToRgbRow",hn,3),Qr("YuvToBgrRow",xa,3),Qr("YuvToRgbaRow",Na,4),Qr("YuvToBgraRow",Zs,4),Qr("YuvToArgbRow",Xs,4),Qr("YuvToRgba4444Row",Wn,2),Qr("YuvToRgb565Row",zn,2);var Nc=[0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],no=[0,2,8],oh=[8,7,6,4,4,2,2,2,1,1,1,1],lh=1;this.WebPDecodeRGBA=function(i,u,h,x,N){var E=Zi,C=new ye,I=new ft;C.ba=I,I.S=E,I.width=[I.width],I.height=[I.height];var F=I.width,K=I.height,ee=new Je;if(ee==null||i==null)var de=2;else e(ee!=null),de=Vn(i,u,h,ee.width,ee.height,ee.Pd,ee.Qd,ee.format,null);if(de!=0?F=0:(F!=null&&(F[0]=ee.width[0]),K!=null&&(K[0]=ee.height[0]),F=1),F){I.width=I.width[0],I.height=I.height[0],x!=null&&(x[0]=I.width),N!=null&&(N[0]=I.height);e:{if(x=new hs,(N=new we).data=i,N.w=u,N.ha=h,N.kd=1,u=[0],e(N!=null),((i=Vn(N.data,N.w,N.ha,null,null,null,u,null,N))==0||i==7)&&u[0]&&(i=4),(u=i)==0){if(e(C!=null),x.data=N.data,x.w=N.w+N.offset,x.ha=N.ha-N.offset,x.put=Ye,x.ac=Lr,x.bc=Ur,x.ma=C,N.xa){if((i=Dn())==null){C=1;break e}if(function(G,te){var oe=[0],he=[0],le=[0];t:for(;;){if(G==null)return 0;if(te==null)return G.a=2,0;if(G.l=te,G.a=0,pe(G.m,te.data,te.w,te.ha),!Hr(G.m,oe,he,le)){G.a=3;break t}if(G.xb=kc,te.width=oe[0],te.height=he[0],!_r(oe[0],he[0],1,G,null))break t;return 1}return e(G.a!=0),0}(i,x)){if(x=(u=gn(x.width,x.height,C.Oa,C.ba))==0){t:{x=i;a:for(;;){if(x==null){x=0;break t}if(e(x.s.yc!=null),e(x.s.Ya!=null),e(0<x.s.Wb),e((h=x.l)!=null),e((N=h.ma)!=null),x.xb!=0){if(x.ca=N.ba,x.tb=N.tb,e(x.ca!=null),!Qs(N.Oa,h,Qi)){x.a=2;break a}if(!Fn(x,h.width)||h.da)break a;if((h.da||Ze(x.ca.S))&&hr(),11>x.ca.S||(alert("todo:WebPInitConvertARGBToYUV"),x.ca.f.kb.F!=null&&hr()),x.Pb&&0<x.s.ua&&x.s.vb.X==null&&!U(x.s.vb,x.s.Wa.Xa)){x.a=1;break a}x.xb=0}if(!fr(x,x.V,x.Ba,x.c,x.i,h.o,fn))break a;N.Dc=x.Ma,x=1;break t}e(x.a!=0),x=0}x=!x}x&&(u=i.a)}else u=i.a}else{if((i=new el)==null){C=1;break e}if(i.Fa=N.na,i.P=N.P,i.qc=N.Sa,Nr(i,x)){if((u=gn(x.width,x.height,C.Oa,C.ba))==0){if(i.Aa=0,h=C.Oa,e((N=i)!=null),h!=null){if(0<(F=0>(F=h.Md)?0:100<F?255:255*F/100)){for(K=ee=0;4>K;++K)12>(de=N.pb[K]).lc&&(de.ia=F*oh[0>de.lc?0:de.lc]>>3),ee|=de.ia;ee&&(alert("todo:VP8InitRandom"),N.ia=1)}N.Ga=h.Id,100<N.Ga?N.Ga=100:0>N.Ga&&(N.Ga=0)}(function(G,te){if(G==null)return 0;if(te==null)return sa(G,2,"NULL VP8Io parameter in VP8Decode().");if(!G.cb&&!Nr(G,te))return 0;if(e(G.cb),te.ac==null||te.ac(te)){te.ob&&(G.L=0);var oe=no[G.L];if(G.L==2?(G.yb=0,G.zb=0):(G.yb=te.v-oe>>4,G.zb=te.j-oe>>4,0>G.yb&&(G.yb=0),0>G.zb&&(G.zb=0)),G.Va=te.o+15+oe>>4,G.Hb=te.va+15+oe>>4,G.Hb>G.za&&(G.Hb=G.za),G.Va>G.Ub&&(G.Va=G.Ub),0<G.L){var he=G.ed;for(oe=0;4>oe;++oe){var le;if(G.Qa.Cb){var xe=G.Qa.Lb[oe];G.Qa.Fb||(xe+=he.Tb)}else xe=he.Tb;for(le=0;1>=le;++le){var ve=G.gd[oe][le],Ae=xe;if(he.Pc&&(Ae+=he.vd[0],le&&(Ae+=he.od[0])),0<(Ae=0>Ae?0:63<Ae?63:Ae)){var ke=Ae;0<he.wb&&(ke=4<he.wb?ke>>2:ke>>1)>9-he.wb&&(ke=9-he.wb),1>ke&&(ke=1),ve.dd=ke,ve.tc=2*Ae+ke,ve.ld=40<=Ae?2:15<=Ae?1:0}else ve.tc=0;ve.La=le}}}oe=0}else sa(G,6,"Frame setup failed"),oe=G.a;if(oe=oe==0){if(oe){G.$c=0,0<G.Aa||(G.Ic=lh);t:{oe=G.Ic,he=4*(ke=G.za);var Re=32*ke,Ee=ke+1,lt=0<G.L?ke*(0<G.Aa?2:1):0,Ie=(G.Aa==2?2:1)*ke;if((ve=he+832+(le=3*(16*oe+no[G.L])/2*Re)+(xe=G.Fa!=null&&0<G.Fa.length?G.Kc.c*G.Kc.i:0))!=ve)oe=0;else{if(ve>G.Vb){if(G.Vb=0,G.Ec=s(ve),G.Fc=0,G.Ec==null){oe=sa(G,1,"no memory during frame initialization.");break t}G.Vb=ve}ve=G.Ec,Ae=G.Fc,G.Ac=ve,G.Bc=Ae,Ae+=he,G.Gd=o(Re,qi),G.Hd=0,G.rb=o(Ee+1,Bs),G.sb=1,G.wa=lt?o(lt,tr):null,G.Y=0,G.D.Nb=0,G.D.wa=G.wa,G.D.Y=G.Y,0<G.Aa&&(G.D.Y+=ke),e(!0),G.oc=ve,G.pc=Ae,Ae+=832,G.ya=o(Ie,Os),G.aa=0,G.D.ya=G.ya,G.D.aa=G.aa,G.Aa==2&&(G.D.aa+=ke),G.R=16*ke,G.B=8*ke,ke=(Re=no[G.L])*G.R,Re=Re/2*G.B,G.sa=ve,G.ta=Ae+ke,G.qa=G.sa,G.ra=G.ta+16*oe*G.R+Re,G.Ha=G.qa,G.Ia=G.ra+8*oe*G.B+Re,G.$c=0,Ae+=le,G.mb=xe?ve:null,G.nb=xe?Ae:null,e(Ae+xe<=G.Fc+G.Vb),Di(G),n(G.Ac,G.Bc,0,he),oe=1}}if(oe){if(te.ka=0,te.y=G.sa,te.O=G.ta,te.f=G.qa,te.N=G.ra,te.ea=G.Ha,te.Vd=G.Ia,te.fa=G.R,te.Rc=G.B,te.F=null,te.J=0,!bc){for(oe=-255;255>=oe;++oe)fc[255+oe]=0>oe?-oe:oe;for(oe=-1020;1020>=oe;++oe)mc[1020+oe]=-128>oe?-128:127<oe?127:oe;for(oe=-112;112>=oe;++oe)hc[112+oe]=-16>oe?-16:15<oe?15:oe;for(oe=-255;510>=oe;++oe)gc[255+oe]=0>oe?0:255<oe?255:oe;bc=1}kn=bs,Xn=al,jr=$r,Pt=Ri,Ct=Bi,nr=tl,Zt=Gi,ca=Hn,tn=P,ii=z,Ss=zi,Ji=m,nc=X,sc=ie,ic=Un,oc=Js,lc=Hi,dc=Ki,gr[0]=cl,gr[1]=rl,gr[2]=ll,gr[3]=dl,gr[4]=Gr,gr[5]=ul,gr[6]=zr,gr[7]=pl,gr[8]=Ks,gr[9]=xs,Sn[0]=il,Sn[1]=sl,Sn[2]=Us,Sn[3]=Oi,Sn[4]=Bn,Sn[5]=Hs,Sn[6]=ol,an[0]=ml,an[1]=nl,an[2]=On,an[3]=fl,an[4]=zs,an[5]=Gs,an[6]=Ui,oe=1}else oe=0}oe&&(oe=function(xt,ua){for(xt.M=0;xt.M<xt.Va;++xt.M){var dt,Me=xt.Jc[xt.M&xt.Xb],_e=xt.m,Qt=xt;for(dt=0;dt<Qt.za;++dt){var st=_e,yt=Qt,Rt=yt.Ac,ya=yt.Bc+4*dt,$a=yt.zc,zt=yt.ya[yt.aa+dt];if(yt.Qa.Bb?zt.$b=be(st,yt.Pa.jb[0])?2+be(st,yt.Pa.jb[2]):be(st,yt.Pa.jb[1]):zt.$b=0,yt.kc&&(zt.Ad=be(st,yt.Bd)),zt.Za=!be(st,145)+0,zt.Za){var Sa=zt.Ob,Ta=0;for(yt=0;4>yt;++yt){var pa,kt=$a[0+yt];for(pa=0;4>pa;++pa){kt=Wm[Rt[ya+pa]][kt];for(var Nt=wc[be(st,kt[0])];0<Nt;)Nt=wc[2*Nt+be(st,kt[Nt])];kt=-Nt,Rt[ya+pa]=kt}r(Sa,Ta,Rt,ya,4),Ta+=4,$a[0+yt]=kt}}else kt=be(st,156)?be(st,128)?1:3:be(st,163)?2:0,zt.Ob[0]=kt,n(Rt,ya,kt,4),n($a,0,kt,4);zt.Dd=be(st,142)?be(st,114)?be(st,183)?1:3:2:0}if(Qt.m.Ka)return sa(xt,7,"Premature end-of-partition0 encountered.");for(;xt.ja<xt.za;++xt.ja){if(Qt=Me,st=(_e=xt).rb[_e.sb-1],Rt=_e.rb[_e.sb+_e.ja],dt=_e.ya[_e.aa+_e.ja],ya=_e.kc?dt.Ad:0)st.la=Rt.la=0,dt.Za||(st.Na=Rt.Na=0),dt.Hc=0,dt.Gc=0,dt.ia=0;else{var Wt,$t;if(st=Rt,Rt=Qt,ya=_e.Pa.Xc,$a=_e.ya[_e.aa+_e.ja],zt=_e.pb[$a.$b],yt=$a.ad,Sa=0,Ta=_e.rb[_e.sb-1],kt=pa=0,n(yt,Sa,0,384),$a.Za)var va=0,br=ya[3];else{Nt=s(16);var ea=st.Na+Ta.Na;if(ea=li(Rt,ya[1],ea,zt.Eb,0,Nt,0),st.Na=Ta.Na=(0<ea)+0,1<ea)kn(Nt,0,yt,Sa);else{var ja=Nt[0]+3>>3;for(Nt=0;256>Nt;Nt+=16)yt[Sa+Nt]=ja}va=1,br=ya[0]}var qt=15&st.la,fa=15&Ta.la;for(Nt=0;4>Nt;++Nt){var Ua=1&fa;for(ja=$t=0;4>ja;++ja)qt=qt>>1|(Ua=(ea=li(Rt,br,ea=Ua+(1&qt),zt.Sc,va,yt,Sa))>va)<<7,$t=$t<<2|(3<ea?3:1<ea?2:yt[Sa+0]!=0),Sa+=16;qt>>=4,fa=fa>>1|Ua<<7,pa=(pa<<8|$t)>>>0}for(br=qt,va=fa>>4,Wt=0;4>Wt;Wt+=2){for($t=0,qt=st.la>>4+Wt,fa=Ta.la>>4+Wt,Nt=0;2>Nt;++Nt){for(Ua=1&fa,ja=0;2>ja;++ja)ea=Ua+(1&qt),qt=qt>>1|(Ua=0<(ea=li(Rt,ya[2],ea,zt.Qc,0,yt,Sa)))<<3,$t=$t<<2|(3<ea?3:1<ea?2:yt[Sa+0]!=0),Sa+=16;qt>>=2,fa=fa>>1|Ua<<5}kt|=$t<<4*Wt,br|=qt<<4<<Wt,va|=(240&fa)<<Wt}st.la=br,Ta.la=va,$a.Hc=pa,$a.Gc=kt,$a.ia=43690&kt?0:zt.ia,ya=!(pa|kt)}if(0<_e.L&&(_e.wa[_e.Y+_e.ja]=_e.gd[dt.$b][dt.Za],_e.wa[_e.Y+_e.ja].La|=!ya),Qt.Ka)return sa(xt,7,"Premature end-of-file encountered.")}if(Di(xt),_e=ua,Qt=1,dt=(Me=xt).D,st=0<Me.L&&Me.M>=Me.zb&&Me.M<=Me.Va,Me.Aa==0)t:{if(dt.M=Me.M,dt.uc=st,rr(Me,dt),Qt=1,dt=($t=Me.D).Nb,st=(kt=no[Me.L])*Me.R,Rt=kt/2*Me.B,Nt=16*dt*Me.R,ja=8*dt*Me.B,ya=Me.sa,$a=Me.ta-st+Nt,zt=Me.qa,yt=Me.ra-Rt+ja,Sa=Me.Ha,Ta=Me.Ia-Rt+ja,fa=(qt=$t.M)==0,pa=qt>=Me.Va-1,Me.Aa==2&&rr(Me,$t),$t.uc)for(Ua=(ea=Me).D.M,e(ea.D.uc),$t=ea.yb;$t<ea.Hb;++$t){va=$t,br=Ua;var Ea=(Ha=(wa=ea).D).Nb;Wt=wa.R;var Ha=Ha.wa[Ha.Y+va],Ka=wa.sa,Ca=wa.ta+16*Ea*Wt+16*va,Ga=Ha.dd,Ft=Ha.tc;if(Ft!=0)if(e(3<=Ft),wa.L==1)0<va&&oc(Ka,Ca,Wt,Ft+4),Ha.La&&dc(Ka,Ca,Wt,Ft),0<br&&ic(Ka,Ca,Wt,Ft+4),Ha.La&&lc(Ka,Ca,Wt,Ft);else{var za=wa.B,xr=wa.qa,Zn=wa.ra+8*Ea*za+8*va,rn=wa.Ha,wa=wa.Ia+8*Ea*za+8*va;Ea=Ha.ld,0<va&&(ca(Ka,Ca,Wt,Ft+4,Ga,Ea),ii(xr,Zn,rn,wa,za,Ft+4,Ga,Ea)),Ha.La&&(Ji(Ka,Ca,Wt,Ft,Ga,Ea),sc(xr,Zn,rn,wa,za,Ft,Ga,Ea)),0<br&&(Zt(Ka,Ca,Wt,Ft+4,Ga,Ea),tn(xr,Zn,rn,wa,za,Ft+4,Ga,Ea)),Ha.La&&(Ss(Ka,Ca,Wt,Ft,Ga,Ea),nc(xr,Zn,rn,wa,za,Ft,Ga,Ea))}}if(Me.ia&&alert("todo:DitherRow"),_e.put!=null){if($t=16*qt,qt=16*(qt+1),fa?(_e.y=Me.sa,_e.O=Me.ta+Nt,_e.f=Me.qa,_e.N=Me.ra+ja,_e.ea=Me.Ha,_e.W=Me.Ia+ja):($t-=kt,_e.y=ya,_e.O=$a,_e.f=zt,_e.N=yt,_e.ea=Sa,_e.W=Ta),pa||(qt-=kt),qt>_e.o&&(qt=_e.o),_e.F=null,_e.J=null,Me.Fa!=null&&0<Me.Fa.length&&$t<qt&&(_e.J=Dt(Me,_e,$t,qt-$t),_e.F=Me.mb,_e.F==null&&_e.F.length==0)){Qt=sa(Me,3,"Could not decode alpha data.");break t}$t<_e.j&&(kt=_e.j-$t,$t=_e.j,e(!(1&kt)),_e.O+=Me.R*kt,_e.N+=Me.B*(kt>>1),_e.W+=Me.B*(kt>>1),_e.F!=null&&(_e.J+=_e.width*kt)),$t<qt&&(_e.O+=_e.v,_e.N+=_e.v>>1,_e.W+=_e.v>>1,_e.F!=null&&(_e.J+=_e.v),_e.ka=$t-_e.j,_e.U=_e.va-_e.v,_e.T=qt-$t,Qt=_e.put(_e))}dt+1!=Me.Ic||pa||(r(Me.sa,Me.ta-st,ya,$a+16*Me.R,st),r(Me.qa,Me.ra-Rt,zt,yt+8*Me.B,Rt),r(Me.Ha,Me.Ia-Rt,Sa,Ta+8*Me.B,Rt))}if(!Qt)return sa(xt,6,"Output aborted.")}return 1}(G,te)),te.bc!=null&&te.bc(te),oe&=1}return oe?(G.cb=0,oe):0})(i,x)||(u=i.a)}}else u=i.a}u==0&&C.Oa!=null&&C.Oa.fd&&(u=ei(C.ba))}C=u}E=C!=0?null:11>E?I.f.RGBA.eb:I.f.kb.y}else E=null;return E};var $c=[3,4,3,4,4,2,2,4,4,4,2,1,1]};function c(R,Y){for(var T="",j=0;j<4;j++)T+=String.fromCharCode(R[Y++]);return T}function f(R,Y){return R[Y+0]|R[Y+1]<<8}function g(R,Y){return(R[Y+0]|R[Y+1]<<8|R[Y+2]<<16)>>>0}function w(R,Y){return(R[Y+0]|R[Y+1]<<8|R[Y+2]<<16|R[Y+3]<<24)>>>0}new d;var p=[0],v=[0],b=[],A=new d,L=t,_=function(R,Y){var T={},j=0,O=!1,q=0,Z=0;if(T.frames=[],!function(y,B){for(var W=0;W<4;W++)if(y[B+W]!="RIFF".charCodeAt(W))return!0;return!1}(R,Y)){for(w(R,Y+=4),Y+=8;Y<R.length;){var se=c(R,Y),ce=w(R,Y+=4);Y+=4;var Q=ce+(1&ce);switch(se){case"VP8 ":case"VP8L":T.frames[j]===void 0&&(T.frames[j]={}),(ne=T.frames[j]).src_off=O?Z:Y-8,ne.src_size=q+ce+8,j++,O&&(O=!1,q=0,Z=0);break;case"VP8X":(ne=T.header={}).feature_flags=R[Y];var pe=Y+4;ne.canvas_width=1+g(R,pe),pe+=3,ne.canvas_height=1+g(R,pe),pe+=3;break;case"ALPH":O=!0,q=Q+8,Z=Y-8;break;case"ANIM":(ne=T.header).bgcolor=w(R,Y),pe=Y+4,ne.loop_count=f(R,pe),pe+=2;break;case"ANMF":var ae,ne;(ne=T.frames[j]={}).offset_x=2*g(R,Y),Y+=3,ne.offset_y=2*g(R,Y),Y+=3,ne.width=1+g(R,Y),Y+=3,ne.height=1+g(R,Y),Y+=3,ne.duration=g(R,Y),Y+=3,ae=R[Y++],ne.dispose=1&ae,ne.blend=ae>>1&1}se!="ANMF"&&(Y+=Q)}return T}}(L,0);_.response=L,_.rgbaoutput=!0,_.dataurl=!1;var S=_.header?_.header:null,k=_.frames?_.frames:null;if(S){S.loop_counter=S.loop_count,p=[S.canvas_height],v=[S.canvas_width];for(var $=0;$<k.length&&k[$].blend!=0;$++);}var M=k[0],H=A.WebPDecodeRGBA(L,M.src_off,M.src_size,v,p);M.rgba=H,M.imgwidth=v[0],M.imgheight=p[0];for(var D=0;D<v[0]*p[0]*4;D++)b[D]=H[D];return this.width=v,this.height=p,this.data=b,this}(function(t){var e,a,r,n,s,o,l,d,c,f=function(y){return y=y||{},this.isStrokeTransparent=y.isStrokeTransparent||!1,this.strokeOpacity=y.strokeOpacity||1,this.strokeStyle=y.strokeStyle||"#000000",this.fillStyle=y.fillStyle||"#000000",this.isFillTransparent=y.isFillTransparent||!1,this.fillOpacity=y.fillOpacity||1,this.font=y.font||"10px sans-serif",this.textBaseline=y.textBaseline||"alphabetic",this.textAlign=y.textAlign||"left",this.lineWidth=y.lineWidth||1,this.lineJoin=y.lineJoin||"miter",this.lineCap=y.lineCap||"butt",this.path=y.path||[],this.transform=y.transform!==void 0?y.transform.clone():new d,this.globalCompositeOperation=y.globalCompositeOperation||"normal",this.globalAlpha=y.globalAlpha||1,this.clip_path=y.clip_path||[],this.currentPoint=y.currentPoint||new o,this.miterLimit=y.miterLimit||10,this.lastPoint=y.lastPoint||new o,this.lineDashOffset=y.lineDashOffset||0,this.lineDash=y.lineDash||[],this.margin=y.margin||[0,0,0,0],this.prevPageLastElemOffset=y.prevPageLastElemOffset||0,this.ignoreClearRect=typeof y.ignoreClearRect!="boolean"||y.ignoreClearRect,this};t.events.push(["initialized",function(){this.context2d=new g(this),e=this.internal.f2,a=this.internal.getCoordinateString,r=this.internal.getVerticalCoordinateString,n=this.internal.getHorizontalCoordinate,s=this.internal.getVerticalCoordinate,o=this.internal.Point,l=this.internal.Rectangle,d=this.internal.Matrix,c=new f}]);var g=function(y){Object.defineProperty(this,"canvas",{get:function(){return{parentNode:!1,style:!1}}});var B=y;Object.defineProperty(this,"pdf",{get:function(){return B}});var W=!1;Object.defineProperty(this,"pageWrapXEnabled",{get:function(){return W},set:function(U){W=!!U}});var J=!1;Object.defineProperty(this,"pageWrapYEnabled",{get:function(){return J},set:function(U){J=!!U}});var V=0;Object.defineProperty(this,"posX",{get:function(){return V},set:function(U){isNaN(U)||(V=U)}});var re=0;Object.defineProperty(this,"posY",{get:function(){return re},set:function(U){isNaN(U)||(re=U)}}),Object.defineProperty(this,"margin",{get:function(){return c.margin},set:function(U){var Pe;typeof U=="number"?Pe=[U,U,U,U]:((Pe=new Array(4))[0]=U[0],Pe[1]=U.length>=2?U[1]:Pe[0],Pe[2]=U.length>=3?U[2]:Pe[0],Pe[3]=U.length>=4?U[3]:Pe[1]),c.margin=Pe}});var fe=!1;Object.defineProperty(this,"autoPaging",{get:function(){return fe},set:function(U){fe=U}});var me=0;Object.defineProperty(this,"lastBreak",{get:function(){return me},set:function(U){me=U}});var be=[];Object.defineProperty(this,"pageBreaks",{get:function(){return be},set:function(U){be=U}}),Object.defineProperty(this,"ctx",{get:function(){return c},set:function(U){U instanceof f&&(c=U)}}),Object.defineProperty(this,"path",{get:function(){return c.path},set:function(U){c.path=U}});var Le=[];Object.defineProperty(this,"ctxStack",{get:function(){return Le},set:function(U){Le=U}}),Object.defineProperty(this,"fillStyle",{get:function(){return this.ctx.fillStyle},set:function(U){var Pe;Pe=w(U),this.ctx.fillStyle=Pe.style,this.ctx.isFillTransparent=Pe.a===0,this.ctx.fillOpacity=Pe.a,this.pdf.setFillColor(Pe.r,Pe.g,Pe.b,{a:Pe.a}),this.pdf.setTextColor(Pe.r,Pe.g,Pe.b,{a:Pe.a})}}),Object.defineProperty(this,"strokeStyle",{get:function(){return this.ctx.strokeStyle},set:function(U){var Pe=w(U);this.ctx.strokeStyle=Pe.style,this.ctx.isStrokeTransparent=Pe.a===0,this.ctx.strokeOpacity=Pe.a,Pe.a===0?this.pdf.setDrawColor(255,255,255):(Pe.a,this.pdf.setDrawColor(Pe.r,Pe.g,Pe.b))}}),Object.defineProperty(this,"lineCap",{get:function(){return this.ctx.lineCap},set:function(U){["butt","round","square"].indexOf(U)!==-1&&(this.ctx.lineCap=U,this.pdf.setLineCap(U))}}),Object.defineProperty(this,"lineWidth",{get:function(){return this.ctx.lineWidth},set:function(U){isNaN(U)||(this.ctx.lineWidth=U,this.pdf.setLineWidth(U))}}),Object.defineProperty(this,"lineJoin",{get:function(){return this.ctx.lineJoin},set:function(U){["bevel","round","miter"].indexOf(U)!==-1&&(this.ctx.lineJoin=U,this.pdf.setLineJoin(U))}}),Object.defineProperty(this,"miterLimit",{get:function(){return this.ctx.miterLimit},set:function(U){isNaN(U)||(this.ctx.miterLimit=U,this.pdf.setMiterLimit(U))}}),Object.defineProperty(this,"textBaseline",{get:function(){return this.ctx.textBaseline},set:function(U){this.ctx.textBaseline=U}}),Object.defineProperty(this,"textAlign",{get:function(){return this.ctx.textAlign},set:function(U){["right","end","center","left","start"].indexOf(U)!==-1&&(this.ctx.textAlign=U)}});var $e=null,Ne=null,He=null;Object.defineProperty(this,"fontFaces",{get:function(){return He},set:function(U){$e=null,Ne=null,He=U}}),Object.defineProperty(this,"font",{get:function(){return this.ctx.font},set:function(U){var Pe;if(this.ctx.font=U,(Pe=/^\s*(?=(?:(?:[-a-z]+\s*){0,2}(italic|oblique))?)(?=(?:(?:[-a-z]+\s*){0,2}(small-caps))?)(?=(?:(?:[-a-z]+\s*){0,2}(bold(?:er)?|lighter|[1-9]00))?)(?:(?:normal|\1|\2|\3)\s*){0,3}((?:xx?-)?(?:small|large)|medium|smaller|larger|[.\d]+(?:\%|in|[cem]m|ex|p[ctx]))(?:\s*\/\s*(normal|[.\d]+(?:\%|in|[cem]m|ex|p[ctx])))?\s*([-_,\"\'\sa-z0-9]+?)\s*$/i.exec(U))!==null){var ct=Pe[1];Pe[2];var We=Pe[3],Se=Pe[4];Pe[5];var Ve=Pe[6],je=/^([.\d]+)((?:%|in|[cem]m|ex|p[ctx]))$/i.exec(Se)[2];Se=Math.floor(je==="px"?parseFloat(Se)*this.pdf.internal.scaleFactor:je==="em"?parseFloat(Se)*this.pdf.getFontSize():parseFloat(Se)*this.pdf.internal.scaleFactor),this.pdf.setFontSize(Se);var ze=function(Oe){var Yt,vt,ut=[],pt=Oe.trim();if(pt==="")return ld;if(pt in wp)return[wp[pt]];for(;pt!=="";){switch(vt=null,Yt=(pt=Sp(pt)).charAt(0)){case'"':case"'":vt=Ky(pt.substring(1),Yt);break;default:vt=Gy(pt)}if(vt===null||(ut.push(vt[0]),(pt=Sp(vt[1]))!==""&&pt.charAt(0)!==","))return ld;pt=pt.replace(/^,/,"")}return ut}(Ve);if(this.fontFaces){var Ke=function(Oe,Yt){var vt=Oe.getFontList(),ut=JSON.stringify(vt);if($e===null||Ne!==ut){var pt=function(Ot){var Ge=[];return Object.keys(Ot).forEach(function(Mt){Ot[Mt].forEach(function(Ze){var nt=null;switch(Ze){case"bold":nt={family:Mt,weight:"bold"};break;case"italic":nt={family:Mt,style:"italic"};break;case"bolditalic":nt={family:Mt,weight:"bold",style:"italic"};break;case"":case"normal":nt={family:Mt}}nt!==null&&(nt.ref={name:Mt,style:Ze},Ge.push(nt))})}),Ge}(vt);$e=function(Ot){for(var Ge={},Mt=0;Mt<Ot.length;++Mt){var Ze=od(Ot[Mt]),nt=Ze.family,Ut=Ze.stretch,ft=Ze.style,Je=Ze.weight;Ge[nt]=Ge[nt]||{},Ge[nt][Ut]=Ge[nt][Ut]||{},Ge[nt][Ut][ft]=Ge[nt][Ut][ft]||{},Ge[nt][Ut][ft][Je]=Ze}return Ge}(pt.concat(Yt)),Ne=ut}return $e}(this.pdf,this.fontFaces),At=ze.map(function(Oe){return{family:Oe,stretch:"normal",weight:We,style:ct}}),ht=function(Oe,Yt,vt){for(var ut=(vt=vt||{}).defaultFontFamily||"times",pt=Object.assign({},Hy,vt.genericFontFamilies||{}),Ot=null,Ge=null,Mt=0;Mt<Yt.length;++Mt)if(pt[(Ot=od(Yt[Mt])).family]&&(Ot.family=pt[Ot.family]),Oe.hasOwnProperty(Ot.family)){Ge=Oe[Ot.family];break}if(!(Ge=Ge||Oe[ut]))throw new Error("Could not find a font-family for the rule '"+kp(Ot)+"' and default family '"+ut+"'.");if(Ge=function(Ze,nt){if(nt[Ze])return nt[Ze];var Ut=Ed[Ze],ft=Ut<=Ed.normal?-1:1,Je=vp(nt,$m,Ut,ft);if(!Je)throw new Error("Could not find a matching font-stretch value for "+Ze);return Je}(Ot.stretch,Ge),Ge=function(Ze,nt){if(nt[Ze])return nt[Ze];for(var Ut=Nm[Ze],ft=0;ft<Ut.length;++ft)if(nt[Ut[ft]])return nt[Ut[ft]];throw new Error("Could not find a matching font-style for "+Ze)}(Ot.style,Ge),!(Ge=function(Ze,nt){if(nt[Ze])return nt[Ze];if(Ze===400&&nt[500])return nt[500];if(Ze===500&&nt[400])return nt[400];var Ut=Uy[Ze],ft=vp(nt,Tm,Ut,Ze<400?-1:1);if(!ft)throw new Error("Could not find a matching font-weight for value "+Ze);return ft}(Ot.weight,Ge)))throw new Error("Failed to resolve a font for the rule '"+kp(Ot)+"'.");return Ge}(Ke,At);this.pdf.setFont(ht.ref.name,ht.ref.style)}else{var rt="";(We==="bold"||parseInt(We,10)>=700||ct==="bold")&&(rt="bold"),ct==="italic"&&(rt+="italic"),rt.length===0&&(rt="normal");for(var bt="",gt={arial:"Helvetica",Arial:"Helvetica",verdana:"Helvetica",Verdana:"Helvetica",helvetica:"Helvetica",Helvetica:"Helvetica","sans-serif":"Helvetica",fixed:"Courier",monospace:"Courier",terminal:"Courier",cursive:"Times",fantasy:"Times",serif:"Times"},De=0;De<ze.length;De++){if(this.pdf.internal.getFont(ze[De],rt,{noFallback:!0,disableWarning:!0})!==void 0){bt=ze[De];break}if(rt==="bolditalic"&&this.pdf.internal.getFont(ze[De],"bold",{noFallback:!0,disableWarning:!0})!==void 0)bt=ze[De],rt="bold";else if(this.pdf.internal.getFont(ze[De],"normal",{noFallback:!0,disableWarning:!0})!==void 0){bt=ze[De],rt="normal";break}}if(bt===""){for(var it=0;it<ze.length;it++)if(gt[ze[it]]){bt=gt[ze[it]];break}}bt=bt===""?"Times":bt,this.pdf.setFont(bt,rt)}}}}),Object.defineProperty(this,"globalCompositeOperation",{get:function(){return this.ctx.globalCompositeOperation},set:function(U){this.ctx.globalCompositeOperation=U}}),Object.defineProperty(this,"globalAlpha",{get:function(){return this.ctx.globalAlpha},set:function(U){this.ctx.globalAlpha=U}}),Object.defineProperty(this,"lineDashOffset",{get:function(){return this.ctx.lineDashOffset},set:function(U){this.ctx.lineDashOffset=U,ne.call(this)}}),Object.defineProperty(this,"lineDash",{get:function(){return this.ctx.lineDash},set:function(U){this.ctx.lineDash=U,ne.call(this)}}),Object.defineProperty(this,"ignoreClearRect",{get:function(){return this.ctx.ignoreClearRect},set:function(U){this.ctx.ignoreClearRect=!!U}})};g.prototype.setLineDash=function(y){this.lineDash=y},g.prototype.getLineDash=function(){return this.lineDash.length%2?this.lineDash.concat(this.lineDash):this.lineDash.slice()},g.prototype.fill=function(){k.call(this,"fill",!1)},g.prototype.stroke=function(){k.call(this,"stroke",!1)},g.prototype.beginPath=function(){this.path=[{type:"begin"}]},g.prototype.moveTo=function(y,B){if(isNaN(y)||isNaN(B))throw It.error("jsPDF.context2d.moveTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.moveTo");var W=this.ctx.transform.applyToPoint(new o(y,B));this.path.push({type:"mt",x:W.x,y:W.y}),this.ctx.lastPoint=new o(y,B)},g.prototype.closePath=function(){var y=new o(0,0),B=0;for(B=this.path.length-1;B!==-1;B--)if(this.path[B].type==="begin"&&jt(this.path[B+1])==="object"&&typeof this.path[B+1].x=="number"){y=new o(this.path[B+1].x,this.path[B+1].y);break}this.path.push({type:"close"}),this.ctx.lastPoint=new o(y.x,y.y)},g.prototype.lineTo=function(y,B){if(isNaN(y)||isNaN(B))throw It.error("jsPDF.context2d.lineTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.lineTo");var W=this.ctx.transform.applyToPoint(new o(y,B));this.path.push({type:"lt",x:W.x,y:W.y}),this.ctx.lastPoint=new o(W.x,W.y)},g.prototype.clip=function(){this.ctx.clip_path=JSON.parse(JSON.stringify(this.path)),k.call(this,null,!0)},g.prototype.quadraticCurveTo=function(y,B,W,J){if(isNaN(W)||isNaN(J)||isNaN(y)||isNaN(B))throw It.error("jsPDF.context2d.quadraticCurveTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.quadraticCurveTo");var V=this.ctx.transform.applyToPoint(new o(W,J)),re=this.ctx.transform.applyToPoint(new o(y,B));this.path.push({type:"qct",x1:re.x,y1:re.y,x:V.x,y:V.y}),this.ctx.lastPoint=new o(V.x,V.y)},g.prototype.bezierCurveTo=function(y,B,W,J,V,re){if(isNaN(V)||isNaN(re)||isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J))throw It.error("jsPDF.context2d.bezierCurveTo: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.bezierCurveTo");var fe=this.ctx.transform.applyToPoint(new o(V,re)),me=this.ctx.transform.applyToPoint(new o(y,B)),be=this.ctx.transform.applyToPoint(new o(W,J));this.path.push({type:"bct",x1:me.x,y1:me.y,x2:be.x,y2:be.y,x:fe.x,y:fe.y}),this.ctx.lastPoint=new o(fe.x,fe.y)},g.prototype.arc=function(y,B,W,J,V,re){if(isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J)||isNaN(V))throw It.error("jsPDF.context2d.arc: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.arc");if(re=!!re,!this.ctx.transform.isIdentity){var fe=this.ctx.transform.applyToPoint(new o(y,B));y=fe.x,B=fe.y;var me=this.ctx.transform.applyToPoint(new o(0,W)),be=this.ctx.transform.applyToPoint(new o(0,0));W=Math.sqrt(Math.pow(me.x-be.x,2)+Math.pow(me.y-be.y,2))}Math.abs(V-J)>=2*Math.PI&&(J=0,V=2*Math.PI),this.path.push({type:"arc",x:y,y:B,radius:W,startAngle:J,endAngle:V,counterclockwise:re})},g.prototype.arcTo=function(y,B,W,J,V){throw new Error("arcTo not implemented.")},g.prototype.rect=function(y,B,W,J){if(isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J))throw It.error("jsPDF.context2d.rect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.rect");this.moveTo(y,B),this.lineTo(y+W,B),this.lineTo(y+W,B+J),this.lineTo(y,B+J),this.lineTo(y,B),this.lineTo(y+W,B),this.lineTo(y,B)},g.prototype.fillRect=function(y,B,W,J){if(isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J))throw It.error("jsPDF.context2d.fillRect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.fillRect");if(!p.call(this)){var V={};this.lineCap!=="butt"&&(V.lineCap=this.lineCap,this.lineCap="butt"),this.lineJoin!=="miter"&&(V.lineJoin=this.lineJoin,this.lineJoin="miter"),this.beginPath(),this.rect(y,B,W,J),this.fill(),V.hasOwnProperty("lineCap")&&(this.lineCap=V.lineCap),V.hasOwnProperty("lineJoin")&&(this.lineJoin=V.lineJoin)}},g.prototype.strokeRect=function(y,B,W,J){if(isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J))throw It.error("jsPDF.context2d.strokeRect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.strokeRect");v.call(this)||(this.beginPath(),this.rect(y,B,W,J),this.stroke())},g.prototype.clearRect=function(y,B,W,J){if(isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J))throw It.error("jsPDF.context2d.clearRect: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.clearRect");this.ignoreClearRect||(this.fillStyle="#ffffff",this.fillRect(y,B,W,J))},g.prototype.save=function(y){y=typeof y!="boolean"||y;for(var B=this.pdf.internal.getCurrentPageInfo().pageNumber,W=0;W<this.pdf.internal.getNumberOfPages();W++)this.pdf.setPage(W+1),this.pdf.internal.out("q");if(this.pdf.setPage(B),y){this.ctx.fontSize=this.pdf.internal.getFontSize();var J=new f(this.ctx);this.ctxStack.push(this.ctx),this.ctx=J}},g.prototype.restore=function(y){y=typeof y!="boolean"||y;for(var B=this.pdf.internal.getCurrentPageInfo().pageNumber,W=0;W<this.pdf.internal.getNumberOfPages();W++)this.pdf.setPage(W+1),this.pdf.internal.out("Q");this.pdf.setPage(B),y&&this.ctxStack.length!==0&&(this.ctx=this.ctxStack.pop(),this.fillStyle=this.ctx.fillStyle,this.strokeStyle=this.ctx.strokeStyle,this.font=this.ctx.font,this.lineCap=this.ctx.lineCap,this.lineWidth=this.ctx.lineWidth,this.lineJoin=this.ctx.lineJoin,this.lineDash=this.ctx.lineDash,this.lineDashOffset=this.ctx.lineDashOffset)},g.prototype.toDataURL=function(){throw new Error("toDataUrl not implemented.")};var w=function(y){var B,W,J,V;if(y.isCanvasGradient===!0&&(y=y.getColor()),!y)return{r:0,g:0,b:0,a:0,style:y};if(/transparent|rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*0+\s*\)/.test(y))B=0,W=0,J=0,V=0;else{var re=/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/.exec(y);if(re!==null)B=parseInt(re[1]),W=parseInt(re[2]),J=parseInt(re[3]),V=1;else if((re=/rgba\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)/.exec(y))!==null)B=parseInt(re[1]),W=parseInt(re[2]),J=parseInt(re[3]),V=parseFloat(re[4]);else{if(V=1,typeof y=="string"&&y.charAt(0)!=="#"){var fe=new wm(y);y=fe.ok?fe.toHex():"#000000"}y.length===4?(B=y.substring(1,2),B+=B,W=y.substring(2,3),W+=W,J=y.substring(3,4),J+=J):(B=y.substring(1,3),W=y.substring(3,5),J=y.substring(5,7)),B=parseInt(B,16),W=parseInt(W,16),J=parseInt(J,16)}}return{r:B,g:W,b:J,a:V,style:y}},p=function(){return this.ctx.isFillTransparent||this.globalAlpha==0},v=function(){return!!(this.ctx.isStrokeTransparent||this.globalAlpha==0)};g.prototype.fillText=function(y,B,W,J){if(isNaN(B)||isNaN(W)||typeof y!="string")throw It.error("jsPDF.context2d.fillText: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.fillText");if(J=isNaN(J)?void 0:J,!p.call(this)){var V=Q(this.ctx.transform.rotation),re=this.ctx.transform.scaleX;j.call(this,{text:y,x:B,y:W,scale:re,angle:V,align:this.textAlign,maxWidth:J})}},g.prototype.strokeText=function(y,B,W,J){if(isNaN(B)||isNaN(W)||typeof y!="string")throw It.error("jsPDF.context2d.strokeText: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.strokeText");if(!v.call(this)){J=isNaN(J)?void 0:J;var V=Q(this.ctx.transform.rotation),re=this.ctx.transform.scaleX;j.call(this,{text:y,x:B,y:W,scale:re,renderingMode:"stroke",angle:V,align:this.textAlign,maxWidth:J})}},g.prototype.measureText=function(y){if(typeof y!="string")throw It.error("jsPDF.context2d.measureText: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.measureText");var B=this.pdf,W=this.pdf.internal.scaleFactor,J=B.internal.getFontSize(),V=B.getStringUnitWidth(y)*J/B.internal.scaleFactor;return new function(re){var fe=(re=re||{}).width||0;return Object.defineProperty(this,"width",{get:function(){return fe}}),this}({width:V*=Math.round(96*W/72*1e4)/1e4})},g.prototype.scale=function(y,B){if(isNaN(y)||isNaN(B))throw It.error("jsPDF.context2d.scale: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.scale");var W=new d(y,0,0,B,0,0);this.ctx.transform=this.ctx.transform.multiply(W)},g.prototype.rotate=function(y){if(isNaN(y))throw It.error("jsPDF.context2d.rotate: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.rotate");var B=new d(Math.cos(y),Math.sin(y),-Math.sin(y),Math.cos(y),0,0);this.ctx.transform=this.ctx.transform.multiply(B)},g.prototype.translate=function(y,B){if(isNaN(y)||isNaN(B))throw It.error("jsPDF.context2d.translate: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.translate");var W=new d(1,0,0,1,y,B);this.ctx.transform=this.ctx.transform.multiply(W)},g.prototype.transform=function(y,B,W,J,V,re){if(isNaN(y)||isNaN(B)||isNaN(W)||isNaN(J)||isNaN(V)||isNaN(re))throw It.error("jsPDF.context2d.transform: Invalid arguments",arguments),new Error("Invalid arguments passed to jsPDF.context2d.transform");var fe=new d(y,B,W,J,V,re);this.ctx.transform=this.ctx.transform.multiply(fe)},g.prototype.setTransform=function(y,B,W,J,V,re){y=isNaN(y)?1:y,B=isNaN(B)?0:B,W=isNaN(W)?0:W,J=isNaN(J)?1:J,V=isNaN(V)?0:V,re=isNaN(re)?0:re,this.ctx.transform=new d(y,B,W,J,V,re)};var b=function(){return this.margin[0]>0||this.margin[1]>0||this.margin[2]>0||this.margin[3]>0};g.prototype.drawImage=function(y,B,W,J,V,re,fe,me,be){var Le=this.pdf.getImageProperties(y),$e=1,Ne=1,He=1,U=1;J!==void 0&&me!==void 0&&(He=me/J,U=be/V,$e=Le.width/J*me/J,Ne=Le.height/V*be/V),re===void 0&&(re=B,fe=W,B=0,W=0),J!==void 0&&me===void 0&&(me=J,be=V),J===void 0&&me===void 0&&(me=Le.width,be=Le.height);var Pe=this.ctx.transform.decompose(),ct=Q(Pe.rotate.shx),We=new d,Se=(We=(We=(We=We.multiply(Pe.translate)).multiply(Pe.skew)).multiply(Pe.scale)).applyToRectangle(new l(re-B*He,fe-W*U,J*$e,V*Ne));if(this.autoPaging){for(var Ve,je=A.call(this,Se),ze=[],Ke=0;Ke<je.length;Ke+=1)ze.indexOf(je[Ke])===-1&&ze.push(je[Ke]);S(ze);for(var At=ze[0],ht=ze[ze.length-1],rt=At;rt<ht+1;rt++){this.pdf.setPage(rt);var bt=this.pdf.internal.pageSize.width-this.margin[3]-this.margin[1],gt=rt===1?this.posY+this.margin[0]:this.margin[0],De=this.pdf.internal.pageSize.height-this.posY-this.margin[0]-this.margin[2],it=this.pdf.internal.pageSize.height-this.margin[0]-this.margin[2],Oe=rt===1?0:De+(rt-2)*it;if(this.ctx.clip_path.length!==0){var Yt=this.path;Ve=JSON.parse(JSON.stringify(this.ctx.clip_path)),this.path=_(Ve,this.posX+this.margin[3],-Oe+gt+this.ctx.prevPageLastElemOffset),$.call(this,"fill",!0),this.path=Yt}var vt=JSON.parse(JSON.stringify(Se));vt=_([vt],this.posX+this.margin[3],-Oe+gt+this.ctx.prevPageLastElemOffset)[0];var ut=(rt>At||rt<ht)&&b.call(this);ut&&(this.pdf.saveGraphicsState(),this.pdf.rect(this.margin[3],this.margin[0],bt,it,null).clip().discardPath()),this.pdf.addImage(y,"JPEG",vt.x,vt.y,vt.w,vt.h,null,null,ct),ut&&this.pdf.restoreGraphicsState()}}else this.pdf.addImage(y,"JPEG",Se.x,Se.y,Se.w,Se.h,null,null,ct)};var A=function(y,B,W){var J=[];B=B||this.pdf.internal.pageSize.width,W=W||this.pdf.internal.pageSize.height-this.margin[0]-this.margin[2];var V=this.posY+this.ctx.prevPageLastElemOffset;switch(y.type){default:case"mt":case"lt":J.push(Math.floor((y.y+V)/W)+1);break;case"arc":J.push(Math.floor((y.y+V-y.radius)/W)+1),J.push(Math.floor((y.y+V+y.radius)/W)+1);break;case"qct":var re=pe(this.ctx.lastPoint.x,this.ctx.lastPoint.y,y.x1,y.y1,y.x,y.y);J.push(Math.floor((re.y+V)/W)+1),J.push(Math.floor((re.y+re.h+V)/W)+1);break;case"bct":var fe=ae(this.ctx.lastPoint.x,this.ctx.lastPoint.y,y.x1,y.y1,y.x2,y.y2,y.x,y.y);J.push(Math.floor((fe.y+V)/W)+1),J.push(Math.floor((fe.y+fe.h+V)/W)+1);break;case"rect":J.push(Math.floor((y.y+V)/W)+1),J.push(Math.floor((y.y+y.h+V)/W)+1)}for(var me=0;me<J.length;me+=1)for(;this.pdf.internal.getNumberOfPages()<J[me];)L.call(this);return J},L=function(){var y=this.fillStyle,B=this.strokeStyle,W=this.font,J=this.lineCap,V=this.lineWidth,re=this.lineJoin;this.pdf.addPage(),this.fillStyle=y,this.strokeStyle=B,this.font=W,this.lineCap=J,this.lineWidth=V,this.lineJoin=re},_=function(y,B,W){for(var J=0;J<y.length;J++)switch(y[J].type){case"bct":y[J].x2+=B,y[J].y2+=W;case"qct":y[J].x1+=B,y[J].y1+=W;default:y[J].x+=B,y[J].y+=W}return y},S=function(y){return y.sort(function(B,W){return B-W})},k=function(y,B){var W=this.fillStyle,J=this.strokeStyle,V=this.lineCap,re=this.lineWidth,fe=Math.abs(re*this.ctx.transform.scaleX),me=this.lineJoin;if(this.autoPaging){for(var be,Le,$e=JSON.parse(JSON.stringify(this.path)),Ne=JSON.parse(JSON.stringify(this.path)),He=[],U=0;U<Ne.length;U++)if(Ne[U].x!==void 0)for(var Pe=A.call(this,Ne[U]),ct=0;ct<Pe.length;ct+=1)He.indexOf(Pe[ct])===-1&&He.push(Pe[ct]);for(var We=0;We<He.length;We++)for(;this.pdf.internal.getNumberOfPages()<He[We];)L.call(this);S(He);for(var Se=He[0],Ve=He[He.length-1],je=Se;je<Ve+1;je++){this.pdf.setPage(je),this.fillStyle=W,this.strokeStyle=J,this.lineCap=V,this.lineWidth=fe,this.lineJoin=me;var ze=this.pdf.internal.pageSize.width-this.margin[3]-this.margin[1],Ke=je===1?this.posY+this.margin[0]:this.margin[0],At=this.pdf.internal.pageSize.height-this.posY-this.margin[0]-this.margin[2],ht=this.pdf.internal.pageSize.height-this.margin[0]-this.margin[2],rt=je===1?0:At+(je-2)*ht;if(this.ctx.clip_path.length!==0){var bt=this.path;be=JSON.parse(JSON.stringify(this.ctx.clip_path)),this.path=_(be,this.posX+this.margin[3],-rt+Ke+this.ctx.prevPageLastElemOffset),$.call(this,y,!0),this.path=bt}if(Le=JSON.parse(JSON.stringify($e)),this.path=_(Le,this.posX+this.margin[3],-rt+Ke+this.ctx.prevPageLastElemOffset),B===!1||je===0){var gt=(je>Se||je<Ve)&&b.call(this);gt&&(this.pdf.saveGraphicsState(),this.pdf.rect(this.margin[3],this.margin[0],ze,ht,null).clip().discardPath()),$.call(this,y,B),gt&&this.pdf.restoreGraphicsState()}this.lineWidth=re}this.path=$e}else this.lineWidth=fe,$.call(this,y,B),this.lineWidth=re},$=function(y,B){if((y!=="stroke"||B||!v.call(this))&&(y==="stroke"||B||!p.call(this))){for(var W,J,V=[],re=this.path,fe=0;fe<re.length;fe++){var me=re[fe];switch(me.type){case"begin":V.push({begin:!0});break;case"close":V.push({close:!0});break;case"mt":V.push({start:me,deltas:[],abs:[]});break;case"lt":var be=V.length;if(re[fe-1]&&!isNaN(re[fe-1].x)&&(W=[me.x-re[fe-1].x,me.y-re[fe-1].y],be>0)){for(;be>=0;be--)if(V[be-1].close!==!0&&V[be-1].begin!==!0){V[be-1].deltas.push(W),V[be-1].abs.push(me);break}}break;case"bct":W=[me.x1-re[fe-1].x,me.y1-re[fe-1].y,me.x2-re[fe-1].x,me.y2-re[fe-1].y,me.x-re[fe-1].x,me.y-re[fe-1].y],V[V.length-1].deltas.push(W);break;case"qct":var Le=re[fe-1].x+2/3*(me.x1-re[fe-1].x),$e=re[fe-1].y+2/3*(me.y1-re[fe-1].y),Ne=me.x+2/3*(me.x1-me.x),He=me.y+2/3*(me.y1-me.y),U=me.x,Pe=me.y;W=[Le-re[fe-1].x,$e-re[fe-1].y,Ne-re[fe-1].x,He-re[fe-1].y,U-re[fe-1].x,Pe-re[fe-1].y],V[V.length-1].deltas.push(W);break;case"arc":V.push({deltas:[],abs:[],arc:!0}),Array.isArray(V[V.length-1].abs)&&V[V.length-1].abs.push(me)}}J=B?null:y==="stroke"?"stroke":"fill";for(var ct=!1,We=0;We<V.length;We++)if(V[We].arc)for(var Se=V[We].abs,Ve=0;Ve<Se.length;Ve++){var je=Se[Ve];je.type==="arc"?D.call(this,je.x,je.y,je.radius,je.startAngle,je.endAngle,je.counterclockwise,void 0,B,!ct):O.call(this,je.x,je.y),ct=!0}else if(V[We].close===!0)this.pdf.internal.out("h"),ct=!1;else if(V[We].begin!==!0){var ze=V[We].start.x,Ke=V[We].start.y;q.call(this,V[We].deltas,ze,Ke),ct=!0}J&&R.call(this,J),B&&Y.call(this)}},M=function(y){var B=this.pdf.internal.getFontSize()/this.pdf.internal.scaleFactor,W=B*(this.pdf.internal.getLineHeightFactor()-1);switch(this.ctx.textBaseline){case"bottom":return y-W;case"top":return y+B-W;case"hanging":return y+B-2*W;case"middle":return y+B/2-W;default:return y}},H=function(y){return y+this.pdf.internal.getFontSize()/this.pdf.internal.scaleFactor*(this.pdf.internal.getLineHeightFactor()-1)};g.prototype.createLinearGradient=function(){var y=function(){};return y.colorStops=[],y.addColorStop=function(B,W){this.colorStops.push([B,W])},y.getColor=function(){return this.colorStops.length===0?"#000000":this.colorStops[0][1]},y.isCanvasGradient=!0,y},g.prototype.createPattern=function(){return this.createLinearGradient()},g.prototype.createRadialGradient=function(){return this.createLinearGradient()};var D=function(y,B,W,J,V,re,fe,me,be){for(var Le=se.call(this,W,J,V,re),$e=0;$e<Le.length;$e++){var Ne=Le[$e];$e===0&&(be?T.call(this,Ne.x1+y,Ne.y1+B):O.call(this,Ne.x1+y,Ne.y1+B)),Z.call(this,y,B,Ne.x2,Ne.y2,Ne.x3,Ne.y3,Ne.x4,Ne.y4)}me?Y.call(this):R.call(this,fe)},R=function(y){switch(y){case"stroke":this.pdf.internal.out("S");break;case"fill":this.pdf.internal.out("f")}},Y=function(){this.pdf.clip(),this.pdf.discardPath()},T=function(y,B){this.pdf.internal.out(a(y)+" "+r(B)+" m")},j=function(y){var B;switch(y.align){case"right":case"end":B="right";break;case"center":B="center";break;default:B="left"}var W,J,V,re=this.pdf.getTextDimensions(y.text),fe=M.call(this,y.y),me=H.call(this,fe)-re.h,be=this.ctx.transform.applyToPoint(new o(y.x,fe));if(this.autoPaging){var Le=this.ctx.transform.decompose(),$e=new d;$e=($e=($e=$e.multiply(Le.translate)).multiply(Le.skew)).multiply(Le.scale);for(var Ne=this.ctx.transform.applyToRectangle(new l(y.x,fe,re.w,re.h)),He=$e.applyToRectangle(new l(y.x,me,re.w,re.h)),U=A.call(this,He),Pe=[],ct=0;ct<U.length;ct+=1)Pe.indexOf(U[ct])===-1&&Pe.push(U[ct]);S(Pe);for(var We=Pe[0],Se=Pe[Pe.length-1],Ve=We;Ve<Se+1;Ve++){this.pdf.setPage(Ve);var je=Ve===1?this.posY+this.margin[0]:this.margin[0],ze=this.pdf.internal.pageSize.height-this.posY-this.margin[0]-this.margin[2],Ke=this.pdf.internal.pageSize.height-this.margin[2],At=Ke-this.margin[0],ht=this.pdf.internal.pageSize.width-this.margin[1],rt=ht-this.margin[3],bt=Ve===1?0:ze+(Ve-2)*At;if(this.ctx.clip_path.length!==0){var gt=this.path;W=JSON.parse(JSON.stringify(this.ctx.clip_path)),this.path=_(W,this.posX+this.margin[3],-1*bt+je),$.call(this,"fill",!0),this.path=gt}var De=_([JSON.parse(JSON.stringify(He))],this.posX+this.margin[3],-bt+je+this.ctx.prevPageLastElemOffset)[0];y.scale>=.01&&(J=this.pdf.internal.getFontSize(),this.pdf.setFontSize(J*y.scale),V=this.lineWidth,this.lineWidth=V*y.scale);var it=this.autoPaging!=="text";if(it||De.y+De.h<=Ke){if(it||De.y>=je&&De.x<=ht){var Oe=it?y.text:this.pdf.splitTextToSize(y.text,y.maxWidth||ht-De.x)[0],Yt=_([JSON.parse(JSON.stringify(Ne))],this.posX+this.margin[3],-bt+je+this.ctx.prevPageLastElemOffset)[0],vt=it&&(Ve>We||Ve<Se)&&b.call(this);vt&&(this.pdf.saveGraphicsState(),this.pdf.rect(this.margin[3],this.margin[0],rt,At,null).clip().discardPath()),this.pdf.text(Oe,Yt.x,Yt.y,{angle:y.angle,align:B,renderingMode:y.renderingMode}),vt&&this.pdf.restoreGraphicsState()}}else De.y<Ke&&(this.ctx.prevPageLastElemOffset+=Ke-De.y);y.scale>=.01&&(this.pdf.setFontSize(J),this.lineWidth=V)}}else y.scale>=.01&&(J=this.pdf.internal.getFontSize(),this.pdf.setFontSize(J*y.scale),V=this.lineWidth,this.lineWidth=V*y.scale),this.pdf.text(y.text,be.x+this.posX,be.y+this.posY,{angle:y.angle,align:B,renderingMode:y.renderingMode,maxWidth:y.maxWidth}),y.scale>=.01&&(this.pdf.setFontSize(J),this.lineWidth=V)},O=function(y,B,W,J){W=W||0,J=J||0,this.pdf.internal.out(a(y+W)+" "+r(B+J)+" l")},q=function(y,B,W){return this.pdf.lines(y,B,W,null,null)},Z=function(y,B,W,J,V,re,fe,me){this.pdf.internal.out([e(n(W+y)),e(s(J+B)),e(n(V+y)),e(s(re+B)),e(n(fe+y)),e(s(me+B)),"c"].join(" "))},se=function(y,B,W,J){for(var V=2*Math.PI,re=Math.PI/2;B>W;)B-=V;var fe=Math.abs(W-B);fe<V&&J&&(fe=V-fe);for(var me=[],be=J?-1:1,Le=B;fe>1e-5;){var $e=Le+be*Math.min(fe,re);me.push(ce.call(this,y,Le,$e)),fe-=Math.abs($e-Le),Le=$e}return me},ce=function(y,B,W){var J=(W-B)/2,V=y*Math.cos(J),re=y*Math.sin(J),fe=V,me=-re,be=fe*fe+me*me,Le=be+fe*V+me*re,$e=4/3*(Math.sqrt(2*be*Le)-Le)/(fe*re-me*V),Ne=fe-$e*me,He=me+$e*fe,U=Ne,Pe=-He,ct=J+B,We=Math.cos(ct),Se=Math.sin(ct);return{x1:y*Math.cos(B),y1:y*Math.sin(B),x2:Ne*We-He*Se,y2:Ne*Se+He*We,x3:U*We-Pe*Se,y3:U*Se+Pe*We,x4:y*Math.cos(W),y4:y*Math.sin(W)}},Q=function(y){return 180*y/Math.PI},pe=function(y,B,W,J,V,re){var fe=y+.5*(W-y),me=B+.5*(J-B),be=V+.5*(W-V),Le=re+.5*(J-re),$e=Math.min(y,V,fe,be),Ne=Math.max(y,V,fe,be),He=Math.min(B,re,me,Le),U=Math.max(B,re,me,Le);return new l($e,He,Ne-$e,U-He)},ae=function(y,B,W,J,V,re,fe,me){var be,Le,$e,Ne,He,U,Pe,ct,We,Se,Ve,je,ze,Ke,At=W-y,ht=J-B,rt=V-W,bt=re-J,gt=fe-V,De=me-re;for(Le=0;Le<41;Le++)We=(Pe=($e=y+(be=Le/40)*At)+be*((He=W+be*rt)-$e))+be*(He+be*(V+be*gt-He)-Pe),Se=(ct=(Ne=B+be*ht)+be*((U=J+be*bt)-Ne))+be*(U+be*(re+be*De-U)-ct),Le==0?(Ve=We,je=Se,ze=We,Ke=Se):(Ve=Math.min(Ve,We),je=Math.min(je,Se),ze=Math.max(ze,We),Ke=Math.max(Ke,Se));return new l(Math.round(Ve),Math.round(je),Math.round(ze-Ve),Math.round(Ke-je))},ne=function(){if(this.prevLineDash||this.ctx.lineDash.length||this.ctx.lineDashOffset){var y,B,W=(y=this.ctx.lineDash,B=this.ctx.lineDashOffset,JSON.stringify({lineDash:y,lineDashOffset:B}));this.prevLineDash!==W&&(this.pdf.setLineDash(this.ctx.lineDash,this.ctx.lineDashOffset),this.prevLineDash=W)}}})(Be.API),function(t){var e=function(o){var l,d,c,f,g,w,p,v,b,A;for(d=[],c=0,f=(o+=l="\0\0\0\0".slice(o.length%4||4)).length;f>c;c+=4)(g=(o.charCodeAt(c)<<24)+(o.charCodeAt(c+1)<<16)+(o.charCodeAt(c+2)<<8)+o.charCodeAt(c+3))!==0?(w=(g=((g=((g=((g=(g-(A=g%85))/85)-(b=g%85))/85)-(v=g%85))/85)-(p=g%85))/85)%85,d.push(w+33,p+33,v+33,b+33,A+33)):d.push(122);return function(L,_){for(var S=_;S>0;S--)L.pop()}(d,l.length),String.fromCharCode.apply(String,d)+"~>"},a=function(o){var l,d,c,f,g,w=String,p="length",v=255,b="charCodeAt",A="slice",L="replace";for(o[A](-2),o=o[A](0,-2)[L](/\s/g,"")[L]("z","!!!!!"),c=[],f=0,g=(o+=l="uuuuu"[A](o[p]%5||5))[p];g>f;f+=5)d=52200625*(o[b](f)-33)+614125*(o[b](f+1)-33)+7225*(o[b](f+2)-33)+85*(o[b](f+3)-33)+(o[b](f+4)-33),c.push(v&d>>24,v&d>>16,v&d>>8,v&d);return function(_,S){for(var k=S;k>0;k--)_.pop()}(c,l[p]),w.fromCharCode.apply(w,c)},r=function(o){return o.split("").map(function(l){return("0"+l.charCodeAt().toString(16)).slice(-2)}).join("")+">"},n=function(o){var l=new RegExp(/^([0-9A-Fa-f]{2})+$/);if((o=o.replace(/\s/g,"")).indexOf(">")!==-1&&(o=o.substr(0,o.indexOf(">"))),o.length%2&&(o+="0"),l.test(o)===!1)return"";for(var d="",c=0;c<o.length;c+=2)d+=String.fromCharCode("0x"+(o[c]+o[c+1]));return d},s=function(o){for(var l=new Uint8Array(o.length),d=o.length;d--;)l[d]=o.charCodeAt(d);return(l=Ld(l)).reduce(function(c,f){return c+String.fromCharCode(f)},"")};t.processDataByFilters=function(o,l){var d=0,c=o||"",f=[];for(typeof(l=l||[])=="string"&&(l=[l]),d=0;d<l.length;d+=1)switch(l[d]){case"ASCII85Decode":case"/ASCII85Decode":c=a(c),f.push("/ASCII85Encode");break;case"ASCII85Encode":case"/ASCII85Encode":c=e(c),f.push("/ASCII85Decode");break;case"ASCIIHexDecode":case"/ASCIIHexDecode":c=n(c),f.push("/ASCIIHexEncode");break;case"ASCIIHexEncode":case"/ASCIIHexEncode":c=r(c),f.push("/ASCIIHexDecode");break;case"FlateEncode":case"/FlateEncode":c=s(c),f.push("/FlateDecode");break;default:throw new Error('The filter: "'+l[d]+'" is not implemented')}return{data:c,reverseChain:f.reverse().join(" ")}}}(Be.API),function(t){t.loadFile=function(e,a,r){return function(n,s,o){s=s!==!1,o=typeof o=="function"?o:function(){};var l=void 0;try{l=function(d,c,f){var g=new XMLHttpRequest,w=0,p=function(v){var b=v.length,A=[],L=String.fromCharCode;for(w=0;w<b;w+=1)A.push(L(255&v.charCodeAt(w)));return A.join("")};if(g.open("GET",d,!c),g.overrideMimeType("text/plain; charset=x-user-defined"),c===!1&&(g.onload=function(){g.status===200?f(p(this.responseText)):f(void 0)}),g.send(null),c&&g.status===200)return p(g.responseText)}(n,s,o)}catch{}return l}(e,a,r)},t.loadImageFile=t.loadFile}(Be.API),function(t){function e(){return(Qe.html2canvas?Promise.resolve(Qe.html2canvas):Hl(()=>import("./html2canvas.esm-CBrSDip1.js"),[])).catch(function(l){return Promise.reject(new Error("Could not load html2canvas: "+l))}).then(function(l){return l.default?l.default:l})}function a(){return(Qe.DOMPurify?Promise.resolve(Qe.DOMPurify):Hl(()=>import("./purify.es-B6FQ9oRL.js"),[])).catch(function(l){return Promise.reject(new Error("Could not load dompurify: "+l))}).then(function(l){return l.default?l.default:l})}var r=function(l){var d=jt(l);return d==="undefined"?"undefined":d==="string"||l instanceof String?"string":d==="number"||l instanceof Number?"number":d==="function"||l instanceof Function?"function":l&&l.constructor===Array?"array":l&&l.nodeType===1?"element":d==="object"?"object":"unknown"},n=function(l,d){var c=document.createElement(l);for(var f in d.className&&(c.className=d.className),d.innerHTML&&d.dompurify&&(c.innerHTML=d.dompurify.sanitize(d.innerHTML)),d.style)c.style[f]=d.style[f];return c},s=function l(d,c){for(var f=d.nodeType===3?document.createTextNode(d.nodeValue):d.cloneNode(!1),g=d.firstChild;g;g=g.nextSibling)c!==!0&&g.nodeType===1&&g.nodeName==="SCRIPT"||f.appendChild(l(g,c));return d.nodeType===1&&(d.nodeName==="CANVAS"?(f.width=d.width,f.height=d.height,f.getContext("2d").drawImage(d,0,0)):d.nodeName!=="TEXTAREA"&&d.nodeName!=="SELECT"||(f.value=d.value),f.addEventListener("load",function(){f.scrollTop=d.scrollTop,f.scrollLeft=d.scrollLeft},!0)),f},o=function l(d){var c=Object.assign(l.convert(Promise.resolve()),JSON.parse(JSON.stringify(l.template))),f=l.convert(Promise.resolve(),c);return(f=f.setProgress(1,l,1,[l])).set(d)};(o.prototype=Object.create(Promise.prototype)).constructor=o,o.convert=function(l,d){return l.__proto__=d||o.prototype,l},o.template={prop:{src:null,container:null,overlay:null,canvas:null,img:null,pdf:null,pageSize:null,callback:function(){}},progress:{val:0,state:null,n:0,stack:[]},opt:{filename:"file.pdf",margin:[0,0,0,0],enableLinks:!0,x:0,y:0,html2canvas:{},jsPDF:{},backgroundColor:"transparent"}},o.prototype.from=function(l,d){return this.then(function(){switch(d=d||function(c){switch(r(c)){case"string":return"string";case"element":return c.nodeName.toLowerCase()==="canvas"?"canvas":"element";default:return"unknown"}}(l),d){case"string":return this.then(a).then(function(c){return this.set({src:n("div",{innerHTML:l,dompurify:c})})});case"element":return this.set({src:l});case"canvas":return this.set({canvas:l});case"img":return this.set({img:l});default:return this.error("Unknown source type.")}})},o.prototype.to=function(l){switch(l){case"container":return this.toContainer();case"canvas":return this.toCanvas();case"img":return this.toImg();case"pdf":return this.toPdf();default:return this.error("Invalid target.")}},o.prototype.toContainer=function(){return this.thenList([function(){return this.prop.src||this.error("Cannot duplicate - no source HTML.")},function(){return this.prop.pageSize||this.setPageSize()}]).then(function(){var l={position:"relative",display:"inline-block",width:(typeof this.opt.width!="number"||isNaN(this.opt.width)||typeof this.opt.windowWidth!="number"||isNaN(this.opt.windowWidth)?Math.max(this.prop.src.clientWidth,this.prop.src.scrollWidth,this.prop.src.offsetWidth):this.opt.windowWidth)+"px",left:0,right:0,top:0,margin:"auto",backgroundColor:this.opt.backgroundColor},d=s(this.prop.src,this.opt.html2canvas.javascriptEnabled);d.tagName==="BODY"&&(l.height=Math.max(document.body.scrollHeight,document.body.offsetHeight,document.documentElement.clientHeight,document.documentElement.scrollHeight,document.documentElement.offsetHeight)+"px"),this.prop.overlay=n("div",{className:"html2pdf__overlay",style:{position:"fixed",overflow:"hidden",zIndex:1e3,left:"-100000px",right:0,bottom:0,top:0}}),this.prop.container=n("div",{className:"html2pdf__container",style:l}),this.prop.container.appendChild(d),this.prop.container.firstChild.appendChild(n("div",{style:{clear:"both",border:"0 none transparent",margin:0,padding:0,height:0}})),this.prop.container.style.float="none",this.prop.overlay.appendChild(this.prop.container),document.body.appendChild(this.prop.overlay),this.prop.container.firstChild.style.position="relative",this.prop.container.height=Math.max(this.prop.container.firstChild.clientHeight,this.prop.container.firstChild.scrollHeight,this.prop.container.firstChild.offsetHeight)+"px"})},o.prototype.toCanvas=function(){var l=[function(){return document.body.contains(this.prop.container)||this.toContainer()}];return this.thenList(l).then(e).then(function(d){var c=Object.assign({},this.opt.html2canvas);return delete c.onrendered,d(this.prop.container,c)}).then(function(d){(this.opt.html2canvas.onrendered||function(){})(d),this.prop.canvas=d,document.body.removeChild(this.prop.overlay)})},o.prototype.toContext2d=function(){var l=[function(){return document.body.contains(this.prop.container)||this.toContainer()}];return this.thenList(l).then(e).then(function(d){var c=this.opt.jsPDF,f=this.opt.fontFaces,g=typeof this.opt.width!="number"||isNaN(this.opt.width)||typeof this.opt.windowWidth!="number"||isNaN(this.opt.windowWidth)?1:this.opt.width/this.opt.windowWidth,w=Object.assign({async:!0,allowTaint:!0,scale:g,scrollX:this.opt.scrollX||0,scrollY:this.opt.scrollY||0,backgroundColor:"#ffffff",imageTimeout:15e3,logging:!0,proxy:null,removeContainer:!0,foreignObjectRendering:!1,useCORS:!1},this.opt.html2canvas);if(delete w.onrendered,c.context2d.autoPaging=this.opt.autoPaging===void 0||this.opt.autoPaging,c.context2d.posX=this.opt.x,c.context2d.posY=this.opt.y,c.context2d.margin=this.opt.margin,c.context2d.fontFaces=f,f)for(var p=0;p<f.length;++p){var v=f[p],b=v.src.find(function(A){return A.format==="truetype"});b&&c.addFont(b.url,v.ref.name,v.ref.style)}return w.windowHeight=w.windowHeight||0,w.windowHeight=w.windowHeight==0?Math.max(this.prop.container.clientHeight,this.prop.container.scrollHeight,this.prop.container.offsetHeight):w.windowHeight,c.context2d.save(!0),d(this.prop.container,w)}).then(function(d){this.opt.jsPDF.context2d.restore(!0),(this.opt.html2canvas.onrendered||function(){})(d),this.prop.canvas=d,document.body.removeChild(this.prop.overlay)})},o.prototype.toImg=function(){return this.thenList([function(){return this.prop.canvas||this.toCanvas()}]).then(function(){var l=this.prop.canvas.toDataURL("image/"+this.opt.image.type,this.opt.image.quality);this.prop.img=document.createElement("img"),this.prop.img.src=l})},o.prototype.toPdf=function(){return this.thenList([function(){return this.toContext2d()}]).then(function(){this.prop.pdf=this.prop.pdf||this.opt.jsPDF})},o.prototype.output=function(l,d,c){return(c=c||"pdf").toLowerCase()==="img"||c.toLowerCase()==="image"?this.outputImg(l,d):this.outputPdf(l,d)},o.prototype.outputPdf=function(l,d){return this.thenList([function(){return this.prop.pdf||this.toPdf()}]).then(function(){return this.prop.pdf.output(l,d)})},o.prototype.outputImg=function(l){return this.thenList([function(){return this.prop.img||this.toImg()}]).then(function(){switch(l){case void 0:case"img":return this.prop.img;case"datauristring":case"dataurlstring":return this.prop.img.src;case"datauri":case"dataurl":return document.location.href=this.prop.img.src;default:throw'Image output type "'+l+'" is not supported.'}})},o.prototype.save=function(l){return this.thenList([function(){return this.prop.pdf||this.toPdf()}]).set(l?{filename:l}:null).then(function(){this.prop.pdf.save(this.opt.filename)})},o.prototype.doCallback=function(){return this.thenList([function(){return this.prop.pdf||this.toPdf()}]).then(function(){this.prop.callback(this.prop.pdf)})},o.prototype.set=function(l){if(r(l)!=="object")return this;var d=Object.keys(l||{}).map(function(c){if(c in o.template.prop)return function(){this.prop[c]=l[c]};switch(c){case"margin":return this.setMargin.bind(this,l.margin);case"jsPDF":return function(){return this.opt.jsPDF=l.jsPDF,this.setPageSize()};case"pageSize":return this.setPageSize.bind(this,l.pageSize);default:return function(){this.opt[c]=l[c]}}},this);return this.then(function(){return this.thenList(d)})},o.prototype.get=function(l,d){return this.then(function(){var c=l in o.template.prop?this.prop[l]:this.opt[l];return d?d(c):c})},o.prototype.setMargin=function(l){return this.then(function(){switch(r(l)){case"number":l=[l,l,l,l];case"array":if(l.length===2&&(l=[l[0],l[1],l[0],l[1]]),l.length===4)break;default:return this.error("Invalid margin array.")}this.opt.margin=l}).then(this.setPageSize)},o.prototype.setPageSize=function(l){function d(c,f){return Math.floor(c*f/72*96)}return this.then(function(){(l=l||Be.getPageSize(this.opt.jsPDF)).hasOwnProperty("inner")||(l.inner={width:l.width-this.opt.margin[1]-this.opt.margin[3],height:l.height-this.opt.margin[0]-this.opt.margin[2]},l.inner.px={width:d(l.inner.width,l.k),height:d(l.inner.height,l.k)},l.inner.ratio=l.inner.height/l.inner.width),this.prop.pageSize=l})},o.prototype.setProgress=function(l,d,c,f){return l!=null&&(this.progress.val=l),d!=null&&(this.progress.state=d),c!=null&&(this.progress.n=c),f!=null&&(this.progress.stack=f),this.progress.ratio=this.progress.val/this.progress.state,this},o.prototype.updateProgress=function(l,d,c,f){return this.setProgress(l?this.progress.val+l:null,d||null,c?this.progress.n+c:null,f?this.progress.stack.concat(f):null)},o.prototype.then=function(l,d){var c=this;return this.thenCore(l,d,function(f,g){return c.updateProgress(null,null,1,[f]),Promise.prototype.then.call(this,function(w){return c.updateProgress(null,f),w}).then(f,g).then(function(w){return c.updateProgress(1),w})})},o.prototype.thenCore=function(l,d,c){c=c||Promise.prototype.then;var f=this;l&&(l=l.bind(f)),d&&(d=d.bind(f));var g=Promise.toString().indexOf("[native code]")!==-1&&Promise.name==="Promise"?f:o.convert(Object.assign({},f),Promise.prototype),w=c.call(g,l,d);return o.convert(w,f.__proto__)},o.prototype.thenExternal=function(l,d){return Promise.prototype.then.call(this,l,d)},o.prototype.thenList=function(l){var d=this;return l.forEach(function(c){d=d.thenCore(c)}),d},o.prototype.catch=function(l){l&&(l=l.bind(this));var d=Promise.prototype.catch.call(this,l);return o.convert(d,this)},o.prototype.catchExternal=function(l){return Promise.prototype.catch.call(this,l)},o.prototype.error=function(l){return this.then(function(){throw new Error(l)})},o.prototype.using=o.prototype.set,o.prototype.saveAs=o.prototype.save,o.prototype.export=o.prototype.output,o.prototype.run=o.prototype.then,Be.getPageSize=function(l,d,c){if(jt(l)==="object"){var f=l;l=f.orientation,d=f.unit||d,c=f.format||c}d=d||"mm",c=c||"a4",l=(""+(l||"P")).toLowerCase();var g,w=(""+c).toLowerCase(),p={a0:[2383.94,3370.39],a1:[1683.78,2383.94],a2:[1190.55,1683.78],a3:[841.89,1190.55],a4:[595.28,841.89],a5:[419.53,595.28],a6:[297.64,419.53],a7:[209.76,297.64],a8:[147.4,209.76],a9:[104.88,147.4],a10:[73.7,104.88],b0:[2834.65,4008.19],b1:[2004.09,2834.65],b2:[1417.32,2004.09],b3:[1000.63,1417.32],b4:[708.66,1000.63],b5:[498.9,708.66],b6:[354.33,498.9],b7:[249.45,354.33],b8:[175.75,249.45],b9:[124.72,175.75],b10:[87.87,124.72],c0:[2599.37,3676.54],c1:[1836.85,2599.37],c2:[1298.27,1836.85],c3:[918.43,1298.27],c4:[649.13,918.43],c5:[459.21,649.13],c6:[323.15,459.21],c7:[229.61,323.15],c8:[161.57,229.61],c9:[113.39,161.57],c10:[79.37,113.39],dl:[311.81,623.62],letter:[612,792],"government-letter":[576,756],legal:[612,1008],"junior-legal":[576,360],ledger:[1224,792],tabloid:[792,1224],"credit-card":[153,243]};switch(d){case"pt":g=1;break;case"mm":g=72/25.4;break;case"cm":g=72/2.54;break;case"in":g=72;break;case"px":g=.75;break;case"pc":case"em":g=12;break;case"ex":g=6;break;default:throw"Invalid unit: "+d}var v,b=0,A=0;if(p.hasOwnProperty(w))b=p[w][1]/g,A=p[w][0]/g;else try{b=c[1],A=c[0]}catch{throw new Error("Invalid format: "+c)}if(l==="p"||l==="portrait")l="p",A>b&&(v=A,A=b,b=v);else{if(l!=="l"&&l!=="landscape")throw"Invalid orientation: "+l;l="l",b>A&&(v=A,A=b,b=v)}return{width:A,height:b,unit:d,k:g,orientation:l}},t.html=function(l,d){(d=d||{}).callback=d.callback||function(){},d.html2canvas=d.html2canvas||{},d.html2canvas.canvas=d.html2canvas.canvas||this.canvas,d.jsPDF=d.jsPDF||this,d.fontFaces=d.fontFaces?d.fontFaces.map(od):null;var c=new o(d);return d.worker?c:c.from(l).doCallback()}}(Be.API),Be.API.addJS=function(t){return Ap=t,this.internal.events.subscribe("postPutResources",function(){Ao=this.internal.newObject(),this.internal.out("<<"),this.internal.out("/Names [(EmbeddedJS) "+(Ao+1)+" 0 R]"),this.internal.out(">>"),this.internal.out("endobj"),Lp=this.internal.newObject(),this.internal.out("<<"),this.internal.out("/S /JavaScript"),this.internal.out("/JS ("+Ap+")"),this.internal.out(">>"),this.internal.out("endobj")}),this.internal.events.subscribe("putCatalog",function(){Ao!==void 0&&Lp!==void 0&&this.internal.out("/Names <</JavaScript "+Ao+" 0 R>>")}),this},function(t){var e;t.events.push(["postPutResources",function(){var a=this,r=/^(\d+) 0 obj$/;if(this.outline.root.children.length>0)for(var n=a.outline.render().split(/\r\n/),s=0;s<n.length;s++){var o=n[s],l=r.exec(o);if(l!=null){var d=l[1];a.internal.newObjectDeferredBegin(d,!1)}a.internal.write(o)}if(this.outline.createNamedDestinations){var c=this.internal.pages.length,f=[];for(s=0;s<c;s++){var g=a.internal.newObject();f.push(g);var w=a.internal.getPageInfo(s+1);a.internal.write("<< /D["+w.objId+" 0 R /XYZ null null null]>> endobj")}var p=a.internal.newObject();for(a.internal.write("<< /Names [ "),s=0;s<f.length;s++)a.internal.write("(page_"+(s+1)+")"+f[s]+" 0 R");a.internal.write(" ] >>","endobj"),e=a.internal.newObject(),a.internal.write("<< /Dests "+p+" 0 R"),a.internal.write(">>","endobj")}}]),t.events.push(["putCatalog",function(){var a=this;a.outline.root.children.length>0&&(a.internal.write("/Outlines",this.outline.makeRef(this.outline.root)),this.outline.createNamedDestinations&&a.internal.write("/Names "+e+" 0 R"))}]),t.events.push(["initialized",function(){var a=this;a.outline={createNamedDestinations:!1,root:{children:[]}},a.outline.add=function(r,n,s){var o={title:n,options:s,children:[]};return r==null&&(r=this.root),r.children.push(o),o},a.outline.render=function(){return this.ctx={},this.ctx.val="",this.ctx.pdf=a,this.genIds_r(this.root),this.renderRoot(this.root),this.renderItems(this.root),this.ctx.val},a.outline.genIds_r=function(r){r.id=a.internal.newObjectDeferred();for(var n=0;n<r.children.length;n++)this.genIds_r(r.children[n])},a.outline.renderRoot=function(r){this.objStart(r),this.line("/Type /Outlines"),r.children.length>0&&(this.line("/First "+this.makeRef(r.children[0])),this.line("/Last "+this.makeRef(r.children[r.children.length-1]))),this.line("/Count "+this.count_r({count:0},r)),this.objEnd()},a.outline.renderItems=function(r){for(var n=this.ctx.pdf.internal.getVerticalCoordinateString,s=0;s<r.children.length;s++){var o=r.children[s];this.objStart(o),this.line("/Title "+this.makeString(o.title)),this.line("/Parent "+this.makeRef(r)),s>0&&this.line("/Prev "+this.makeRef(r.children[s-1])),s<r.children.length-1&&this.line("/Next "+this.makeRef(r.children[s+1])),o.children.length>0&&(this.line("/First "+this.makeRef(o.children[0])),this.line("/Last "+this.makeRef(o.children[o.children.length-1])));var l=this.count=this.count_r({count:0},o);if(l>0&&this.line("/Count "+l),o.options&&o.options.pageNumber){var d=a.internal.getPageInfo(o.options.pageNumber);this.line("/Dest ["+d.objId+" 0 R /XYZ 0 "+n(0)+" 0]")}this.objEnd()}for(var c=0;c<r.children.length;c++)this.renderItems(r.children[c])},a.outline.line=function(r){this.ctx.val+=r+`\r
`},a.outline.makeRef=function(r){return r.id+" 0 R"},a.outline.makeString=function(r){return"("+a.internal.pdfEscape(r)+")"},a.outline.objStart=function(r){this.ctx.val+=`\r
`+r.id+` 0 obj\r
<<\r
`},a.outline.objEnd=function(){this.ctx.val+=`>> \r
endobj\r
`},a.outline.count_r=function(r,n){for(var s=0;s<n.children.length;s++)r.count++,this.count_r(r,n.children[s]);return r.count}}])}(Be.API),function(t){var e=[192,193,194,195,196,197,198,199];t.processJPEG=function(a,r,n,s,o,l){var d,c=this.decode.DCT_DECODE,f=null;if(typeof a=="string"||this.__addimage__.isArrayBuffer(a)||this.__addimage__.isArrayBufferView(a)){switch(a=o||a,a=this.__addimage__.isArrayBuffer(a)?new Uint8Array(a):a,d=function(g){for(var w,p=256*g.charCodeAt(4)+g.charCodeAt(5),v=g.length,b={width:0,height:0,numcomponents:1},A=4;A<v;A+=2){if(A+=p,e.indexOf(g.charCodeAt(A+1))!==-1){w=256*g.charCodeAt(A+5)+g.charCodeAt(A+6),b={width:256*g.charCodeAt(A+7)+g.charCodeAt(A+8),height:w,numcomponents:g.charCodeAt(A+9)};break}p=256*g.charCodeAt(A+2)+g.charCodeAt(A+3)}return b}(a=this.__addimage__.isArrayBufferView(a)?this.__addimage__.arrayBufferToBinaryString(a):a),d.numcomponents){case 1:l=this.color_spaces.DEVICE_GRAY;break;case 4:l=this.color_spaces.DEVICE_CMYK;break;case 3:l=this.color_spaces.DEVICE_RGB}f={data:a,width:d.width,height:d.height,colorSpace:l,bitsPerComponent:8,filter:c,index:r,alias:n}}return f}}(Be.API),Be.API.processPNG=function(t,e,a,r){if(this.__addimage__.isArrayBuffer(t)&&(t=new Uint8Array(t)),this.__addimage__.isArrayBufferView(t)){var n,s=Ny(t,{checkCrc:!0}),o=s.width,l=s.height,d=s.channels,c=s.palette,f=s.depth;n=c&&d===1?function(D){for(var R=D.width,Y=D.height,T=D.data,j=D.palette,O=D.depth,q=!1,Z=[],se=[],ce=void 0,Q=!1,pe=0,ae=0;ae<j.length;ae++){var ne=$u(j[ae],4),y=ne[0],B=ne[1],W=ne[2],J=ne[3];Z.push(y,B,W),J!=null&&(J===0?(pe++,se.length<1&&se.push(ae)):J<255&&(Q=!0))}if(Q||pe>1){q=!0,se=void 0;var V=R*Y;ce=new Uint8Array(V);for(var re=new DataView(T.buffer),fe=0;fe<V;fe++){var me=dd(re,fe,O),be=$u(j[me],4)[3];ce[fe]=be}}else pe===0&&(se=void 0);return{colorSpace:"Indexed",colorsPerPixel:1,sMaskBitsPerComponent:q?8:void 0,colorBytes:T,alphaBytes:ce,needSMask:q,palette:Z,mask:se}}(s):d===2||d===4?function(D){for(var R=D.data,Y=D.width,T=D.height,j=D.channels,O=D.depth,q=j===2?"DeviceGray":"DeviceRGB",Z=j-1,se=Y*T,ce=Z,Q=se*ce,pe=1*se,ae=Math.ceil(Q*O/8),ne=Math.ceil(pe*O/8),y=new Uint8Array(ae),B=new Uint8Array(ne),W=new DataView(R.buffer),J=new DataView(y.buffer),V=new DataView(B.buffer),re=!1,fe=0;fe<se;fe++){for(var me=fe*j,be=0;be<ce;be++)qp(J,dd(W,me+be,O),fe*ce+be,O);var Le=dd(W,me+ce,O);Le<(1<<O)-1&&(re=!0),qp(V,Le,1*fe,O)}return{colorSpace:q,colorsPerPixel:Z,sMaskBitsPerComponent:re?O:void 0,colorBytes:y,alphaBytes:B,needSMask:re}}(s):function(D){var R=D.data,Y=D.channels===1?"DeviceGray":"DeviceRGB";return{colorSpace:Y,colorsPerPixel:Y==="DeviceGray"?1:3,colorBytes:R instanceof Uint16Array?function(T){for(var j=T.length,O=new Uint8Array(2*j),q=new DataView(O.buffer,O.byteOffset,O.byteLength),Z=0;Z<j;Z++)q.setUint16(2*Z,T[Z],!1);return O}(R):R,needSMask:!1}}(s);var g,w,p,v=n,b=v.colorSpace,A=v.colorsPerPixel,L=v.sMaskBitsPerComponent,_=v.colorBytes,S=v.alphaBytes,k=v.needSMask,$=v.palette,M=v.mask,H=null;return r!==Be.API.image_compression.NONE&&typeof Ld=="function"?(H=function(D){var R;switch(D){case Be.API.image_compression.FAST:R=11;break;case Be.API.image_compression.MEDIUM:R=13;break;case Be.API.image_compression.SLOW:R=14;break;default:R=12}return R}(r),g=this.decode.FLATE_DECODE,w="/Predictor ".concat(H," /Colors ").concat(A," /BitsPerComponent ").concat(f," /Columns ").concat(o),t=$p(_,Math.ceil(o*A*f/8),A,f,r),k&&(p=$p(S,Math.ceil(o*L/8),1,L,r))):(g=void 0,w=void 0,t=_,k&&(p=S)),(this.__addimage__.isArrayBuffer(t)||this.__addimage__.isArrayBufferView(t))&&(t=this.__addimage__.arrayBufferToBinaryString(t)),(p&&this.__addimage__.isArrayBuffer(p)||this.__addimage__.isArrayBufferView(p))&&(p=this.__addimage__.arrayBufferToBinaryString(p)),{alias:a,data:t,index:e,filter:g,decodeParameters:w,transparency:M,palette:$,sMask:p,predictor:H,width:o,height:l,bitsPerComponent:f,sMaskBitsPerComponent:L,colorSpace:b}}},function(t){t.processGIF89A=function(e,a,r,n){var s=new Jy(e),o=s.width,l=s.height,d=[];s.decodeAndBlitFrameRGBA(0,d);var c={data:d,width:o,height:l},f=new cd(100).encode(c,100);return t.processJPEG.call(this,f,a,r,n)},t.processGIF87A=t.processGIF89A}(Be.API),yr.prototype.parseHeader=function(){if(this.fileSize=this.datav.getUint32(this.pos,!0),this.pos+=4,this.reserved=this.datav.getUint32(this.pos,!0),this.pos+=4,this.offset=this.datav.getUint32(this.pos,!0),this.pos+=4,this.headerSize=this.datav.getUint32(this.pos,!0),this.pos+=4,this.width=this.datav.getUint32(this.pos,!0),this.pos+=4,this.height=this.datav.getInt32(this.pos,!0),this.pos+=4,this.planes=this.datav.getUint16(this.pos,!0),this.pos+=2,this.bitPP=this.datav.getUint16(this.pos,!0),this.pos+=2,this.compress=this.datav.getUint32(this.pos,!0),this.pos+=4,this.rawSize=this.datav.getUint32(this.pos,!0),this.pos+=4,this.hr=this.datav.getUint32(this.pos,!0),this.pos+=4,this.vr=this.datav.getUint32(this.pos,!0),this.pos+=4,this.colors=this.datav.getUint32(this.pos,!0),this.pos+=4,this.importantColors=this.datav.getUint32(this.pos,!0),this.pos+=4,this.bitPP===16&&this.is_with_alpha&&(this.bitPP=15),this.bitPP<15){var t=this.colors===0?1<<this.bitPP:this.colors;this.palette=new Array(t);for(var e=0;e<t;e++){var a=this.datav.getUint8(this.pos++,!0),r=this.datav.getUint8(this.pos++,!0),n=this.datav.getUint8(this.pos++,!0),s=this.datav.getUint8(this.pos++,!0);this.palette[e]={red:n,green:r,blue:a,quad:s}}}this.height<0&&(this.height*=-1,this.bottom_up=!1)},yr.prototype.parseBGR=function(){this.pos=this.offset;try{var t="bit"+this.bitPP,e=this.width*this.height*4;this.data=new Uint8Array(e),this[t]()}catch(a){It.log("bit decode error:"+a)}},yr.prototype.bit1=function(){var t,e=Math.ceil(this.width/8),a=e%4;for(t=this.height-1;t>=0;t--){for(var r=this.bottom_up?t:this.height-1-t,n=0;n<e;n++)for(var s=this.datav.getUint8(this.pos++,!0),o=r*this.width*4+8*n*4,l=0;l<8&&8*n+l<this.width;l++){var d=this.palette[s>>7-l&1];this.data[o+4*l]=d.blue,this.data[o+4*l+1]=d.green,this.data[o+4*l+2]=d.red,this.data[o+4*l+3]=255}a!==0&&(this.pos+=4-a)}},yr.prototype.bit4=function(){for(var t=Math.ceil(this.width/2),e=t%4,a=this.height-1;a>=0;a--){for(var r=this.bottom_up?a:this.height-1-a,n=0;n<t;n++){var s=this.datav.getUint8(this.pos++,!0),o=r*this.width*4+2*n*4,l=s>>4,d=15&s,c=this.palette[l];if(this.data[o]=c.blue,this.data[o+1]=c.green,this.data[o+2]=c.red,this.data[o+3]=255,2*n+1>=this.width)break;c=this.palette[d],this.data[o+4]=c.blue,this.data[o+4+1]=c.green,this.data[o+4+2]=c.red,this.data[o+4+3]=255}e!==0&&(this.pos+=4-e)}},yr.prototype.bit8=function(){for(var t=this.width%4,e=this.height-1;e>=0;e--){for(var a=this.bottom_up?e:this.height-1-e,r=0;r<this.width;r++){var n=this.datav.getUint8(this.pos++,!0),s=a*this.width*4+4*r;if(n<this.palette.length){var o=this.palette[n];this.data[s]=o.red,this.data[s+1]=o.green,this.data[s+2]=o.blue,this.data[s+3]=255}else this.data[s]=255,this.data[s+1]=255,this.data[s+2]=255,this.data[s+3]=255}t!==0&&(this.pos+=4-t)}},yr.prototype.bit15=function(){for(var t=this.width%3,e=parseInt("11111",2),a=this.height-1;a>=0;a--){for(var r=this.bottom_up?a:this.height-1-a,n=0;n<this.width;n++){var s=this.datav.getUint16(this.pos,!0);this.pos+=2;var o=(s&e)/e*255|0,l=(s>>5&e)/e*255|0,d=(s>>10&e)/e*255|0,c=s>>15?255:0,f=r*this.width*4+4*n;this.data[f]=d,this.data[f+1]=l,this.data[f+2]=o,this.data[f+3]=c}this.pos+=t}},yr.prototype.bit16=function(){for(var t=this.width%3,e=parseInt("11111",2),a=parseInt("111111",2),r=this.height-1;r>=0;r--){for(var n=this.bottom_up?r:this.height-1-r,s=0;s<this.width;s++){var o=this.datav.getUint16(this.pos,!0);this.pos+=2;var l=(o&e)/e*255|0,d=(o>>5&a)/a*255|0,c=(o>>11)/e*255|0,f=n*this.width*4+4*s;this.data[f]=c,this.data[f+1]=d,this.data[f+2]=l,this.data[f+3]=255}this.pos+=t}},yr.prototype.bit24=function(){for(var t=this.height-1;t>=0;t--){for(var e=this.bottom_up?t:this.height-1-t,a=0;a<this.width;a++){var r=this.datav.getUint8(this.pos++,!0),n=this.datav.getUint8(this.pos++,!0),s=this.datav.getUint8(this.pos++,!0),o=e*this.width*4+4*a;this.data[o]=s,this.data[o+1]=n,this.data[o+2]=r,this.data[o+3]=255}this.pos+=this.width%4}},yr.prototype.bit32=function(){for(var t=this.height-1;t>=0;t--)for(var e=this.bottom_up?t:this.height-1-t,a=0;a<this.width;a++){var r=this.datav.getUint8(this.pos++,!0),n=this.datav.getUint8(this.pos++,!0),s=this.datav.getUint8(this.pos++,!0),o=this.datav.getUint8(this.pos++,!0),l=e*this.width*4+4*a;this.data[l]=s,this.data[l+1]=n,this.data[l+2]=r,this.data[l+3]=o}},yr.prototype.getData=function(){return this.data},function(t){t.processBMP=function(e,a,r,n){var s=new yr(e,!1),o=s.width,l=s.height,d={data:s.getData(),width:o,height:l},c=new cd(100).encode(d,100);return t.processJPEG.call(this,c,a,r,n)}}(Be.API),Mp.prototype.getData=function(){return this.data},function(t){t.processWEBP=function(e,a,r,n){var s=new Mp(e),o=s.width,l=s.height,d={data:s.getData(),width:o,height:l},c=new cd(100).encode(d,100);return t.processJPEG.call(this,c,a,r,n)}}(Be.API),Be.API.processRGBA=function(t,e,a){for(var r=t.data,n=r.length,s=new Uint8Array(n/4*3),o=new Uint8Array(n/4),l=0,d=0,c=0;c<n;c+=4){var f=r[c],g=r[c+1],w=r[c+2],p=r[c+3];s[l++]=f,s[l++]=g,s[l++]=w,o[d++]=p}var v=this.__addimage__.arrayBufferToBinaryString(s);return{alpha:this.__addimage__.arrayBufferToBinaryString(o),data:v,index:e,alias:a,colorSpace:"DeviceRGB",bitsPerComponent:8,width:t.width,height:t.height}},Be.API.setLanguage=function(t){return this.internal.languageSettings===void 0&&(this.internal.languageSettings={},this.internal.languageSettings.isSubscribed=!1),{af:"Afrikaans",sq:"Albanian",ar:"Arabic (Standard)","ar-DZ":"Arabic (Algeria)","ar-BH":"Arabic (Bahrain)","ar-EG":"Arabic (Egypt)","ar-IQ":"Arabic (Iraq)","ar-JO":"Arabic (Jordan)","ar-KW":"Arabic (Kuwait)","ar-LB":"Arabic (Lebanon)","ar-LY":"Arabic (Libya)","ar-MA":"Arabic (Morocco)","ar-OM":"Arabic (Oman)","ar-QA":"Arabic (Qatar)","ar-SA":"Arabic (Saudi Arabia)","ar-SY":"Arabic (Syria)","ar-TN":"Arabic (Tunisia)","ar-AE":"Arabic (U.A.E.)","ar-YE":"Arabic (Yemen)",an:"Aragonese",hy:"Armenian",as:"Assamese",ast:"Asturian",az:"Azerbaijani",eu:"Basque",be:"Belarusian",bn:"Bengali",bs:"Bosnian",br:"Breton",bg:"Bulgarian",my:"Burmese",ca:"Catalan",ch:"Chamorro",ce:"Chechen",zh:"Chinese","zh-HK":"Chinese (Hong Kong)","zh-CN":"Chinese (PRC)","zh-SG":"Chinese (Singapore)","zh-TW":"Chinese (Taiwan)",cv:"Chuvash",co:"Corsican",cr:"Cree",hr:"Croatian",cs:"Czech",da:"Danish",nl:"Dutch (Standard)","nl-BE":"Dutch (Belgian)",en:"English","en-AU":"English (Australia)","en-BZ":"English (Belize)","en-CA":"English (Canada)","en-IE":"English (Ireland)","en-JM":"English (Jamaica)","en-NZ":"English (New Zealand)","en-PH":"English (Philippines)","en-ZA":"English (South Africa)","en-TT":"English (Trinidad & Tobago)","en-GB":"English (United Kingdom)","en-US":"English (United States)","en-ZW":"English (Zimbabwe)",eo:"Esperanto",et:"Estonian",fo:"Faeroese",fj:"Fijian",fi:"Finnish",fr:"French (Standard)","fr-BE":"French (Belgium)","fr-CA":"French (Canada)","fr-FR":"French (France)","fr-LU":"French (Luxembourg)","fr-MC":"French (Monaco)","fr-CH":"French (Switzerland)",fy:"Frisian",fur:"Friulian",gd:"Gaelic (Scots)","gd-IE":"Gaelic (Irish)",gl:"Galacian",ka:"Georgian",de:"German (Standard)","de-AT":"German (Austria)","de-DE":"German (Germany)","de-LI":"German (Liechtenstein)","de-LU":"German (Luxembourg)","de-CH":"German (Switzerland)",el:"Greek",gu:"Gujurati",ht:"Haitian",he:"Hebrew",hi:"Hindi",hu:"Hungarian",is:"Icelandic",id:"Indonesian",iu:"Inuktitut",ga:"Irish",it:"Italian (Standard)","it-CH":"Italian (Switzerland)",ja:"Japanese",kn:"Kannada",ks:"Kashmiri",kk:"Kazakh",km:"Khmer",ky:"Kirghiz",tlh:"Klingon",ko:"Korean","ko-KP":"Korean (North Korea)","ko-KR":"Korean (South Korea)",la:"Latin",lv:"Latvian",lt:"Lithuanian",lb:"Luxembourgish",mk:"North Macedonia",ms:"Malay",ml:"Malayalam",mt:"Maltese",mi:"Maori",mr:"Marathi",mo:"Moldavian",nv:"Navajo",ng:"Ndonga",ne:"Nepali",no:"Norwegian",nb:"Norwegian (Bokmal)",nn:"Norwegian (Nynorsk)",oc:"Occitan",or:"Oriya",om:"Oromo",fa:"Persian","fa-IR":"Persian/Iran",pl:"Polish",pt:"Portuguese","pt-BR":"Portuguese (Brazil)",pa:"Punjabi","pa-IN":"Punjabi (India)","pa-PK":"Punjabi (Pakistan)",qu:"Quechua",rm:"Rhaeto-Romanic",ro:"Romanian","ro-MO":"Romanian (Moldavia)",ru:"Russian","ru-MO":"Russian (Moldavia)",sz:"Sami (Lappish)",sg:"Sango",sa:"Sanskrit",sc:"Sardinian",sd:"Sindhi",si:"Singhalese",sr:"Serbian",sk:"Slovak",sl:"Slovenian",so:"Somani",sb:"Sorbian",es:"Spanish","es-AR":"Spanish (Argentina)","es-BO":"Spanish (Bolivia)","es-CL":"Spanish (Chile)","es-CO":"Spanish (Colombia)","es-CR":"Spanish (Costa Rica)","es-DO":"Spanish (Dominican Republic)","es-EC":"Spanish (Ecuador)","es-SV":"Spanish (El Salvador)","es-GT":"Spanish (Guatemala)","es-HN":"Spanish (Honduras)","es-MX":"Spanish (Mexico)","es-NI":"Spanish (Nicaragua)","es-PA":"Spanish (Panama)","es-PY":"Spanish (Paraguay)","es-PE":"Spanish (Peru)","es-PR":"Spanish (Puerto Rico)","es-ES":"Spanish (Spain)","es-UY":"Spanish (Uruguay)","es-VE":"Spanish (Venezuela)",sx:"Sutu",sw:"Swahili",sv:"Swedish","sv-FI":"Swedish (Finland)","sv-SV":"Swedish (Sweden)",ta:"Tamil",tt:"Tatar",te:"Teluga",th:"Thai",tig:"Tigre",ts:"Tsonga",tn:"Tswana",tr:"Turkish",tk:"Turkmen",uk:"Ukrainian",hsb:"Upper Sorbian",ur:"Urdu",ve:"Venda",vi:"Vietnamese",vo:"Volapuk",wa:"Walloon",cy:"Welsh",xh:"Xhosa",ji:"Yiddish",zu:"Zulu"}[t]!==void 0&&(this.internal.languageSettings.languageCode=t,this.internal.languageSettings.isSubscribed===!1&&(this.internal.events.subscribe("putCatalog",function(){this.internal.write("/Lang ("+this.internal.languageSettings.languageCode+")")}),this.internal.languageSettings.isSubscribed=!0)),this},Ns=Be.API,_o=Ns.getCharWidthsArray=function(t,e){var a,r,n=(e=e||{}).font||this.internal.getFont(),s=e.fontSize||this.internal.getFontSize(),o=e.charSpace||this.internal.getCharSpace(),l=e.widths?e.widths:n.metadata.Unicode.widths,d=l.fof?l.fof:1,c=e.kerning?e.kerning:n.metadata.Unicode.kerning,f=c.fof?c.fof:1,g=e.doKerning!==!1,w=0,p=t.length,v=0,b=l[0]||d,A=[];for(a=0;a<p;a++)r=t.charCodeAt(a),typeof n.metadata.widthOfString=="function"?A.push((n.metadata.widthOfGlyph(n.metadata.characterToGlyph(r))+o*(1e3/s)||0)/1e3):(w=g&&jt(c[r])==="object"&&!isNaN(parseInt(c[r][v],10))?c[r][v]/f:0,A.push((l[r]||b)/d+w)),v=r;return A},_p=Ns.getStringUnitWidth=function(t,e){var a=(e=e||{}).fontSize||this.internal.getFontSize(),r=e.font||this.internal.getFont(),n=e.charSpace||this.internal.getCharSpace();return Ns.processArabic&&(t=Ns.processArabic(t)),typeof r.metadata.widthOfString=="function"?r.metadata.widthOfString(t,a,n)/a:_o.apply(this,arguments).reduce(function(s,o){return s+o},0)},Pp=function(t,e,a,r){for(var n=[],s=0,o=t.length,l=0;s!==o&&l+e[s]<a;)l+=e[s],s++;n.push(t.slice(0,s));var d=s;for(l=0;s!==o;)l+e[s]>r&&(n.push(t.slice(d,s)),l=0,d=s),l+=e[s],s++;return d!==s&&n.push(t.slice(d,s)),n},Np=function(t,e,a){a||(a={});var r,n,s,o,l,d,c,f=[],g=[f],w=a.textIndent||0,p=0,v=0,b=t.split(" "),A=_o.apply(this,[" ",a])[0];if(d=a.lineIndent===-1?b[0].length+2:a.lineIndent||0){var L=Array(d).join(" "),_=[];b.map(function(k){(k=k.split(/\s*\n/)).length>1?_=_.concat(k.map(function($,M){return(M&&$.length?`
`:"")+$})):_.push(k[0])}),b=_,d=_p.apply(this,[L,a])}for(s=0,o=b.length;s<o;s++){var S=0;if(r=b[s],d&&r[0]==`
`&&(r=r.substr(1),S=1),w+p+(v=(n=_o.apply(this,[r,a])).reduce(function(k,$){return k+$},0))>e||S){if(v>e){for(l=Pp.apply(this,[r,n,e-(w+p),e]),f.push(l.shift()),f=[l.pop()];l.length;)g.push([l.shift()]);v=n.slice(r.length-(f[0]?f[0].length:0)).reduce(function(k,$){return k+$},0)}else f=[r];g.push(f),w=v+d,p=A}else f.push(r),w+=p+v,p=A}return c=d?function(k,$){return($?L:"")+k.join(" ")}:function(k){return k.join(" ")},g.map(c)},Ns.splitTextToSize=function(t,e,a){var r,n=(a=a||{}).fontSize||this.internal.getFontSize(),s=(function(f){if(f.widths&&f.kerning)return{widths:f.widths,kerning:f.kerning};var g=this.internal.getFont(f.fontName,f.fontStyle),w="Unicode";return g.metadata[w]?{widths:g.metadata[w].widths||{0:1},kerning:g.metadata[w].kerning||{}}:{font:g.metadata,fontSize:this.internal.getFontSize(),charSpace:this.internal.getCharSpace()}}).call(this,a);r=Array.isArray(t)?t:String(t).split(/\r?\n/);var o=1*this.internal.scaleFactor*e/n;s.textIndent=a.textIndent?1*a.textIndent*this.internal.scaleFactor/n:0,s.lineIndent=a.lineIndent;var l,d,c=[];for(l=0,d=r.length;l<d;l++)c=c.concat(Np.apply(this,[r[l],o,s]));return c},function(t){t.__fontmetrics__=t.__fontmetrics__||{};for(var e="0123456789abcdef",a="klmnopqrstuvwxyz",r={},n={},s=0;s<16;s++)r[a[s]]=e[s],n[e[s]]=a[s];var o=function(w){return"0x"+parseInt(w,10).toString(16)},l=t.__fontmetrics__.compress=function(w){var p,v,b,A,L=["{"];for(var _ in w){if(p=w[_],isNaN(parseInt(_,10))?v="'"+_+"'":(_=parseInt(_,10),v=(v=o(_).slice(2)).slice(0,-1)+n[v.slice(-1)]),typeof p=="number")p<0?(b=o(p).slice(3),A="-"):(b=o(p).slice(2),A=""),b=A+b.slice(0,-1)+n[b.slice(-1)];else{if(jt(p)!=="object")throw new Error("Don't know what to do with value type "+jt(p)+".");b=l(p)}L.push(v+b)}return L.push("}"),L.join("")},d=t.__fontmetrics__.uncompress=function(w){if(typeof w!="string")throw new Error("Invalid argument passed to uncompress.");for(var p,v,b,A,L={},_=1,S=L,k=[],$="",M="",H=w.length-1,D=1;D<H;D+=1)(A=w[D])=="'"?p?(b=p.join(""),p=void 0):p=[]:p?p.push(A):A=="{"?(k.push([S,b]),S={},b=void 0):A=="}"?((v=k.pop())[0][v[1]]=S,b=void 0,S=v[0]):A=="-"?_=-1:b===void 0?r.hasOwnProperty(A)?($+=r[A],b=parseInt($,16)*_,_=1,$=""):$+=A:r.hasOwnProperty(A)?(M+=r[A],S[b]=parseInt(M,16)*_,_=1,b=void 0,M=""):M+=A;return L},c={codePages:["WinAnsiEncoding"],WinAnsiEncoding:d("{19m8n201n9q201o9r201s9l201t9m201u8m201w9n201x9o201y8o202k8q202l8r202m9p202q8p20aw8k203k8t203t8v203u9v2cq8s212m9t15m8w15n9w2dw9s16k8u16l9u17s9z17x8y17y9y}")},f={Unicode:{Courier:c,"Courier-Bold":c,"Courier-BoldOblique":c,"Courier-Oblique":c,Helvetica:c,"Helvetica-Bold":c,"Helvetica-BoldOblique":c,"Helvetica-Oblique":c,"Times-Roman":c,"Times-Bold":c,"Times-BoldItalic":c,"Times-Italic":c}},g={Unicode:{"Courier-Oblique":d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Times-BoldItalic":d("{'widths'{k3o2q4ycx2r201n3m201o6o201s2l201t2l201u2l201w3m201x3m201y3m2k1t2l2r202m2n2n3m2o3m2p5n202q6o2r1w2s2l2t2l2u3m2v3t2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v2l3w3t3x3t3y3t3z3m4k5n4l4m4m4m4n4m4o4s4p4m4q4m4r4s4s4y4t2r4u3m4v4m4w3x4x5t4y4s4z4s5k3x5l4s5m4m5n3r5o3x5p4s5q4m5r5t5s4m5t3x5u3x5v2l5w1w5x2l5y3t5z3m6k2l6l3m6m3m6n2w6o3m6p2w6q2l6r3m6s3r6t1w6u1w6v3m6w1w6x4y6y3r6z3m7k3m7l3m7m2r7n2r7o1w7p3r7q2w7r4m7s3m7t2w7u2r7v2n7w1q7x2n7y3t202l3mcl4mal2ram3man3mao3map3mar3mas2lat4uau1uav3maw3way4uaz2lbk2sbl3t'fof'6obo2lbp3tbq3mbr1tbs2lbu1ybv3mbz3mck4m202k3mcm4mcn4mco4mcp4mcq5ycr4mcs4mct4mcu4mcv4mcw2r2m3rcy2rcz2rdl4sdm4sdn4sdo4sdp4sdq4sds4sdt4sdu4sdv4sdw4sdz3mek3mel3mem3men3meo3mep3meq4ser2wes2wet2weu2wev2wew1wex1wey1wez1wfl3rfm3mfn3mfo3mfp3mfq3mfr3tfs3mft3rfu3rfv3rfw3rfz2w203k6o212m6o2dw2l2cq2l3t3m3u2l17s3x19m3m}'kerning'{cl{4qu5kt5qt5rs17ss5ts}201s{201ss}201t{cks4lscmscnscoscpscls2wu2yu201ts}201x{2wu2yu}2k{201ts}2w{4qx5kx5ou5qx5rs17su5tu}2x{17su5tu5ou}2y{4qx5kx5ou5qx5rs17ss5ts}'fof'-6ofn{17sw5tw5ou5qw5rs}7t{cksclscmscnscoscps4ls}3u{17su5tu5os5qs}3v{17su5tu5os5qs}7p{17su5tu}ck{4qu5kt5qt5rs17ss5ts}4l{4qu5kt5qt5rs17ss5ts}cm{4qu5kt5qt5rs17ss5ts}cn{4qu5kt5qt5rs17ss5ts}co{4qu5kt5qt5rs17ss5ts}cp{4qu5kt5qt5rs17ss5ts}6l{4qu5ou5qw5rt17su5tu}5q{ckuclucmucnucoucpu4lu}5r{ckuclucmucnucoucpu4lu}7q{cksclscmscnscoscps4ls}6p{4qu5ou5qw5rt17sw5tw}ek{4qu5ou5qw5rt17su5tu}el{4qu5ou5qw5rt17su5tu}em{4qu5ou5qw5rt17su5tu}en{4qu5ou5qw5rt17su5tu}eo{4qu5ou5qw5rt17su5tu}ep{4qu5ou5qw5rt17su5tu}es{17ss5ts5qs4qu}et{4qu5ou5qw5rt17sw5tw}eu{4qu5ou5qw5rt17ss5ts}ev{17ss5ts5qs4qu}6z{17sw5tw5ou5qw5rs}fm{17sw5tw5ou5qw5rs}7n{201ts}fo{17sw5tw5ou5qw5rs}fp{17sw5tw5ou5qw5rs}fq{17sw5tw5ou5qw5rs}7r{cksclscmscnscoscps4ls}fs{17sw5tw5ou5qw5rs}ft{17su5tu}fu{17su5tu}fv{17su5tu}fw{17su5tu}fz{cksclscmscnscoscps4ls}}}"),"Helvetica-Bold":d("{'widths'{k3s2q4scx1w201n3r201o6o201s1w201t1w201u1w201w3m201x3m201y3m2k1w2l2l202m2n2n3r2o3r2p5t202q6o2r1s2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v2l3w3u3x3u3y3u3z3x4k6l4l4s4m4s4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3r4v4s4w3x4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v2l5w1w5x2l5y3u5z3r6k2l6l3r6m3x6n3r6o3x6p3r6q2l6r3x6s3x6t1w6u1w6v3r6w1w6x5t6y3x6z3x7k3x7l3x7m2r7n3r7o2l7p3x7q3r7r4y7s3r7t3r7u3m7v2r7w1w7x2r7y3u202l3rcl4sal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3xbq3rbr1wbs2lbu2obv3rbz3xck4s202k3rcm4scn4sco4scp4scq6ocr4scs4mct4mcu4mcv4mcw1w2m2zcy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3res3ret3reu3rev3rew1wex1wey1wez1wfl3xfm3xfn3xfo3xfp3xfq3xfr3ufs3xft3xfu3xfv3xfw3xfz3r203k6o212m6o2dw2l2cq2l3t3r3u2l17s4m19m3r}'kerning'{cl{4qs5ku5ot5qs17sv5tv}201t{2ww4wy2yw}201w{2ks}201x{2ww4wy2yw}2k{201ts201xs}2w{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}2x{5ow5qs}2y{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}'fof'-6o7p{17su5tu5ot}ck{4qs5ku5ot5qs17sv5tv}4l{4qs5ku5ot5qs17sv5tv}cm{4qs5ku5ot5qs17sv5tv}cn{4qs5ku5ot5qs17sv5tv}co{4qs5ku5ot5qs17sv5tv}cp{4qs5ku5ot5qs17sv5tv}6l{17st5tt5os}17s{2kwclvcmvcnvcovcpv4lv4wwckv}5o{2kucltcmtcntcotcpt4lt4wtckt}5q{2ksclscmscnscoscps4ls4wvcks}5r{2ks4ws}5t{2kwclvcmvcnvcovcpv4lv4wwckv}eo{17st5tt5os}fu{17su5tu5ot}6p{17ss5ts}ek{17st5tt5os}el{17st5tt5os}em{17st5tt5os}en{17st5tt5os}6o{201ts}ep{17st5tt5os}es{17ss5ts}et{17ss5ts}eu{17ss5ts}ev{17ss5ts}6z{17su5tu5os5qt}fm{17su5tu5os5qt}fn{17su5tu5os5qt}fo{17su5tu5os5qt}fp{17su5tu5os5qt}fq{17su5tu5os5qt}fs{17su5tu5os5qt}ft{17su5tu5ot}7m{5os}fv{17su5tu5ot}fw{17su5tu5ot}}}"),Courier:d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Courier-BoldOblique":d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Times-Bold":d("{'widths'{k3q2q5ncx2r201n3m201o6o201s2l201t2l201u2l201w3m201x3m201y3m2k1t2l2l202m2n2n3m2o3m2p6o202q6o2r1w2s2l2t2l2u3m2v3t2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v2l3w3t3x3t3y3t3z3m4k5x4l4s4m4m4n4s4o4s4p4m4q3x4r4y4s4y4t2r4u3m4v4y4w4m4x5y4y4s4z4y5k3x5l4y5m4s5n3r5o4m5p4s5q4s5r6o5s4s5t4s5u4m5v2l5w1w5x2l5y3u5z3m6k2l6l3m6m3r6n2w6o3r6p2w6q2l6r3m6s3r6t1w6u2l6v3r6w1w6x5n6y3r6z3m7k3r7l3r7m2w7n2r7o2l7p3r7q3m7r4s7s3m7t3m7u2w7v2r7w1q7x2r7y3o202l3mcl4sal2lam3man3mao3map3mar3mas2lat4uau1yav3maw3tay4uaz2lbk2sbl3t'fof'6obo2lbp3rbr1tbs2lbu2lbv3mbz3mck4s202k3mcm4scn4sco4scp4scq6ocr4scs4mct4mcu4mcv4mcw2r2m3rcy2rcz2rdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3rek3mel3mem3men3meo3mep3meq4ser2wes2wet2weu2wev2wew1wex1wey1wez1wfl3rfm3mfn3mfo3mfp3mfq3mfr3tfs3mft3rfu3rfv3rfw3rfz3m203k6o212m6o2dw2l2cq2l3t3m3u2l17s4s19m3m}'kerning'{cl{4qt5ks5ot5qy5rw17sv5tv}201t{cks4lscmscnscoscpscls4wv}2k{201ts}2w{4qu5ku7mu5os5qx5ru17su5tu}2x{17su5tu5ou5qs}2y{4qv5kv7mu5ot5qz5ru17su5tu}'fof'-6o7t{cksclscmscnscoscps4ls}3u{17su5tu5os5qu}3v{17su5tu5os5qu}fu{17su5tu5ou5qu}7p{17su5tu5ou5qu}ck{4qt5ks5ot5qy5rw17sv5tv}4l{4qt5ks5ot5qy5rw17sv5tv}cm{4qt5ks5ot5qy5rw17sv5tv}cn{4qt5ks5ot5qy5rw17sv5tv}co{4qt5ks5ot5qy5rw17sv5tv}cp{4qt5ks5ot5qy5rw17sv5tv}6l{17st5tt5ou5qu}17s{ckuclucmucnucoucpu4lu4wu}5o{ckuclucmucnucoucpu4lu4wu}5q{ckzclzcmzcnzcozcpz4lz4wu}5r{ckxclxcmxcnxcoxcpx4lx4wu}5t{ckuclucmucnucoucpu4lu4wu}7q{ckuclucmucnucoucpu4lu}6p{17sw5tw5ou5qu}ek{17st5tt5qu}el{17st5tt5ou5qu}em{17st5tt5qu}en{17st5tt5qu}eo{17st5tt5qu}ep{17st5tt5ou5qu}es{17ss5ts5qu}et{17sw5tw5ou5qu}eu{17sw5tw5ou5qu}ev{17ss5ts5qu}6z{17sw5tw5ou5qu5rs}fm{17sw5tw5ou5qu5rs}fn{17sw5tw5ou5qu5rs}fo{17sw5tw5ou5qu5rs}fp{17sw5tw5ou5qu5rs}fq{17sw5tw5ou5qu5rs}7r{cktcltcmtcntcotcpt4lt5os}fs{17sw5tw5ou5qu5rs}ft{17su5tu5ou5qu}7m{5os}fv{17su5tu5ou5qu}fw{17su5tu5ou5qu}fz{cksclscmscnscoscps4ls}}}"),Symbol:d("{'widths'{k3uaw4r19m3m2k1t2l2l202m2y2n3m2p5n202q6o3k3m2s2l2t2l2v3r2w1t3m3m2y1t2z1wbk2sbl3r'fof'6o3n3m3o3m3p3m3q3m3r3m3s3m3t3m3u1w3v1w3w3r3x3r3y3r3z2wbp3t3l3m5v2l5x2l5z3m2q4yfr3r7v3k7w1o7x3k}'kerning'{'fof'-6o}}"),Helvetica:d("{'widths'{k3p2q4mcx1w201n3r201o6o201s1q201t1q201u1q201w2l201x2l201y2l2k1w2l1w202m2n2n3r2o3r2p5t202q6o2r1n2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v1w3w3u3x3u3y3u3z3r4k6p4l4m4m4m4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3m4v4m4w3r4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v1w5w1w5x1w5y2z5z3r6k2l6l3r6m3r6n3m6o3r6p3r6q1w6r3r6s3r6t1q6u1q6v3m6w1q6x5n6y3r6z3r7k3r7l3r7m2l7n3m7o1w7p3r7q3m7r4s7s3m7t3m7u3m7v2l7w1u7x2l7y3u202l3rcl4mal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3rbr1wbs2lbu2obv3rbz3xck4m202k3rcm4mcn4mco4mcp4mcq6ocr4scs4mct4mcu4mcv4mcw1w2m2ncy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3mes3ret3reu3rev3rew1wex1wey1wez1wfl3rfm3rfn3rfo3rfp3rfq3rfr3ufs3xft3rfu3rfv3rfw3rfz3m203k6o212m6o2dw2l2cq2l3t3r3u1w17s4m19m3r}'kerning'{5q{4wv}cl{4qs5kw5ow5qs17sv5tv}201t{2wu4w1k2yu}201x{2wu4wy2yu}17s{2ktclucmucnu4otcpu4lu4wycoucku}2w{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}2x{17sy5ty5oy5qs}2y{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}'fof'-6o7p{17sv5tv5ow}ck{4qs5kw5ow5qs17sv5tv}4l{4qs5kw5ow5qs17sv5tv}cm{4qs5kw5ow5qs17sv5tv}cn{4qs5kw5ow5qs17sv5tv}co{4qs5kw5ow5qs17sv5tv}cp{4qs5kw5ow5qs17sv5tv}6l{17sy5ty5ow}do{17st5tt}4z{17st5tt}7s{fst}dm{17st5tt}dn{17st5tt}5o{ckwclwcmwcnwcowcpw4lw4wv}dp{17st5tt}dq{17st5tt}7t{5ow}ds{17st5tt}5t{2ktclucmucnu4otcpu4lu4wycoucku}fu{17sv5tv5ow}6p{17sy5ty5ow5qs}ek{17sy5ty5ow}el{17sy5ty5ow}em{17sy5ty5ow}en{5ty}eo{17sy5ty5ow}ep{17sy5ty5ow}es{17sy5ty5qs}et{17sy5ty5ow5qs}eu{17sy5ty5ow5qs}ev{17sy5ty5ow5qs}6z{17sy5ty5ow5qs}fm{17sy5ty5ow5qs}fn{17sy5ty5ow5qs}fo{17sy5ty5ow5qs}fp{17sy5ty5qs}fq{17sy5ty5ow5qs}7r{5ow}fs{17sy5ty5ow5qs}ft{17sv5tv5ow}7m{5ow}fv{17sv5tv5ow}fw{17sv5tv5ow}}}"),"Helvetica-BoldOblique":d("{'widths'{k3s2q4scx1w201n3r201o6o201s1w201t1w201u1w201w3m201x3m201y3m2k1w2l2l202m2n2n3r2o3r2p5t202q6o2r1s2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v2l3w3u3x3u3y3u3z3x4k6l4l4s4m4s4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3r4v4s4w3x4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v2l5w1w5x2l5y3u5z3r6k2l6l3r6m3x6n3r6o3x6p3r6q2l6r3x6s3x6t1w6u1w6v3r6w1w6x5t6y3x6z3x7k3x7l3x7m2r7n3r7o2l7p3x7q3r7r4y7s3r7t3r7u3m7v2r7w1w7x2r7y3u202l3rcl4sal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3xbq3rbr1wbs2lbu2obv3rbz3xck4s202k3rcm4scn4sco4scp4scq6ocr4scs4mct4mcu4mcv4mcw1w2m2zcy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3res3ret3reu3rev3rew1wex1wey1wez1wfl3xfm3xfn3xfo3xfp3xfq3xfr3ufs3xft3xfu3xfv3xfw3xfz3r203k6o212m6o2dw2l2cq2l3t3r3u2l17s4m19m3r}'kerning'{cl{4qs5ku5ot5qs17sv5tv}201t{2ww4wy2yw}201w{2ks}201x{2ww4wy2yw}2k{201ts201xs}2w{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}2x{5ow5qs}2y{7qs4qu5kw5os5qw5rs17su5tu7tsfzs}'fof'-6o7p{17su5tu5ot}ck{4qs5ku5ot5qs17sv5tv}4l{4qs5ku5ot5qs17sv5tv}cm{4qs5ku5ot5qs17sv5tv}cn{4qs5ku5ot5qs17sv5tv}co{4qs5ku5ot5qs17sv5tv}cp{4qs5ku5ot5qs17sv5tv}6l{17st5tt5os}17s{2kwclvcmvcnvcovcpv4lv4wwckv}5o{2kucltcmtcntcotcpt4lt4wtckt}5q{2ksclscmscnscoscps4ls4wvcks}5r{2ks4ws}5t{2kwclvcmvcnvcovcpv4lv4wwckv}eo{17st5tt5os}fu{17su5tu5ot}6p{17ss5ts}ek{17st5tt5os}el{17st5tt5os}em{17st5tt5os}en{17st5tt5os}6o{201ts}ep{17st5tt5os}es{17ss5ts}et{17ss5ts}eu{17ss5ts}ev{17ss5ts}6z{17su5tu5os5qt}fm{17su5tu5os5qt}fn{17su5tu5os5qt}fo{17su5tu5os5qt}fp{17su5tu5os5qt}fq{17su5tu5os5qt}fs{17su5tu5os5qt}ft{17su5tu5ot}7m{5os}fv{17su5tu5ot}fw{17su5tu5ot}}}"),ZapfDingbats:d("{'widths'{k4u2k1w'fof'6o}'kerning'{'fof'-6o}}"),"Courier-Bold":d("{'widths'{k3w'fof'6o}'kerning'{'fof'-6o}}"),"Times-Italic":d("{'widths'{k3n2q4ycx2l201n3m201o5t201s2l201t2l201u2l201w3r201x3r201y3r2k1t2l2l202m2n2n3m2o3m2p5n202q5t2r1p2s2l2t2l2u3m2v4n2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v2l3w4n3x4n3y4n3z3m4k5w4l3x4m3x4n4m4o4s4p3x4q3x4r4s4s4s4t2l4u2w4v4m4w3r4x5n4y4m4z4s5k3x5l4s5m3x5n3m5o3r5p4s5q3x5r5n5s3x5t3r5u3r5v2r5w1w5x2r5y2u5z3m6k2l6l3m6m3m6n2w6o3m6p2w6q1w6r3m6s3m6t1w6u1w6v2w6w1w6x4s6y3m6z3m7k3m7l3m7m2r7n2r7o1w7p3m7q2w7r4m7s2w7t2w7u2r7v2s7w1v7x2s7y3q202l3mcl3xal2ram3man3mao3map3mar3mas2lat4wau1vav3maw4nay4waz2lbk2sbl4n'fof'6obo2lbp3mbq3obr1tbs2lbu1zbv3mbz3mck3x202k3mcm3xcn3xco3xcp3xcq5tcr4mcs3xct3xcu3xcv3xcw2l2m2ucy2lcz2ldl4mdm4sdn4sdo4sdp4sdq4sds4sdt4sdu4sdv4sdw4sdz3mek3mel3mem3men3meo3mep3meq4mer2wes2wet2weu2wev2wew1wex1wey1wez1wfl3mfm3mfn3mfo3mfp3mfq3mfr4nfs3mft3mfu3mfv3mfw3mfz2w203k6o212m6m2dw2l2cq2l3t3m3u2l17s3r19m3m}'kerning'{cl{5kt4qw}201s{201sw}201t{201tw2wy2yy6q-t}201x{2wy2yy}2k{201tw}2w{7qs4qy7rs5ky7mw5os5qx5ru17su5tu}2x{17ss5ts5os}2y{7qs4qy7rs5ky7mw5os5qx5ru17su5tu}'fof'-6o6t{17ss5ts5qs}7t{5os}3v{5qs}7p{17su5tu5qs}ck{5kt4qw}4l{5kt4qw}cm{5kt4qw}cn{5kt4qw}co{5kt4qw}cp{5kt4qw}6l{4qs5ks5ou5qw5ru17su5tu}17s{2ks}5q{ckvclvcmvcnvcovcpv4lv}5r{ckuclucmucnucoucpu4lu}5t{2ks}6p{4qs5ks5ou5qw5ru17su5tu}ek{4qs5ks5ou5qw5ru17su5tu}el{4qs5ks5ou5qw5ru17su5tu}em{4qs5ks5ou5qw5ru17su5tu}en{4qs5ks5ou5qw5ru17su5tu}eo{4qs5ks5ou5qw5ru17su5tu}ep{4qs5ks5ou5qw5ru17su5tu}es{5ks5qs4qs}et{4qs5ks5ou5qw5ru17su5tu}eu{4qs5ks5qw5ru17su5tu}ev{5ks5qs4qs}ex{17ss5ts5qs}6z{4qv5ks5ou5qw5ru17su5tu}fm{4qv5ks5ou5qw5ru17su5tu}fn{4qv5ks5ou5qw5ru17su5tu}fo{4qv5ks5ou5qw5ru17su5tu}fp{4qv5ks5ou5qw5ru17su5tu}fq{4qv5ks5ou5qw5ru17su5tu}7r{5os}fs{4qv5ks5ou5qw5ru17su5tu}ft{17su5tu5qs}fu{17su5tu5qs}fv{17su5tu5qs}fw{17su5tu5qs}}}"),"Times-Roman":d("{'widths'{k3n2q4ycx2l201n3m201o6o201s2l201t2l201u2l201w2w201x2w201y2w2k1t2l2l202m2n2n3m2o3m2p5n202q6o2r1m2s2l2t2l2u3m2v3s2w1t2x2l2y1t2z1w3k3m3l3m3m3m3n3m3o3m3p3m3q3m3r3m3s3m203t2l203u2l3v1w3w3s3x3s3y3s3z2w4k5w4l4s4m4m4n4m4o4s4p3x4q3r4r4s4s4s4t2l4u2r4v4s4w3x4x5t4y4s4z4s5k3r5l4s5m4m5n3r5o3x5p4s5q4s5r5y5s4s5t4s5u3x5v2l5w1w5x2l5y2z5z3m6k2l6l2w6m3m6n2w6o3m6p2w6q2l6r3m6s3m6t1w6u1w6v3m6w1w6x4y6y3m6z3m7k3m7l3m7m2l7n2r7o1w7p3m7q3m7r4s7s3m7t3m7u2w7v3k7w1o7x3k7y3q202l3mcl4sal2lam3man3mao3map3mar3mas2lat4wau1vav3maw3say4waz2lbk2sbl3s'fof'6obo2lbp3mbq2xbr1tbs2lbu1zbv3mbz2wck4s202k3mcm4scn4sco4scp4scq5tcr4mcs3xct3xcu3xcv3xcw2l2m2tcy2lcz2ldl4sdm4sdn4sdo4sdp4sdq4sds4sdt4sdu4sdv4sdw4sdz3mek2wel2wem2wen2weo2wep2weq4mer2wes2wet2weu2wev2wew1wex1wey1wez1wfl3mfm3mfn3mfo3mfp3mfq3mfr3sfs3mft3mfu3mfv3mfw3mfz3m203k6o212m6m2dw2l2cq2l3t3m3u1w17s4s19m3m}'kerning'{cl{4qs5ku17sw5ou5qy5rw201ss5tw201ws}201s{201ss}201t{ckw4lwcmwcnwcowcpwclw4wu201ts}2k{201ts}2w{4qs5kw5os5qx5ru17sx5tx}2x{17sw5tw5ou5qu}2y{4qs5kw5os5qx5ru17sx5tx}'fof'-6o7t{ckuclucmucnucoucpu4lu5os5rs}3u{17su5tu5qs}3v{17su5tu5qs}7p{17sw5tw5qs}ck{4qs5ku17sw5ou5qy5rw201ss5tw201ws}4l{4qs5ku17sw5ou5qy5rw201ss5tw201ws}cm{4qs5ku17sw5ou5qy5rw201ss5tw201ws}cn{4qs5ku17sw5ou5qy5rw201ss5tw201ws}co{4qs5ku17sw5ou5qy5rw201ss5tw201ws}cp{4qs5ku17sw5ou5qy5rw201ss5tw201ws}6l{17su5tu5os5qw5rs}17s{2ktclvcmvcnvcovcpv4lv4wuckv}5o{ckwclwcmwcnwcowcpw4lw4wu}5q{ckyclycmycnycoycpy4ly4wu5ms}5r{cktcltcmtcntcotcpt4lt4ws}5t{2ktclvcmvcnvcovcpv4lv4wuckv}7q{cksclscmscnscoscps4ls}6p{17su5tu5qw5rs}ek{5qs5rs}el{17su5tu5os5qw5rs}em{17su5tu5os5qs5rs}en{17su5qs5rs}eo{5qs5rs}ep{17su5tu5os5qw5rs}es{5qs}et{17su5tu5qw5rs}eu{17su5tu5qs5rs}ev{5qs}6z{17sv5tv5os5qx5rs}fm{5os5qt5rs}fn{17sv5tv5os5qx5rs}fo{17sv5tv5os5qx5rs}fp{5os5qt5rs}fq{5os5qt5rs}7r{ckuclucmucnucoucpu4lu5os}fs{17sv5tv5os5qx5rs}ft{17ss5ts5qs}fu{17sw5tw5qs}fv{17sw5tw5qs}fw{17ss5ts5qs}fz{ckuclucmucnucoucpu4lu5os5rs}}}"),"Helvetica-Oblique":d("{'widths'{k3p2q4mcx1w201n3r201o6o201s1q201t1q201u1q201w2l201x2l201y2l2k1w2l1w202m2n2n3r2o3r2p5t202q6o2r1n2s2l2t2l2u2r2v3u2w1w2x2l2y1w2z1w3k3r3l3r3m3r3n3r3o3r3p3r3q3r3r3r3s3r203t2l203u2l3v1w3w3u3x3u3y3u3z3r4k6p4l4m4m4m4n4s4o4s4p4m4q3x4r4y4s4s4t1w4u3m4v4m4w3r4x5n4y4s4z4y5k4m5l4y5m4s5n4m5o3x5p4s5q4m5r5y5s4m5t4m5u3x5v1w5w1w5x1w5y2z5z3r6k2l6l3r6m3r6n3m6o3r6p3r6q1w6r3r6s3r6t1q6u1q6v3m6w1q6x5n6y3r6z3r7k3r7l3r7m2l7n3m7o1w7p3r7q3m7r4s7s3m7t3m7u3m7v2l7w1u7x2l7y3u202l3rcl4mal2lam3ran3rao3rap3rar3ras2lat4tau2pav3raw3uay4taz2lbk2sbl3u'fof'6obo2lbp3rbr1wbs2lbu2obv3rbz3xck4m202k3rcm4mcn4mco4mcp4mcq6ocr4scs4mct4mcu4mcv4mcw1w2m2ncy1wcz1wdl4sdm4ydn4ydo4ydp4ydq4yds4ydt4sdu4sdv4sdw4sdz3xek3rel3rem3ren3reo3rep3req5ter3mes3ret3reu3rev3rew1wex1wey1wez1wfl3rfm3rfn3rfo3rfp3rfq3rfr3ufs3xft3rfu3rfv3rfw3rfz3m203k6o212m6o2dw2l2cq2l3t3r3u1w17s4m19m3r}'kerning'{5q{4wv}cl{4qs5kw5ow5qs17sv5tv}201t{2wu4w1k2yu}201x{2wu4wy2yu}17s{2ktclucmucnu4otcpu4lu4wycoucku}2w{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}2x{17sy5ty5oy5qs}2y{7qs4qz5k1m17sy5ow5qx5rsfsu5ty7tufzu}'fof'-6o7p{17sv5tv5ow}ck{4qs5kw5ow5qs17sv5tv}4l{4qs5kw5ow5qs17sv5tv}cm{4qs5kw5ow5qs17sv5tv}cn{4qs5kw5ow5qs17sv5tv}co{4qs5kw5ow5qs17sv5tv}cp{4qs5kw5ow5qs17sv5tv}6l{17sy5ty5ow}do{17st5tt}4z{17st5tt}7s{fst}dm{17st5tt}dn{17st5tt}5o{ckwclwcmwcnwcowcpw4lw4wv}dp{17st5tt}dq{17st5tt}7t{5ow}ds{17st5tt}5t{2ktclucmucnu4otcpu4lu4wycoucku}fu{17sv5tv5ow}6p{17sy5ty5ow5qs}ek{17sy5ty5ow}el{17sy5ty5ow}em{17sy5ty5ow}en{5ty}eo{17sy5ty5ow}ep{17sy5ty5ow}es{17sy5ty5qs}et{17sy5ty5ow5qs}eu{17sy5ty5ow5qs}ev{17sy5ty5ow5qs}6z{17sy5ty5ow5qs}fm{17sy5ty5ow5qs}fn{17sy5ty5ow5qs}fo{17sy5ty5ow5qs}fp{17sy5ty5qs}fq{17sy5ty5ow5qs}7r{5ow}fs{17sy5ty5ow5qs}ft{17sv5tv5ow}7m{5ow}fv{17sv5tv5ow}fw{17sv5tv5ow}}}")}};t.events.push(["addFont",function(w){var p=w.font,v=g.Unicode[p.postScriptName];v&&(p.metadata.Unicode={},p.metadata.Unicode.widths=v.widths,p.metadata.Unicode.kerning=v.kerning);var b=f.Unicode[p.postScriptName];b&&(p.metadata.Unicode.encoding=b,p.encoding=b.codePages[0])}])}(Be.API),function(t){var e=function(a){for(var r=a.length,n=new Uint8Array(r),s=0;s<r;s++)n[s]=a.charCodeAt(s);return n};t.API.events.push(["addFont",function(a){var r=void 0,n=a.font,s=a.instance;if(!n.isStandardFont){if(s===void 0)throw new Error("Font does not exist in vFS, import fonts or remove declaration doc.addFont('"+n.postScriptName+"').");if(typeof(r=s.existsFileInVFS(n.postScriptName)===!1?s.loadFile(n.postScriptName):s.getFileFromVFS(n.postScriptName))!="string")throw new Error("Font is not stored as string-data in vFS, import fonts or remove declaration doc.addFont('"+n.postScriptName+"').");(function(o,l){l=/^\x00\x01\x00\x00/.test(l)?e(l):e(jo(l)),o.metadata=t.API.TTFFont.open(l),o.metadata.Unicode=o.metadata.Unicode||{encoding:{},kerning:{},widths:[]},o.metadata.glyIdsUsed=[0]})(n,r)}}])}(Be),Be.API.addSvgAsImage=function(t,e,a,r,n,s,o,l){if(isNaN(e)||isNaN(a))throw It.error("jsPDF.addSvgAsImage: Invalid coordinates",arguments),new Error("Invalid coordinates passed to jsPDF.addSvgAsImage");if(isNaN(r)||isNaN(n))throw It.error("jsPDF.addSvgAsImage: Invalid measurements",arguments),new Error("Invalid measurements (width and/or height) passed to jsPDF.addSvgAsImage");var d=document.createElement("canvas");d.width=r,d.height=n;var c=d.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,d.width,d.height);var f={ignoreMouse:!0,ignoreAnimation:!0,ignoreDimensions:!0},g=this;return(Qe.canvg?Promise.resolve(Qe.canvg):Hl(()=>import("./index.es-otLag__L.js"),[])).catch(function(w){return Promise.reject(new Error("Could not load canvg: "+w))}).then(function(w){return w.default?w.default:w}).then(function(w){return w.fromString(c,t,f)},function(){return Promise.reject(new Error("Could not load canvg."))}).then(function(w){return w.render(f)}).then(function(){g.addImage(d.toDataURL("image/jpeg",1),e,a,r,n,o,l)})},Be.API.putTotalPages=function(t){var e,a=0;parseInt(this.internal.getFont().id.substr(1),10)<15?(e=new RegExp(t,"g"),a=this.internal.getNumberOfPages()):(e=new RegExp(this.pdfEscape16(t,this.internal.getFont()),"g"),a=this.pdfEscape16(this.internal.getNumberOfPages()+"",this.internal.getFont()));for(var r=1;r<=this.internal.getNumberOfPages();r++)for(var n=0;n<this.internal.pages[r].length;n++)this.internal.pages[r][n]=this.internal.pages[r][n].replace(e,a);return this},Be.API.viewerPreferences=function(t,e){var a;t=t||{},e=e||!1;var r,n,s,o={HideToolbar:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},HideMenubar:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},HideWindowUI:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},FitWindow:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},CenterWindow:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.3},DisplayDocTitle:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.4},NonFullScreenPageMode:{defaultValue:"UseNone",value:"UseNone",type:"name",explicitSet:!1,valueSet:["UseNone","UseOutlines","UseThumbs","UseOC"],pdfVersion:1.3},Direction:{defaultValue:"L2R",value:"L2R",type:"name",explicitSet:!1,valueSet:["L2R","R2L"],pdfVersion:1.3},ViewArea:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},ViewClip:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},PrintArea:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},PrintClip:{defaultValue:"CropBox",value:"CropBox",type:"name",explicitSet:!1,valueSet:["MediaBox","CropBox","TrimBox","BleedBox","ArtBox"],pdfVersion:1.4},PrintScaling:{defaultValue:"AppDefault",value:"AppDefault",type:"name",explicitSet:!1,valueSet:["AppDefault","None"],pdfVersion:1.6},Duplex:{defaultValue:"",value:"none",type:"name",explicitSet:!1,valueSet:["Simplex","DuplexFlipShortEdge","DuplexFlipLongEdge","none"],pdfVersion:1.7},PickTrayByPDFSize:{defaultValue:!1,value:!1,type:"boolean",explicitSet:!1,valueSet:[!0,!1],pdfVersion:1.7},PrintPageRange:{defaultValue:"",value:"",type:"array",explicitSet:!1,valueSet:null,pdfVersion:1.7},NumCopies:{defaultValue:1,value:1,type:"integer",explicitSet:!1,valueSet:null,pdfVersion:1.7}},l=Object.keys(o),d=[],c=0,f=0,g=0;function w(v,b){var A,L=!1;for(A=0;A<v.length;A+=1)v[A]===b&&(L=!0);return L}if(this.internal.viewerpreferences===void 0&&(this.internal.viewerpreferences={},this.internal.viewerpreferences.configuration=JSON.parse(JSON.stringify(o)),this.internal.viewerpreferences.isSubscribed=!1),a=this.internal.viewerpreferences.configuration,t==="reset"||e===!0){var p=l.length;for(g=0;g<p;g+=1)a[l[g]].value=a[l[g]].defaultValue,a[l[g]].explicitSet=!1}if(jt(t)==="object"){for(n in t)if(s=t[n],w(l,n)&&s!==void 0){if(a[n].type==="boolean"&&typeof s=="boolean")a[n].value=s;else if(a[n].type==="name"&&w(a[n].valueSet,s))a[n].value=s;else if(a[n].type==="integer"&&Number.isInteger(s))a[n].value=s;else if(a[n].type==="array"){for(c=0;c<s.length;c+=1)if(r=!0,s[c].length===1&&typeof s[c][0]=="number")d.push(String(s[c]-1));else if(s[c].length>1){for(f=0;f<s[c].length;f+=1)typeof s[c][f]!="number"&&(r=!1);r===!0&&d.push([s[c][0]-1,s[c][1]-1].join(" "))}a[n].value="["+d.join(" ")+"]"}else a[n].value=a[n].defaultValue;a[n].explicitSet=!0}}return this.internal.viewerpreferences.isSubscribed===!1&&(this.internal.events.subscribe("putCatalog",function(){var v,b=[];for(v in a)a[v].explicitSet===!0&&(a[v].type==="name"?b.push("/"+v+" /"+a[v].value):b.push("/"+v+" "+a[v].value));b.length!==0&&this.internal.write(`/ViewerPreferences
<<
`+b.join(`
`)+`
>>`)}),this.internal.viewerpreferences.isSubscribed=!0),this.internal.viewerpreferences.configuration=a,this},function(t){var e=function(){var r='<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:jspdf="'+this.internal.__metadata__.namespaceuri+'"><jspdf:metadata>',n=unescape(encodeURIComponent('<x:xmpmeta xmlns:x="adobe:ns:meta/">')),s=unescape(encodeURIComponent(r)),o=unescape(encodeURIComponent(this.internal.__metadata__.metadata)),l=unescape(encodeURIComponent("</jspdf:metadata></rdf:Description></rdf:RDF>")),d=unescape(encodeURIComponent("</x:xmpmeta>")),c=s.length+o.length+l.length+n.length+d.length;this.internal.__metadata__.metadata_object_number=this.internal.newObject(),this.internal.write("<< /Type /Metadata /Subtype /XML /Length "+c+" >>"),this.internal.write("stream"),this.internal.write(n+s+o+l+d),this.internal.write("endstream"),this.internal.write("endobj")},a=function(){this.internal.__metadata__.metadata_object_number&&this.internal.write("/Metadata "+this.internal.__metadata__.metadata_object_number+" 0 R")};t.addMetadata=function(r,n){return this.internal.__metadata__===void 0&&(this.internal.__metadata__={metadata:r,namespaceuri:n||"http://jspdf.default.namespaceuri/"},this.internal.events.subscribe("putCatalog",a),this.internal.events.subscribe("postPutResources",e)),this}}(Be.API),function(t){var e=t.API,a=e.pdfEscape16=function(s,o){for(var l,d=o.metadata.Unicode.widths,c=["","0","00","000","0000"],f=[""],g=0,w=s.length;g<w;++g){if(l=o.metadata.characterToGlyph(s.charCodeAt(g)),o.metadata.glyIdsUsed.push(l),o.metadata.toUnicode[l]=s.charCodeAt(g),d.indexOf(l)==-1&&(d.push(l),d.push([parseInt(o.metadata.widthOfGlyph(l),10)])),l=="0")return f.join("");l=l.toString(16),f.push(c[4-l.length],l)}return f.join("")},r=function(s){var o,l,d,c,f,g,w;for(f=`/CIDInit /ProcSet findresource begin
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
endcodespacerange`,d=[],g=0,w=(l=Object.keys(s).sort(function(p,v){return p-v})).length;g<w;g++)o=l[g],d.length>=100&&(f+=`
`+d.length+` beginbfchar
`+d.join(`
`)+`
endbfchar`,d=[]),s[o]!==void 0&&s[o]!==null&&typeof s[o].toString=="function"&&(c=("0000"+s[o].toString(16)).slice(-4),o=("0000"+(+o).toString(16)).slice(-4),d.push("<"+o+"><"+c+">"));return d.length&&(f+=`
`+d.length+` beginbfchar
`+d.join(`
`)+`
endbfchar
`),f+`endcmap
CMapName currentdict /CMap defineresource pop
end
end`};e.events.push(["putFont",function(s){(function(o){var l=o.font,d=o.out,c=o.newObject,f=o.putStream;if(l.metadata instanceof t.API.TTFFont&&l.encoding==="Identity-H"){for(var g=l.metadata.Unicode.widths,w=l.metadata.subset.encode(l.metadata.glyIdsUsed,1),p="",v=0;v<w.length;v++)p+=String.fromCharCode(w[v]);var b=c();f({data:p,addLength1:!0,objectId:b}),d("endobj");var A=c();f({data:r(l.metadata.toUnicode),addLength1:!0,objectId:A}),d("endobj");var L=c();d("<<"),d("/Type /FontDescriptor"),d("/FontName /"+Ts(l.fontName)),d("/FontFile2 "+b+" 0 R"),d("/FontBBox "+t.API.PDFObject.convert(l.metadata.bbox)),d("/Flags "+l.metadata.flags),d("/StemV "+l.metadata.stemV),d("/ItalicAngle "+l.metadata.italicAngle),d("/Ascent "+l.metadata.ascender),d("/Descent "+l.metadata.decender),d("/CapHeight "+l.metadata.capHeight),d(">>"),d("endobj");var _=c();d("<<"),d("/Type /Font"),d("/BaseFont /"+Ts(l.fontName)),d("/FontDescriptor "+L+" 0 R"),d("/W "+t.API.PDFObject.convert(g)),d("/CIDToGIDMap /Identity"),d("/DW 1000"),d("/Subtype /CIDFontType2"),d("/CIDSystemInfo"),d("<<"),d("/Supplement 0"),d("/Registry (Adobe)"),d("/Ordering ("+l.encoding+")"),d(">>"),d(">>"),d("endobj"),l.objectNumber=c(),d("<<"),d("/Type /Font"),d("/Subtype /Type0"),d("/ToUnicode "+A+" 0 R"),d("/BaseFont /"+Ts(l.fontName)),d("/Encoding /"+l.encoding),d("/DescendantFonts ["+_+" 0 R]"),d(">>"),d("endobj"),l.isAlreadyPutted=!0}})(s)}]),e.events.push(["putFont",function(s){(function(o){var l=o.font,d=o.out,c=o.newObject,f=o.putStream;if(l.metadata instanceof t.API.TTFFont&&l.encoding==="WinAnsiEncoding"){for(var g=l.metadata.rawData,w="",p=0;p<g.length;p++)w+=String.fromCharCode(g[p]);var v=c();f({data:w,addLength1:!0,objectId:v}),d("endobj");var b=c();f({data:r(l.metadata.toUnicode),addLength1:!0,objectId:b}),d("endobj");var A=c();d("<<"),d("/Descent "+l.metadata.decender),d("/CapHeight "+l.metadata.capHeight),d("/StemV "+l.metadata.stemV),d("/Type /FontDescriptor"),d("/FontFile2 "+v+" 0 R"),d("/Flags 96"),d("/FontBBox "+t.API.PDFObject.convert(l.metadata.bbox)),d("/FontName /"+Ts(l.fontName)),d("/ItalicAngle "+l.metadata.italicAngle),d("/Ascent "+l.metadata.ascender),d(">>"),d("endobj"),l.objectNumber=c();for(var L=0;L<l.metadata.hmtx.widths.length;L++)l.metadata.hmtx.widths[L]=parseInt(l.metadata.hmtx.widths[L]*(1e3/l.metadata.head.unitsPerEm));d("<</Subtype/TrueType/Type/Font/ToUnicode "+b+" 0 R/BaseFont/"+Ts(l.fontName)+"/FontDescriptor "+A+" 0 R/Encoding/"+l.encoding+" /FirstChar 29 /LastChar 255 /Widths "+t.API.PDFObject.convert(l.metadata.hmtx.widths)+">>"),d("endobj"),l.isAlreadyPutted=!0}})(s)}]);var n=function(s){var o,l=s.text||"",d=s.x,c=s.y,f=s.options||{},g=s.mutex||{},w=g.pdfEscape,p=g.activeFontKey,v=g.fonts,b=p,A="",L=0,_="",S=v[b].encoding;if(v[b].encoding!=="Identity-H")return{text:l,x:d,y:c,options:f,mutex:g};for(_=l,b=p,Array.isArray(l)&&(_=l[0]),L=0;L<_.length;L+=1)v[b].metadata.hasOwnProperty("cmap")&&(o=v[b].metadata.cmap.unicode.codeMap[_[L].charCodeAt(0)]),o||_[L].charCodeAt(0)<256&&v[b].metadata.hasOwnProperty("Unicode")?A+=_[L]:A+="";var k="";return parseInt(b.slice(1))<14||S==="WinAnsiEncoding"?k=w(A,b).split("").map(function($){return $.charCodeAt(0).toString(16)}).join(""):S==="Identity-H"&&(k=a(A,v[b])),g.isHex=!0,{text:k,x:d,y:c,options:f,mutex:g}};e.events.push(["postProcessText",function(s){var o=s.text||"",l=[],d={text:o,x:s.x,y:s.y,options:s.options,mutex:s.mutex};if(Array.isArray(o)){var c=0;for(c=0;c<o.length;c+=1)Array.isArray(o[c])&&o[c].length===3?l.push([n(Object.assign({},d,{text:o[c][0]})).text,o[c][1],o[c][2]]):l.push(n(Object.assign({},d,{text:o[c]})).text);s.text=l}else s.text=n(Object.assign({},d,{text:o})).text}])}(Be),function(t){var e=function(){return this.internal.vFS===void 0&&(this.internal.vFS={}),!0};t.existsFileInVFS=function(a){return e.call(this),this.internal.vFS[a]!==void 0},t.addFileToVFS=function(a,r){return e.call(this),this.internal.vFS[a]=r,this},t.getFileFromVFS=function(a){return e.call(this),this.internal.vFS[a]!==void 0?this.internal.vFS[a]:null}}(Be.API),function(t){t.__bidiEngine__=t.prototype.__bidiEngine__=function(r){var n,s,o,l,d,c,f,g=e,w=[[0,3,0,1,0,0,0],[0,3,0,1,2,2,0],[0,3,0,17,2,0,1],[0,3,5,5,4,1,0],[0,3,21,21,4,0,1],[0,3,5,5,4,2,0]],p=[[2,0,1,1,0,1,0],[2,0,1,1,0,2,0],[2,0,2,1,3,2,0],[2,0,2,33,3,1,1]],v={L:0,R:1,EN:2,AN:3,N:4,B:5,S:6},b={0:0,5:1,6:2,7:3,32:4,251:5,254:6,255:7},A=["(",")","(","<",">","<","[","]","[","{","}","{","«","»","«","‹","›","‹","⁅","⁆","⁅","⁽","⁾","⁽","₍","₎","₍","≤","≥","≤","〈","〉","〈","﹙","﹚","﹙","﹛","﹜","﹛","﹝","﹞","﹝","﹤","﹥","﹤"],L=new RegExp(/^([1-4|9]|1[0-9]|2[0-9]|3[0168]|4[04589]|5[012]|7[78]|159|16[0-9]|17[0-2]|21[569]|22[03489]|250)$/),_=!1,S=0;this.__bidiEngine__={};var k=function(T){var j=T.charCodeAt(),O=j>>8,q=b[O];return q!==void 0?g[256*q+(255&j)]:O===252||O===253?"AL":L.test(O)?"L":O===8?"R":"N"},$=function(T){for(var j,O=0;O<T.length;O++){if((j=k(T.charAt(O)))==="L")return!1;if(j==="R")return!0}return!1},M=function(T,j,O,q){var Z,se,ce,Q,pe=j[q];switch(pe){case"L":case"R":case"LRE":case"RLE":case"LRO":case"RLO":case"PDF":_=!1;break;case"N":case"AN":break;case"EN":_&&(pe="AN");break;case"AL":_=!0,pe="R";break;case"WS":case"BN":pe="N";break;case"CS":q<1||q+1>=j.length||(Z=O[q-1])!=="EN"&&Z!=="AN"||(se=j[q+1])!=="EN"&&se!=="AN"?pe="N":_&&(se="AN"),pe=se===Z?se:"N";break;case"ES":pe=(Z=q>0?O[q-1]:"B")==="EN"&&q+1<j.length&&j[q+1]==="EN"?"EN":"N";break;case"ET":if(q>0&&O[q-1]==="EN"){pe="EN";break}if(_){pe="N";break}for(ce=q+1,Q=j.length;ce<Q&&j[ce]==="ET";)ce++;pe=ce<Q&&j[ce]==="EN"?"EN":"N";break;case"NSM":if(o&&!l){for(Q=j.length,ce=q+1;ce<Q&&j[ce]==="NSM";)ce++;if(ce<Q){var ae=T[q],ne=ae>=1425&&ae<=2303||ae===64286;if(Z=j[ce],ne&&(Z==="R"||Z==="AL")){pe="R";break}}}pe=q<1||(Z=j[q-1])==="B"?"N":O[q-1];break;case"B":_=!1,n=!0,pe=S;break;case"S":s=!0,pe="N"}return pe},H=function(T,j,O){var q=T.split("");return O&&D(q,O,{hiLevel:S}),q.reverse(),j&&j.reverse(),q.join("")},D=function(T,j,O){var q,Z,se,ce,Q,pe=-1,ae=T.length,ne=0,y=[],B=S?p:w,W=[];for(_=!1,n=!1,s=!1,Z=0;Z<ae;Z++)W[Z]=k(T[Z]);for(se=0;se<ae;se++){if(Q=ne,y[se]=M(T,W,y,se),q=240&(ne=B[Q][v[y[se]]]),ne&=15,j[se]=ce=B[ne][5],q>0)if(q===16){for(Z=pe;Z<se;Z++)j[Z]=1;pe=-1}else pe=-1;if(B[ne][6])pe===-1&&(pe=se);else if(pe>-1){for(Z=pe;Z<se;Z++)j[Z]=ce;pe=-1}W[se]==="B"&&(j[se]=0),O.hiLevel|=ce}s&&function(J,V,re){for(var fe=0;fe<re;fe++)if(J[fe]==="S"){V[fe]=S;for(var me=fe-1;me>=0&&J[me]==="WS";me--)V[me]=S}}(W,j,ae)},R=function(T,j,O,q,Z){if(!(Z.hiLevel<T)){if(T===1&&S===1&&!n)return j.reverse(),void(O&&O.reverse());for(var se,ce,Q,pe,ae=j.length,ne=0;ne<ae;){if(q[ne]>=T){for(Q=ne+1;Q<ae&&q[Q]>=T;)Q++;for(pe=ne,ce=Q-1;pe<ce;pe++,ce--)se=j[pe],j[pe]=j[ce],j[ce]=se,O&&(se=O[pe],O[pe]=O[ce],O[ce]=se);ne=Q}ne++}}},Y=function(T,j,O){var q=T.split(""),Z={hiLevel:S};return O||(O=[]),D(q,O,Z),function(se,ce,Q){if(Q.hiLevel!==0&&f)for(var pe,ae=0;ae<se.length;ae++)ce[ae]===1&&(pe=A.indexOf(se[ae]))>=0&&(se[ae]=A[pe+1])}(q,O,Z),R(2,q,j,O,Z),R(1,q,j,O,Z),q.join("")};return this.__bidiEngine__.doBidiReorder=function(T,j,O){if(function(Z,se){if(se)for(var ce=0;ce<Z.length;ce++)se[ce]=ce;l===void 0&&(l=$(Z)),c===void 0&&(c=$(Z))}(T,j),o||!d||c)if(o&&d&&l^c)S=l?1:0,T=H(T,j,O);else if(!o&&d&&c)S=l?1:0,T=Y(T,j,O),T=H(T,j);else if(!o||l||d||c){if(o&&!d&&l^c)T=H(T,j),l?(S=0,T=Y(T,j,O)):(S=1,T=Y(T,j,O),T=H(T,j));else if(o&&l&&!d&&c)S=1,T=Y(T,j,O),T=H(T,j);else if(!o&&!d&&l^c){var q=f;l?(S=1,T=Y(T,j,O),S=0,f=!1,T=Y(T,j,O),f=q):(S=0,T=Y(T,j,O),T=H(T,j),S=1,f=!1,T=Y(T,j,O),f=q,T=H(T,j))}}else S=0,T=Y(T,j,O);else S=l?1:0,T=Y(T,j,O);return T},this.__bidiEngine__.setOptions=function(T){T&&(o=T.isInputVisual,d=T.isOutputVisual,l=T.isInputRtl,c=T.isOutputRtl,f=T.isSymmetricSwapping)},this.__bidiEngine__.setOptions(r),this.__bidiEngine__};var e=["BN","BN","BN","BN","BN","BN","BN","BN","BN","S","B","S","WS","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","B","B","B","S","WS","N","N","ET","ET","ET","N","N","N","N","N","ES","CS","ES","CS","CS","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","CS","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","BN","BN","BN","BN","BN","BN","B","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","BN","CS","N","ET","ET","ET","ET","N","N","N","N","L","N","N","BN","N","N","ET","ET","EN","EN","N","L","N","N","N","EN","L","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","L","L","L","L","L","L","L","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","L","N","N","N","N","N","ET","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","R","NSM","R","NSM","NSM","R","NSM","NSM","R","NSM","N","N","N","N","N","N","N","N","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","N","N","N","N","N","R","R","R","R","R","N","N","N","N","N","N","N","N","N","N","N","AN","AN","AN","AN","AN","AN","N","N","AL","ET","ET","AL","CS","AL","N","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AL","AL","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AN","AN","AN","AN","AN","AN","AN","AN","AN","AN","ET","AN","AN","AL","AL","AL","NSM","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AN","N","NSM","NSM","NSM","NSM","NSM","NSM","AL","AL","NSM","NSM","N","NSM","NSM","NSM","NSM","AL","AL","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","N","AL","AL","NSM","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","AL","N","N","N","N","N","N","N","N","N","N","N","N","N","N","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","R","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","R","R","N","N","N","N","R","N","N","N","N","N","WS","WS","WS","WS","WS","WS","WS","WS","WS","WS","WS","BN","BN","BN","L","R","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","WS","B","LRE","RLE","PDF","LRO","RLO","CS","ET","ET","ET","ET","ET","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","CS","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","WS","BN","BN","BN","BN","BN","N","LRI","RLI","FSI","PDI","BN","BN","BN","BN","BN","BN","EN","L","N","N","EN","EN","EN","EN","EN","EN","ES","ES","N","N","N","L","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","ES","ES","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","ET","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","L","L","L","L","L","L","L","N","N","N","N","N","N","N","N","N","N","N","N","L","L","L","L","L","N","N","N","N","N","R","NSM","R","R","R","R","R","R","R","R","R","R","ES","R","R","R","R","R","R","R","R","R","R","R","R","R","N","R","R","R","R","R","N","R","N","R","R","N","R","R","N","R","R","R","R","R","R","R","R","R","R","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","NSM","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","CS","N","CS","N","N","CS","N","N","N","N","N","N","N","N","N","ET","N","N","ES","ES","N","N","N","N","N","ET","ET","N","N","N","N","N","AL","AL","AL","AL","AL","N","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","AL","N","N","BN","N","N","N","ET","ET","ET","N","N","N","N","N","ES","CS","ES","CS","CS","EN","EN","EN","EN","EN","EN","EN","EN","EN","EN","CS","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","N","N","N","N","N","N","N","N","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","L","N","N","N","L","L","L","L","L","L","N","N","L","L","L","L","L","L","N","N","L","L","L","L","L","L","N","N","L","L","L","N","N","N","ET","ET","N","N","N","ET","ET","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N","N"],a=new t.__bidiEngine__({isInputVisual:!0});t.API.events.push(["postProcessText",function(r){var n=r.text;r.x,r.y;var s=r.options||{};r.mutex,s.lang;var o=[];if(s.isInputVisual=typeof s.isInputVisual!="boolean"||s.isInputVisual,a.setOptions(s),Object.prototype.toString.call(n)==="[object Array]"){var l=0;for(o=[],l=0;l<n.length;l+=1)Object.prototype.toString.call(n[l])==="[object Array]"?o.push([a.doBidiReorder(n[l][0]),n[l][1],n[l][2]]):o.push([a.doBidiReorder(n[l])]);r.text=o}else r.text=a.doBidiReorder(n);a.setOptions({isInputVisual:!0})}])}(Be),Be.API.TTFFont=function(){function t(e){var a;if(this.rawData=e,a=this.contents=new qn(e),this.contents.pos=4,a.readString(4)==="ttcf")throw new Error("TTCF not supported.");a.pos=0,this.parse(),this.subset=new c5(this),this.registerTTF()}return t.open=function(e){return new t(e)},t.prototype.parse=function(){return this.directory=new Yy(this.contents),this.head=new Zy(this),this.name=new r5(this),this.cmap=new jm(this),this.toUnicode={},this.hhea=new Qy(this),this.maxp=new n5(this),this.hmtx=new s5(this),this.post=new t5(this),this.os2=new e5(this),this.loca=new d5(this),this.glyf=new i5(this),this.ascender=this.os2.exists&&this.os2.ascender||this.hhea.ascender,this.decender=this.os2.exists&&this.os2.decender||this.hhea.decender,this.lineGap=this.os2.exists&&this.os2.lineGap||this.hhea.lineGap,this.bbox=[this.head.xMin,this.head.yMin,this.head.xMax,this.head.yMax]},t.prototype.registerTTF=function(){var e,a,r,n,s;if(this.scaleFactor=1e3/this.head.unitsPerEm,this.bbox=(function(){var o,l,d,c;for(c=[],o=0,l=(d=this.bbox).length;o<l;o++)e=d[o],c.push(Math.round(e*this.scaleFactor));return c}).call(this),this.stemV=0,this.post.exists?(r=255&(n=this.post.italic_angle),32768&(a=n>>16)&&(a=-(1+(65535^a))),this.italicAngle=+(a+"."+r)):this.italicAngle=0,this.ascender=Math.round(this.ascender*this.scaleFactor),this.decender=Math.round(this.decender*this.scaleFactor),this.lineGap=Math.round(this.lineGap*this.scaleFactor),this.capHeight=this.os2.exists&&this.os2.capHeight||this.ascender,this.xHeight=this.os2.exists&&this.os2.xHeight||0,this.familyClass=(this.os2.exists&&this.os2.familyClass||0)>>8,this.isSerif=(s=this.familyClass)===1||s===2||s===3||s===4||s===5||s===7,this.isScript=this.familyClass===10,this.flags=0,this.post.isFixedPitch&&(this.flags|=1),this.isSerif&&(this.flags|=2),this.isScript&&(this.flags|=8),this.italicAngle!==0&&(this.flags|=64),this.flags|=32,!this.cmap.unicode)throw new Error("No unicode cmap for font")},t.prototype.characterToGlyph=function(e){var a;return((a=this.cmap.unicode)!=null?a.codeMap[e]:void 0)||0},t.prototype.widthOfGlyph=function(e){var a;return a=1e3/this.head.unitsPerEm,this.hmtx.forGlyph(e).advance*a},t.prototype.widthOfString=function(e,a,r){var n,s,o,l;for(o=0,s=0,l=(e=""+e).length;0<=l?s<l:s>l;s=0<=l?++s:--s)n=e.charCodeAt(s),o+=this.widthOfGlyph(this.characterToGlyph(n))+r*(1e3/a)||0;return o*(a/1e3)},t.prototype.lineHeight=function(e,a){var r;return a==null&&(a=!1),r=a?this.lineGap:0,(this.ascender+r-this.decender)/1e3*e},t}();var Sr,qn=function(){function t(e){this.data=e??[],this.pos=0,this.length=this.data.length}return t.prototype.readByte=function(){return this.data[this.pos++]},t.prototype.writeByte=function(e){return this.data[this.pos++]=e},t.prototype.readUInt32=function(){return 16777216*this.readByte()+(this.readByte()<<16)+(this.readByte()<<8)+this.readByte()},t.prototype.writeUInt32=function(e){return this.writeByte(e>>>24&255),this.writeByte(e>>16&255),this.writeByte(e>>8&255),this.writeByte(255&e)},t.prototype.readInt32=function(){var e;return(e=this.readUInt32())>=2147483648?e-4294967296:e},t.prototype.writeInt32=function(e){return e<0&&(e+=4294967296),this.writeUInt32(e)},t.prototype.readUInt16=function(){return this.readByte()<<8|this.readByte()},t.prototype.writeUInt16=function(e){return this.writeByte(e>>8&255),this.writeByte(255&e)},t.prototype.readInt16=function(){var e;return(e=this.readUInt16())>=32768?e-65536:e},t.prototype.writeInt16=function(e){return e<0&&(e+=65536),this.writeUInt16(e)},t.prototype.readString=function(e){var a,r;for(r=[],a=0;0<=e?a<e:a>e;a=0<=e?++a:--a)r[a]=String.fromCharCode(this.readByte());return r.join("")},t.prototype.writeString=function(e){var a,r,n;for(n=[],a=0,r=e.length;0<=r?a<r:a>r;a=0<=r?++a:--a)n.push(this.writeByte(e.charCodeAt(a)));return n},t.prototype.readShort=function(){return this.readInt16()},t.prototype.writeShort=function(e){return this.writeInt16(e)},t.prototype.readLongLong=function(){var e,a,r,n,s,o,l,d;return e=this.readByte(),a=this.readByte(),r=this.readByte(),n=this.readByte(),s=this.readByte(),o=this.readByte(),l=this.readByte(),d=this.readByte(),128&e?-1*(72057594037927940*(255^e)+281474976710656*(255^a)+1099511627776*(255^r)+4294967296*(255^n)+16777216*(255^s)+65536*(255^o)+256*(255^l)+(255^d)+1):72057594037927940*e+281474976710656*a+1099511627776*r+4294967296*n+16777216*s+65536*o+256*l+d},t.prototype.writeLongLong=function(e){var a,r;return a=Math.floor(e/4294967296),r=4294967295&e,this.writeByte(a>>24&255),this.writeByte(a>>16&255),this.writeByte(a>>8&255),this.writeByte(255&a),this.writeByte(r>>24&255),this.writeByte(r>>16&255),this.writeByte(r>>8&255),this.writeByte(255&r)},t.prototype.readInt=function(){return this.readInt32()},t.prototype.writeInt=function(e){return this.writeInt32(e)},t.prototype.read=function(e){var a,r;for(a=[],r=0;0<=e?r<e:r>e;r=0<=e?++r:--r)a.push(this.readByte());return a},t.prototype.write=function(e){var a,r,n,s;for(s=[],r=0,n=e.length;r<n;r++)a=e[r],s.push(this.writeByte(a));return s},t}(),Yy=function(){var t;function e(a){var r,n,s;for(this.scalarType=a.readInt(),this.tableCount=a.readShort(),this.searchRange=a.readShort(),this.entrySelector=a.readShort(),this.rangeShift=a.readShort(),this.tables={},n=0,s=this.tableCount;0<=s?n<s:n>s;n=0<=s?++n:--n)r={tag:a.readString(4),checksum:a.readInt(),offset:a.readInt(),length:a.readInt()},this.tables[r.tag]=r}return e.prototype.encode=function(a){var r,n,s,o,l,d,c,f,g,w,p,v,b;for(b in p=Object.keys(a).length,d=Math.log(2),g=16*Math.floor(Math.log(p)/d),o=Math.floor(g/d),f=16*p-g,(n=new qn).writeInt(this.scalarType),n.writeShort(p),n.writeShort(g),n.writeShort(o),n.writeShort(f),s=16*p,c=n.pos+s,l=null,v=[],a)for(w=a[b],n.writeString(b),n.writeInt(t(w)),n.writeInt(c),n.writeInt(w.length),v=v.concat(w),b==="head"&&(l=c),c+=w.length;c%4;)v.push(0),c++;return n.write(v),r=2981146554-t(n.data),n.pos=l+8,n.writeUInt32(r),n.data},t=function(a){var r,n,s,o;for(a=Cm.call(a);a.length%4;)a.push(0);for(s=new qn(a),n=0,r=0,o=a.length;r<o;r=r+=4)n+=s.readUInt32();return 4294967295&n},e}(),Xy={}.hasOwnProperty,Br=function(t,e){for(var a in e)Xy.call(e,a)&&(t[a]=e[a]);function r(){this.constructor=t}return r.prototype=e.prototype,t.prototype=new r,t.__super__=e.prototype,t};Sr=function(){function t(e){var a;this.file=e,a=this.file.directory.tables[this.tag],this.exists=!!a,a&&(this.offset=a.offset,this.length=a.length,this.parse(this.file.contents))}return t.prototype.parse=function(){},t.prototype.encode=function(){},t.prototype.raw=function(){return this.exists?(this.file.contents.pos=this.offset,this.file.contents.read(this.length)):null},t}();var Zy=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="head",t.prototype.parse=function(e){return e.pos=this.offset,this.version=e.readInt(),this.revision=e.readInt(),this.checkSumAdjustment=e.readInt(),this.magicNumber=e.readInt(),this.flags=e.readShort(),this.unitsPerEm=e.readShort(),this.created=e.readLongLong(),this.modified=e.readLongLong(),this.xMin=e.readShort(),this.yMin=e.readShort(),this.xMax=e.readShort(),this.yMax=e.readShort(),this.macStyle=e.readShort(),this.lowestRecPPEM=e.readShort(),this.fontDirectionHint=e.readShort(),this.indexToLocFormat=e.readShort(),this.glyphDataFormat=e.readShort()},t.prototype.encode=function(e){var a;return(a=new qn).writeInt(this.version),a.writeInt(this.revision),a.writeInt(this.checkSumAdjustment),a.writeInt(this.magicNumber),a.writeShort(this.flags),a.writeShort(this.unitsPerEm),a.writeLongLong(this.created),a.writeLongLong(this.modified),a.writeShort(this.xMin),a.writeShort(this.yMin),a.writeShort(this.xMax),a.writeShort(this.yMax),a.writeShort(this.macStyle),a.writeShort(this.lowestRecPPEM),a.writeShort(this.fontDirectionHint),a.writeShort(e),a.writeShort(this.glyphDataFormat),a.data},t}(),Dp=function(){function t(e,a){var r,n,s,o,l,d,c,f,g,w,p,v,b,A,L,_,S;switch(this.platformID=e.readUInt16(),this.encodingID=e.readShort(),this.offset=a+e.readInt(),g=e.pos,e.pos=this.offset,this.format=e.readUInt16(),this.length=e.readUInt16(),this.language=e.readUInt16(),this.isUnicode=this.platformID===3&&this.encodingID===1&&this.format===4||this.platformID===0&&this.format===4,this.codeMap={},this.format){case 0:for(d=0;d<256;++d)this.codeMap[d]=e.readByte();break;case 4:for(p=e.readUInt16(),w=p/2,e.pos+=6,s=function(){var k,$;for($=[],d=k=0;0<=w?k<w:k>w;d=0<=w?++k:--k)$.push(e.readUInt16());return $}(),e.pos+=2,b=function(){var k,$;for($=[],d=k=0;0<=w?k<w:k>w;d=0<=w?++k:--k)$.push(e.readUInt16());return $}(),c=function(){var k,$;for($=[],d=k=0;0<=w?k<w:k>w;d=0<=w?++k:--k)$.push(e.readUInt16());return $}(),f=function(){var k,$;for($=[],d=k=0;0<=w?k<w:k>w;d=0<=w?++k:--k)$.push(e.readUInt16());return $}(),n=(this.length-e.pos+this.offset)/2,l=function(){var k,$;for($=[],d=k=0;0<=n?k<n:k>n;d=0<=n?++k:--k)$.push(e.readUInt16());return $}(),d=L=0,S=s.length;L<S;d=++L)for(A=s[d],r=_=v=b[d];v<=A?_<=A:_>=A;r=v<=A?++_:--_)f[d]===0?o=r+c[d]:(o=l[f[d]/2+(r-v)-(w-d)]||0)!==0&&(o+=c[d]),this.codeMap[r]=65535&o}e.pos=g}return t.encode=function(e,a){var r,n,s,o,l,d,c,f,g,w,p,v,b,A,L,_,S,k,$,M,H,D,R,Y,T,j,O,q,Z,se,ce,Q,pe,ae,ne,y,B,W,J,V,re,fe,me,be,Le,$e;switch(q=new qn,o=Object.keys(e).sort(function(Ne,He){return Ne-He}),a){case"macroman":for(b=0,A=function(){var Ne=[];for(v=0;v<256;++v)Ne.push(0);return Ne}(),_={0:0},s={},Z=0,pe=o.length;Z<pe;Z++)_[me=e[n=o[Z]]]==null&&(_[me]=++b),s[n]={old:e[n],new:_[e[n]]},A[n]=_[e[n]];return q.writeUInt16(1),q.writeUInt16(0),q.writeUInt32(12),q.writeUInt16(0),q.writeUInt16(262),q.writeUInt16(0),q.write(A),{charMap:s,subtable:q.data,maxGlyphID:b+1};case"unicode":for(j=[],g=[],S=0,_={},r={},L=c=null,se=0,ae=o.length;se<ae;se++)_[$=e[n=o[se]]]==null&&(_[$]=++S),r[n]={old:$,new:_[$]},l=_[$]-n,L!=null&&l===c||(L&&g.push(L),j.push(n),c=l),L=n;for(L&&g.push(L),g.push(65535),j.push(65535),Y=2*(R=j.length),D=2*Math.pow(Math.log(R)/Math.LN2,2),w=Math.log(D/2)/Math.LN2,H=2*R-D,d=[],M=[],p=[],v=ce=0,ne=j.length;ce<ne;v=++ce){if(T=j[v],f=g[v],T===65535){d.push(0),M.push(0);break}if(T-(O=r[T].new)>=32768)for(d.push(0),M.push(2*(p.length+R-v)),n=Q=T;T<=f?Q<=f:Q>=f;n=T<=f?++Q:--Q)p.push(r[n].new);else d.push(O-T),M.push(0)}for(q.writeUInt16(3),q.writeUInt16(1),q.writeUInt32(12),q.writeUInt16(4),q.writeUInt16(16+8*R+2*p.length),q.writeUInt16(0),q.writeUInt16(Y),q.writeUInt16(D),q.writeUInt16(w),q.writeUInt16(H),re=0,y=g.length;re<y;re++)n=g[re],q.writeUInt16(n);for(q.writeUInt16(0),fe=0,B=j.length;fe<B;fe++)n=j[fe],q.writeUInt16(n);for(be=0,W=d.length;be<W;be++)l=d[be],q.writeUInt16(l);for(Le=0,J=M.length;Le<J;Le++)k=M[Le],q.writeUInt16(k);for($e=0,V=p.length;$e<V;$e++)b=p[$e],q.writeUInt16(b);return{charMap:r,subtable:q.data,maxGlyphID:S+1}}},t}(),jm=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="cmap",t.prototype.parse=function(e){var a,r,n;for(e.pos=this.offset,this.version=e.readUInt16(),n=e.readUInt16(),this.tables=[],this.unicode=null,r=0;0<=n?r<n:r>n;r=0<=n?++r:--r)a=new Dp(e,this.offset),this.tables.push(a),a.isUnicode&&this.unicode==null&&(this.unicode=a);return!0},t.encode=function(e,a){var r,n;return a==null&&(a="macroman"),r=Dp.encode(e,a),(n=new qn).writeUInt16(0),n.writeUInt16(1),r.table=n.data.concat(r.subtable),r},t}(),Qy=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="hhea",t.prototype.parse=function(e){return e.pos=this.offset,this.version=e.readInt(),this.ascender=e.readShort(),this.decender=e.readShort(),this.lineGap=e.readShort(),this.advanceWidthMax=e.readShort(),this.minLeftSideBearing=e.readShort(),this.minRightSideBearing=e.readShort(),this.xMaxExtent=e.readShort(),this.caretSlopeRise=e.readShort(),this.caretSlopeRun=e.readShort(),this.caretOffset=e.readShort(),e.pos+=8,this.metricDataFormat=e.readShort(),this.numberOfMetrics=e.readUInt16()},t}(),e5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="OS/2",t.prototype.parse=function(e){if(e.pos=this.offset,this.version=e.readUInt16(),this.averageCharWidth=e.readShort(),this.weightClass=e.readUInt16(),this.widthClass=e.readUInt16(),this.type=e.readShort(),this.ySubscriptXSize=e.readShort(),this.ySubscriptYSize=e.readShort(),this.ySubscriptXOffset=e.readShort(),this.ySubscriptYOffset=e.readShort(),this.ySuperscriptXSize=e.readShort(),this.ySuperscriptYSize=e.readShort(),this.ySuperscriptXOffset=e.readShort(),this.ySuperscriptYOffset=e.readShort(),this.yStrikeoutSize=e.readShort(),this.yStrikeoutPosition=e.readShort(),this.familyClass=e.readShort(),this.panose=function(){var a,r;for(r=[],a=0;a<10;++a)r.push(e.readByte());return r}(),this.charRange=function(){var a,r;for(r=[],a=0;a<4;++a)r.push(e.readInt());return r}(),this.vendorID=e.readString(4),this.selection=e.readShort(),this.firstCharIndex=e.readShort(),this.lastCharIndex=e.readShort(),this.version>0&&(this.ascent=e.readShort(),this.descent=e.readShort(),this.lineGap=e.readShort(),this.winAscent=e.readShort(),this.winDescent=e.readShort(),this.codePageRange=function(){var a,r;for(r=[],a=0;a<2;a=++a)r.push(e.readInt());return r}(),this.version>1))return this.xHeight=e.readShort(),this.capHeight=e.readShort(),this.defaultChar=e.readShort(),this.breakChar=e.readShort(),this.maxContext=e.readShort()},t}(),t5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="post",t.prototype.parse=function(e){var a,r,n;switch(e.pos=this.offset,this.format=e.readInt(),this.italicAngle=e.readInt(),this.underlinePosition=e.readShort(),this.underlineThickness=e.readShort(),this.isFixedPitch=e.readInt(),this.minMemType42=e.readInt(),this.maxMemType42=e.readInt(),this.minMemType1=e.readInt(),this.maxMemType1=e.readInt(),this.format){case 65536:case 196608:break;case 131072:var s;for(r=e.readUInt16(),this.glyphNameIndex=[],s=0;0<=r?s<r:s>r;s=0<=r?++s:--s)this.glyphNameIndex.push(e.readUInt16());for(this.names=[],n=[];e.pos<this.offset+this.length;)a=e.readByte(),n.push(this.names.push(e.readString(a)));return n;case 151552:return r=e.readUInt16(),this.offsets=e.read(r);case 262144:return this.map=(function(){var o,l,d;for(d=[],s=o=0,l=this.file.maxp.numGlyphs;0<=l?o<l:o>l;s=0<=l?++o:--o)d.push(e.readUInt32());return d}).call(this)}},t}(),a5=function(t,e){this.raw=t,this.length=t.length,this.platformID=e.platformID,this.encodingID=e.encodingID,this.languageID=e.languageID},r5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="name",t.prototype.parse=function(e){var a,r,n,s,o,l,d,c,f,g,w;for(e.pos=this.offset,e.readShort(),a=e.readShort(),l=e.readShort(),r=[],s=0;0<=a?s<a:s>a;s=0<=a?++s:--s)r.push({platformID:e.readShort(),encodingID:e.readShort(),languageID:e.readShort(),nameID:e.readShort(),length:e.readShort(),offset:this.offset+l+e.readShort()});for(d={},s=f=0,g=r.length;f<g;s=++f)n=r[s],e.pos=n.offset,c=e.readString(n.length),o=new a5(c,n),d[w=n.nameID]==null&&(d[w]=[]),d[n.nameID].push(o);this.strings=d,this.copyright=d[0],this.fontFamily=d[1],this.fontSubfamily=d[2],this.uniqueSubfamily=d[3],this.fontName=d[4],this.version=d[5];try{this.postscriptName=d[6][0].raw.replace(/[\x00-\x19\x80-\xff]/g,"")}catch{this.postscriptName=d[4][0].raw.replace(/[\x00-\x19\x80-\xff]/g,"")}return this.trademark=d[7],this.manufacturer=d[8],this.designer=d[9],this.description=d[10],this.vendorUrl=d[11],this.designerUrl=d[12],this.license=d[13],this.licenseUrl=d[14],this.preferredFamily=d[15],this.preferredSubfamily=d[17],this.compatibleFull=d[18],this.sampleText=d[19]},t}(),n5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="maxp",t.prototype.parse=function(e){return e.pos=this.offset,this.version=e.readInt(),this.numGlyphs=e.readUInt16(),this.maxPoints=e.readUInt16(),this.maxContours=e.readUInt16(),this.maxCompositePoints=e.readUInt16(),this.maxComponentContours=e.readUInt16(),this.maxZones=e.readUInt16(),this.maxTwilightPoints=e.readUInt16(),this.maxStorage=e.readUInt16(),this.maxFunctionDefs=e.readUInt16(),this.maxInstructionDefs=e.readUInt16(),this.maxStackElements=e.readUInt16(),this.maxSizeOfInstructions=e.readUInt16(),this.maxComponentElements=e.readUInt16(),this.maxComponentDepth=e.readUInt16()},t}(),s5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="hmtx",t.prototype.parse=function(e){var a,r,n,s,o,l,d;for(e.pos=this.offset,this.metrics=[],a=0,l=this.file.hhea.numberOfMetrics;0<=l?a<l:a>l;a=0<=l?++a:--a)this.metrics.push({advance:e.readUInt16(),lsb:e.readInt16()});for(n=this.file.maxp.numGlyphs-this.file.hhea.numberOfMetrics,this.leftSideBearings=function(){var c,f;for(f=[],a=c=0;0<=n?c<n:c>n;a=0<=n?++c:--c)f.push(e.readInt16());return f}(),this.widths=(function(){var c,f,g,w;for(w=[],c=0,f=(g=this.metrics).length;c<f;c++)s=g[c],w.push(s.advance);return w}).call(this),r=this.widths[this.widths.length-1],d=[],a=o=0;0<=n?o<n:o>n;a=0<=n?++o:--o)d.push(this.widths.push(r));return d},t.prototype.forGlyph=function(e){return e in this.metrics?this.metrics[e]:{advance:this.metrics[this.metrics.length-1].advance,lsb:this.leftSideBearings[e-this.metrics.length]}},t}(),Cm=[].slice,i5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="glyf",t.prototype.parse=function(){return this.cache={}},t.prototype.glyphFor=function(e){var a,r,n,s,o,l,d,c,f,g;return e in this.cache?this.cache[e]:(s=this.file.loca,a=this.file.contents,r=s.indexOf(e),(n=s.lengthOf(e))===0?this.cache[e]=null:(a.pos=this.offset+r,o=(l=new qn(a.read(n))).readShort(),c=l.readShort(),g=l.readShort(),d=l.readShort(),f=l.readShort(),this.cache[e]=o===-1?new l5(l,c,g,d,f):new o5(l,o,c,g,d,f),this.cache[e]))},t.prototype.encode=function(e,a,r){var n,s,o,l,d;for(o=[],s=[],l=0,d=a.length;l<d;l++)n=e[a[l]],s.push(o.length),n&&(o=o.concat(n.encode(r)));return s.push(o.length),{table:o,offsets:s}},t}(),o5=function(){function t(e,a,r,n,s,o){this.raw=e,this.numberOfContours=a,this.xMin=r,this.yMin=n,this.xMax=s,this.yMax=o,this.compound=!1}return t.prototype.encode=function(){return this.raw.data},t}(),l5=function(){function t(e,a,r,n,s){var o,l;for(this.raw=e,this.xMin=a,this.yMin=r,this.xMax=n,this.yMax=s,this.compound=!0,this.glyphIDs=[],this.glyphOffsets=[],o=this.raw;l=o.readShort(),this.glyphOffsets.push(o.pos),this.glyphIDs.push(o.readUInt16()),32&l;)o.pos+=1&l?4:2,128&l?o.pos+=8:64&l?o.pos+=4:8&l&&(o.pos+=2)}return t.prototype.encode=function(){var e,a,r;for(a=new qn(Cm.call(this.raw.data)),e=0,r=this.glyphIDs.length;e<r;++e)a.pos=this.glyphOffsets[e];return a.data},t}(),d5=function(){function t(){return t.__super__.constructor.apply(this,arguments)}return Br(t,Sr),t.prototype.tag="loca",t.prototype.parse=function(e){var a,r;return e.pos=this.offset,a=this.file.head.indexToLocFormat,this.offsets=a===0?(function(){var n,s;for(s=[],r=0,n=this.length;r<n;r+=2)s.push(2*e.readUInt16());return s}).call(this):(function(){var n,s;for(s=[],r=0,n=this.length;r<n;r+=4)s.push(e.readUInt32());return s}).call(this)},t.prototype.indexOf=function(e){return this.offsets[e]},t.prototype.lengthOf=function(e){return this.offsets[e+1]-this.offsets[e]},t.prototype.encode=function(e,a){for(var r=new Uint32Array(this.offsets.length),n=0,s=0,o=0;o<r.length;++o)if(r[o]=n,s<a.length&&a[s]==o){++s,r[o]=n;var l=this.offsets[o],d=this.offsets[o+1]-l;d>0&&(n+=d)}for(var c=new Array(4*r.length),f=0;f<r.length;++f)c[4*f+3]=255&r[f],c[4*f+2]=(65280&r[f])>>8,c[4*f+1]=(16711680&r[f])>>16,c[4*f]=(4278190080&r[f])>>24;return c},t}(),c5=function(){function t(e){this.font=e,this.subset={},this.unicodes={},this.next=33}return t.prototype.generateCmap=function(){var e,a,r,n,s;for(a in n=this.font.cmap.tables[0].codeMap,e={},s=this.subset)r=s[a],e[a]=n[r];return e},t.prototype.glyphsFor=function(e){var a,r,n,s,o,l,d;for(n={},o=0,l=e.length;o<l;o++)n[s=e[o]]=this.font.glyf.glyphFor(s);for(s in a=[],n)(r=n[s])!=null&&r.compound&&a.push.apply(a,r.glyphIDs);if(a.length>0)for(s in d=this.glyphsFor(a))r=d[s],n[s]=r;return n},t.prototype.encode=function(e,a){var r,n,s,o,l,d,c,f,g,w,p,v,b,A,L;for(n in r=jm.encode(this.generateCmap(),"unicode"),o=this.glyphsFor(e),p={0:0},L=r.charMap)p[(d=L[n]).old]=d.new;for(v in w=r.maxGlyphID,o)v in p||(p[v]=w++);return f=function(_){var S,k;for(S in k={},_)k[_[S]]=S;return k}(p),g=Object.keys(f).sort(function(_,S){return _-S}),b=function(){var _,S,k;for(k=[],_=0,S=g.length;_<S;_++)l=g[_],k.push(f[l]);return k}(),s=this.font.glyf.encode(o,b,p),c=this.font.loca.encode(s.offsets,b),A={cmap:this.font.cmap.raw(),glyf:s.table,loca:c,hmtx:this.font.hmtx.raw(),hhea:this.font.hhea.raw(),maxp:this.font.maxp.raw(),post:this.font.post.raw(),name:this.font.name.raw(),head:this.font.head.encode(a)},this.font.os2.exists&&(A["OS/2"]=this.font.os2.raw()),this.font.directory.encode(A)},t}();Be.API.PDFObject=function(){var t;function e(){}return t=function(a,r){return(Array(r+1).join("0")+a).slice(-r)},e.convert=function(a){var r,n,s,o;if(Array.isArray(a))return"["+function(){var l,d,c;for(c=[],l=0,d=a.length;l<d;l++)r=a[l],c.push(e.convert(r));return c}().join(" ")+"]";if(typeof a=="string")return"/"+a;if(a!=null&&a.isString)return"("+a+")";if(a instanceof Date)return"(D:"+t(a.getUTCFullYear(),4)+t(a.getUTCMonth(),2)+t(a.getUTCDate(),2)+t(a.getUTCHours(),2)+t(a.getUTCMinutes(),2)+t(a.getUTCSeconds(),2)+"Z)";if({}.toString.call(a)==="[object Object]"){for(n in s=["<<"],a)o=a[n],s.push("/"+n+" "+e.convert(o));return s.push(">>"),s.join(`
`)}return""+a},e}();const ns=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function u5(t={}){return{html:`
      <section class="space-y-6" data-invoice-shell>
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <div data-invoice-header>
            ${g5()}
          </div>
          <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div class="space-y-6" data-invoice-body>
              ${b5()}
            </div>
            <aside data-invoice-summary>
              ${x5()}
            </aside>
          </div>
        </div>
      </section>
    `,afterRender:async({params:e})=>{var l;const a=((l=t==null?void 0:t.params)==null?void 0:l.id)??(e==null?void 0:e.id),r=document.querySelector("[data-invoice-shell]"),n=document.querySelector("[data-invoice-header]"),s=document.querySelector("[data-invoice-body]"),o=document.querySelector("[data-invoice-summary]");if(!a){r.innerHTML=ud("Invoice tidak ditemukan.");return}try{const d=await Bo(a);if(!d){r.innerHTML=ud("Invoice tidak tersedia atau sudah kedaluwarsa.");return}n.innerHTML=p5(d),s.innerHTML=f5(d),o.innerHTML=await m5(d);const c=o.querySelector('[data-action="download-invoice"]');c==null||c.addEventListener("click",()=>{mt(c,async()=>{w5(d),await new Promise(f=>setTimeout(f,300)),ge({title:"Unduh invoice",message:"File PDF sedang diunduh.",type:"success"})})})}catch(d){console.error("Gagal memuat invoice",d),r.innerHTML=ud("Terjadi kesalahan saat memuat invoice.")}}}}function p5(t){return`
    <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Invoice</p>
        <h1 class="text-2xl font-semibold text-slate-900">${t.number??t.id}</h1>
        <p class="text-xs text-slate-500">Diterbitkan pada ${qm(t.createdAt)}</p>
      </div>
      <div class="text-right text-sm text-slate-500">
        <p>Status Pesanan: <span class="font-semibold text-slate-900">${t.statusLabel??"-"}</span></p>
        <p>Status Pembayaran: <span class="font-semibold text-primary-600">${t.paymentStatusLabel??"-"}</span></p>
      </div>
    </header>
  `}function f5(t){const e=t.shippingAddress;return`
    <section class="space-y-6">
      <article class="rounded-3xl border border-slate-200 p-5">
        <h2 class="text-base font-semibold text-slate-900">Penerima</h2>
        <div class="mt-3 text-sm text-slate-600">
          <p class="font-semibold text-slate-800">${(e==null?void 0:e.recipient)??"-"}</p>
          <p>${h5(e)}</p>
          <p class="text-xs text-slate-500">${(e==null?void 0:e.phone)??""}</p>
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
              ${(t.items??[]).map(a=>`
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

      ${t.notes?`
            <article class="rounded-3xl border border-slate-200 p-5">
              <h2 class="text-base font-semibold text-slate-900">Catatan</h2>
              <p class="mt-2 text-sm text-slate-600">${t.notes}</p>
            </article>
          `:""}
    </section>
  `}async function m5(t){const e=await y5(t);return`
    <div class="flex flex-col gap-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Total Pembayaran</p>
      <h2 class="text-xl font-semibold text-slate-900">${ns.format(t.total??0)}</h2>
    </div>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      <div class="flex items-center justify-between">
        <dt>Subtotal</dt>
        <dd class="font-medium text-slate-700">${ns.format(t.subtotal??0)}</dd>
      </div>
      <div class="flex items-center justify-between">
        <dt>Metode Pembayaran</dt>
        <dd class="font-medium text-slate-700">${t.paymentMethod??"-"}</dd>
      </div>
    </dl>
    ${e?`<div class="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">${e}</div>`:""}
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
  `}function h5(t){return t?[t.detail,t.city,t.province,t.postalCode].filter(Boolean).join(", "):"-"}function g5(){return`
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
  `}function b5(){return`
    <div class="skeleton h-32 rounded-3xl"></div>
    <div class="skeleton h-48 rounded-3xl"></div>
    <div class="skeleton h-24 rounded-3xl"></div>
  `}function x5(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-4 w-24"></div>
      <div class="skeleton h-6 w-36"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-12 rounded-full"></div>
    </div>
  `}function ud(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-10 text-center text-sm text-red-600">
      ${t}
    </div>
  `}async function y5(t){var r;const e=(t.paymentStatus??"").toUpperCase()==="BT",a=t.kwardaId??t.kwarda_id??null;if(!e||!a)return"";try{const{response:n,payload:s}=await Te(`/kwarda/${a}`,{method:"GET"});if(!n.ok)return"";const o=v5(((r=s==null?void 0:s.data)==null?void 0:r.rekening)??"");if(!o)return"";const l=typeof o=="string"?o:[o.bank_name,o.bank_account,o.bank_holder].filter(Boolean).join(" | ");return l?`Rekening Kwarda: <span class="font-semibold">${l}</span>`:""}catch(n){return console.error("[invoice] rekening fetch failed",n),""}}function v5(t){if(!t)return"";if(typeof t=="string"){const e=t.trim();if(!e)return"";try{const a=JSON.parse(e);if(a&&typeof a=="object")return{bank_name:(a.bank_name??"").toString().trim(),bank_account:(a.bank_account??"").toString().trim(),bank_holder:(a.bank_holder??"").toString().trim()}}catch{}return e}return typeof t=="object"?{bank_name:(t.bank_name??"").toString().trim(),bank_account:(t.bank_account??"").toString().trim(),bank_holder:(t.bank_holder??"").toString().trim()}:""}function qm(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(t))}catch{return"-"}}function w5(t){const e=new Be({unit:"pt",format:"a4"}),a=40;let r=50;e.setFontSize(16),e.text(`INVOICE ${t.number??t.id}`,a,r),r+=24,e.setFontSize(10),e.text(`Tanggal: ${qm(t.createdAt)}`,a,r),r+=16,e.text(`Status Pesanan: ${t.statusLabel??"-"}`,a,r),r+=14,e.text(`Status Pembayaran: ${t.paymentStatusLabel??"-"}`,a,r),r+=26,e.text("Daftar Item:",a,r),r+=14,(Array.isArray(t.items)?t.items:[]).forEach(o=>{r>760&&(e.addPage(),r=50),e.text(`${o.quantity} x ${o.name} @ ${ns.format(o.price)} = ${ns.format(o.price*o.quantity)}`,a,r),r+=14}),r+=10;const s=`Total: ${ns.format(t.total??0)}`;e.setFontSize(12),e.text(s,a,r),e.save(`invoice-${t.number??t.id}.pdf`)}const jd=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function k5(t={}){return{html:`
      <section class="space-y-6" data-order-shell>
        <div class="rounded-3xl bg-white p-6 shadow-xl">
          <div data-order-header>
            ${N5()}
          </div>
          <div class="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div class="space-y-6" data-order-main>
              ${$5()}
            </div>
            <aside data-order-summary>
              ${T5()}
            </aside>
          </div>
        </div>
      </section>
    `,afterRender:async({params:e,navigate:a})=>{var d;const r=((d=t==null?void 0:t.params)==null?void 0:d.id)??(e==null?void 0:e.id),n=document.querySelector("[data-order-shell]"),s=document.querySelector("[data-order-header]"),o=document.querySelector("[data-order-main]"),l=document.querySelector("[data-order-summary]");if(!r){n.innerHTML=pd("ID pesanan tidak ditemukan di URL.");return}try{const c=await Bo(r);if(!c){n.innerHTML=pd("Pesanan tidak ditemukan atau sudah tidak berlaku.");return}s.innerHTML=S5(c),o.innerHTML=L5(c),l.innerHTML=A5(c);const f=l.querySelector('[data-action="view-invoice"]'),g=l.querySelector('[data-action="confirm-payment"]');f==null||f.addEventListener("click",w=>{w.preventDefault(),a(`/account/invoice/${c.invoiceId}`)}),g==null||g.addEventListener("click",()=>{mt(g,async()=>{await new Promise(w=>setTimeout(w,400)),ge({title:"Konfirmasi dikirim",message:"Admin akan memverifikasi pembayaran secepatnya.",type:"success"})})})}catch(c){console.error("Gagal memuat detail pesanan",c),n.innerHTML=pd("Terjadi kesalahan saat memuat detail pesanan.")}}}}function S5(t){return`
    <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Detail Pesanan</p>
        <h1 class="text-2xl font-semibold text-slate-900">${t.number??t.id}</h1>
        <p class="text-xs text-slate-500">Dibuat pada ${E5(t.createdAt)}</p>
        ${t.rejectionNote?`<p class="mt-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">Catatan penolakan: ${t.rejectionNote}</p>`:""}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-full bg-primary-50 px-4 py-2 text-xs font-semibold text-primary-600">
          ${t.statusLabel??"-"}
        </span>
        <span class="rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-600">
          ${t.paymentStatusLabel??"-"}
        </span>
      </div>
    </header>
  `}function L5(t){const e=t.shippingAddress;return`
    <section class="space-y-6">
      <article class="rounded-3xl border border-slate-200 p-5">
        <h2 class="text-base font-semibold text-slate-900">Alamat Pengiriman</h2>
        ${e?`
              <div class="mt-3 space-y-1 text-sm text-slate-600">
                <p class="font-semibold text-slate-800">${e.recipient??"-"}</p>
                <p>${P5(e)}</p>
                <p class="text-xs text-slate-500">${e.phone??""}</p>
                ${e.notes?`<p class="text-xs text-slate-500">${e.notes}</p>`:""}
              </div>
            `:'<p class="mt-3 text-sm text-slate-500">Alamat tidak tersedia.</p>'}
      </article>

      <article class="rounded-3xl border border-slate-200 p-5">
        <h2 class="text-base font-semibold text-slate-900">Daftar Produk</h2>
        <div class="mt-4 space-y-4">
          ${(t.items??[]).map(a=>_5(a)).join("")}
        </div>
      </article>
    </section>
  `}function A5(t){return`
    <div class="flex flex-col gap-2">
      <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Ringkasan Pembayaran</p>
      <h2 class="text-xl font-semibold text-slate-900">Jumlah Akhir</h2>
    </div>
    <dl class="mt-4 space-y-2 text-sm text-slate-600">
      <div class="flex items-center justify-between">
        <dt>Subtotal</dt>
        <dd class="font-medium text-slate-700">${jd.format(t.subtotal??0)}</dd>
      </div>
      <div class="flex items-center justify-between">
        <dt>Pengiriman</dt>
        <dd class="font-medium text-slate-700">-</dd>
      </div>
      <div class="h-px bg-slate-100"></div>
      <div class="flex items-center justify-between text-base font-semibold text-slate-900">
        <dt>Total</dt>
        <dd>${jd.format(t.total??0)}</dd>
      </div>
    </dl>
    <div class="mt-6 flex flex-col gap-2">
      <button
        type="button"
        class="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
        data-action="view-invoice"
      >
        Lihat Invoice
        <i class="ri-arrow-right-line text-base"></i>
      </button>
      ${(t.paymentStatus??"").toLowerCase().includes("menunggu")?`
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
  `}function _5(t){return`
    <div class="flex items-start gap-4 rounded-2xl border border-slate-200 p-4">
      <div class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-100">
        ${t.image?`<img src="${t.image}" alt="${t.name}" class="h-full w-full object-cover" loading="lazy" />`:""}
      </div>
      <div class="flex-1">
        <p class="text-sm font-semibold text-slate-900">${t.name}</p>
        <p class="text-xs text-slate-500">${t.variant??"Varian default"}</p>
        <p class="text-xs text-slate-400">Qty: ${t.quantity}</p>
      </div>
      <div class="text-right text-sm font-semibold text-slate-700">
        ${jd.format(t.price*t.quantity)}
      </div>
    </div>
  `}function P5(t){return t?[t.detail,t.city,t.province,t.postalCode].filter(Boolean).join(", "):"-"}function N5(){return`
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
  `}function $5(){return`
    <div class="skeleton h-32 rounded-3xl"></div>
    <div class="skeleton h-36 rounded-3xl"></div>
    <div class="skeleton h-44 rounded-3xl"></div>
  `}function T5(){return`
    <div class="flex flex-col gap-3">
      <div class="skeleton h-4 w-24"></div>
      <div class="skeleton h-6 w-36"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-10 rounded-full"></div>
      <div class="skeleton h-10 rounded-full"></div>
    </div>
  `}function pd(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-10 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function E5(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}catch{return"-"}}function Fp(){return{html:`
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
              ${C5()}
            </select>
            <select
              class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              data-order-payment-filter
            >
              ${q5()}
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
    `,afterRender:async()=>{const t=document.querySelector("[data-order-table]"),e=document.querySelector("[data-order-pagination]"),a=document.querySelector("[data-order-search]"),r=document.querySelector("[data-order-status-filter]"),n=document.querySelector("[data-order-payment-filter]"),s=document.querySelector("[data-order-filter-form]"),o=document.querySelector("[data-order-heading]"),l=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"").toLowerCase(),d=l==="admin_kwarda"?["MK","MA","PA"]:l==="admin_kga"?["MG"]:[],f=(typeof window<"u"?window.location.pathname:"").includes("/dashboard/orders/mitra")?"mitra":"anggota";o&&(o.textContent=f==="mitra"?"Kontrol Pesanan Mitra":"Kontrol Pesanan Anggota");const g={orders:[],meta:null,group:"all",page:1,perPage:8,search:"",statusCodes:d,paymentStatus:"all",type:f};async function w(){t&&(t.innerHTML='<div class="skeleton h-40 rounded-3xl"></div>');try{const _=await Ro({page:g.page,per_page:g.perPage,group:g.group,search:g.search,statusCodes:g.statusCodes,payment_status:g.paymentStatus==="all"?void 0:g.paymentStatus,type:g.type});console.log("[manage-orders] response",_),g.orders=Array.isArray(_.items)?_.items:[],g.meta=_.meta??null,p(),b()}catch(_){console.error("Gagal memuat pesanan admin",_),t&&(t.innerHTML=L("Gagal memuat daftar pesanan."))}}function p(){if(t){if(!g.orders.length){t.innerHTML=A();return}t.innerHTML=`
          <div class="hidden lg:grid grid-cols-[4fr,3fr,3fr,1fr] gap-4 border-b border-slate-200 pb-3 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama</span>
            <span>Nomor & Tanggal</span>
            <span>Status</span>
            <span></span>
          </div>
        <div class="space-y-3">
          ${g.orders.map(_=>v(_)).join("")}
        </div>
      `}}function v(_){return`
          <div class="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200 p-4 text-sm text-slate-600 lg:grid-cols-[4fr,3fr,3fr,1fr] lg:items-center lg:border-0">
            <div>
              <p class="text-sm font-semibold text-slate-900">${_.customerName??"Unknown"}</p>
            </div>
            <div>
              <p class="text-xs text-slate-500">#${_.number??_.id}</p>
              <p class="text-xs text-slate-500">${j5(_.createdAt)}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-50">
                ${_.statusLabel??"-"}
              </span>
              <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-slate-600 bg-slate-100">
                ${_.paymentStatusLabel??"-"}
              </span>
            </div>
            <div class="flex items-center justify-end">
              <a
                href="/dashboard/orders/manage/${_.id}"
                data-link
                class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Detail
                <i class="ri-arrow-right-line text-base"></i>
              </a>
            </div>
          </div>
        `}function b(){if(!e||!g.meta)return;const _=g.meta.total??0,S=g.meta.per_page??g.perPage,k=g.meta.page??g.page,$=g.meta.total_pages??Math.max(1,Math.ceil((_||0)/(S||1)));e.innerHTML=`
          <div class="flex items-center justify-between text-xs text-slate-600">
            <p>${_} pesanan • Halaman ${k} dari ${$}</p>
            <div class="flex items-center gap-2">
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="prev" ${k<=1?"disabled":""}>Sebelumnya</button>
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="next" ${k>=$?"disabled":""}>Berikutnya</button>
            </div>
          </div>
        `}e==null||e.addEventListener("click",_=>{const S=_.target.closest("[data-pagination-action]");if(!S||S.disabled)return;const k=S.dataset.paginationAction;if(k==="prev"&&g.page>1&&(g.page-=1,w()),k==="next"&&g.meta){const $=g.meta.total_pages??Math.max(1,Math.ceil((g.meta.total??0)/(g.meta.per_page??1)));g.page<$&&(g.page+=1,w())}}),s==null||s.addEventListener("submit",_=>{_.preventDefault(),g.search=(a==null?void 0:a.value.trim())??"";const S=r==null?void 0:r.value;S==="all"?(g.statusCodes=[],g.group="all"):S==="active"||S==="cancelled"||S==="completed"?(g.group=S,g.statusCodes=[]):(g.group="all",g.statusCodes=S?S.split(","):[]);const k=(n==null?void 0:n.value)??"all";g.paymentStatus=k,g.page=1,w()});function A(){return`
          <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">
            Tidak ada pesanan sesuai filter saat ini.
          </div>
        `}function L(_){return`
          <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">
            ${_}
          </div>
        `}w()}}}function j5(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}catch{return"-"}}function C5(){const t=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"").toLowerCase(),e=t==="admin_kwarda"?["MK","MA","PA"]:t==="admin_kga"?["MG"]:[],a=["MK","MG","PG","PP","PD","DA","DK","MA","PA","PS","CB"],r=[{value:e.join(","),label:"Default"},{value:"all",label:"Semua"},{value:"active",label:"Aktif"},{value:"completed",label:"Selesai"},{value:"cancelled",label:"Dibatalkan"}],n=a.map(s=>({value:s,label:w0(s)}));return[...r,...n].map(s=>`<option value="${s.value}">${s.label}</option>`).join("")}function q5(){return[{value:"all",label:"Semua Pembayaran"},{value:"BT",label:"BT (Belum Terbayar)"},{value:"PA",label:"PA (Pembayaran Anggota Selesai)"}].map(e=>`<option value="${e.value}">${e.label}</option>`).join("")}function I5(t,e){const a=(t==null?void 0:t.ok)===!0,r=(e==null?void 0:e.status)==="success"||(e==null?void 0:e.status)==="ok"||(e==null?void 0:e.success)===!0||a&&(e==null?void 0:e.status)===void 0;if(!a||!r){console.error("[admin-order-workflow] request failed",{status:t==null?void 0:t.status,payload:e});const n=(e==null?void 0:e.message)??"Gagal memperbarui status pesanan.";throw new Error(n)}return(e==null?void 0:e.data)??{}}async function M5(t,e){const a=await Te(`/admin/orders/${t}/status`,{method:"POST",body:JSON.stringify(e)});return I5(a.response,a.payload)}const Do=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function D5(t={}){return{html:`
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
              ${Rp()}
            </div>
            <aside data-order-sidebar>
              ${Bp()}
            </aside>
          </div>
        </div>
      </section>
    `,afterRender:async({params:e})=>{var A;const a=((A=t==null?void 0:t.params)==null?void 0:A.id)??(e==null?void 0:e.id),r=document.querySelector("[data-manage-order-shell]"),n=document.querySelector("[data-order-number]"),s=document.querySelector("[data-order-date]"),o=document.querySelector("[data-order-body]"),l=document.querySelector("[data-order-sidebar]"),d=document.querySelector("[data-status-actions]");if(!a){r.innerHTML=Op("ID transaksi tidak terlihat.");return}const c=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member").toLowerCase(),f={order:null};async function g(){const L=await Bo(a);f.order=L,w(L)}async function w(L){L&&(n.textContent=L.number?`#${L.number}`:`#${L.id??""}`,s.textContent=L.createdAt?G5(L.createdAt):"-",o.innerHTML=F5(L),l.innerHTML=U5(L,c),d.innerHTML=H5(L,c),b())}async function p(){try{o.innerHTML=Rp(),l.innerHTML=Bp();const L=await Bo(a);console.log("[manage-order-detail] order payload",L),f.order=L,await w(L)}catch(L){console.error("Gagal memuat detail transaksi",L),r.innerHTML=Op("Data transaksi tidak dapat dimuat.")}}async function v(L,_){try{console.log("[manage-order-detail] status update payload",L),await M5(a,L),await g(),ge({title:"Berhasil",message:_,type:"success"})}catch(S){console.error("Gagal memperbarui status",S),ge({title:"Gagal",message:(S==null?void 0:S.message)??"Tidak dapat memperbarui status.",type:"error"})}}function b(L){const _=d.querySelector('[data-action="accept-kwarda"]'),S=d.querySelector('[data-action="accept-kga"]'),k=d.querySelector('[data-action="accept-mitra"]'),$=d.querySelector('[data-action="ship-mitra"]'),M=d.querySelector('[data-action="complete-mitra"]'),H=d.querySelector('[data-action="pickup"]'),D=d.querySelector('[data-action="pickup-paid"]'),R=document.querySelector('[data-action="mark-paid"]'),Y=document.querySelector('[data-action="mark-paid-mitra"]'),T=d.querySelector('[data-action="reject"]');_==null||_.addEventListener("click",()=>{Ue({title:"Terima Pesanan",message:'<p class="text-sm text-slate-600">Pesanan akan dikirimkan kepada KGA untuk diproses lebih lanjut.</p>',confirmLabel:"Diterima",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const j=document.querySelector("#modal-root"),O=j==null?void 0:j.querySelector("[data-modal-confirm]");await mt(O,async()=>{await v({action:"accept_kwarda"},"Pesanan diteruskan ke KGA.")})}})}),S==null||S.addEventListener("click",()=>{Ue({title:"Diterima & Buat Bidding",message:`
            <div class="space-y-4 text-sm text-slate-600">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Deskripsi Bidding</p>
                <textarea
                  name="modal-description"
                  class="mt-2 h-24 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                  placeholder="Ringkas tujuan bidding..."
                ></textarea>
              </div>
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Deadline</p>
                <input
                  type="datetime-local"
                  name="modal-deadline"
                  class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
              </div>
            </div>
          `,confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{var ce,Q;const O=document.querySelector("#modal-root"),q=(((ce=O==null?void 0:O.querySelector('[name="modal-description"]'))==null?void 0:ce.value)??"").trim(),Z=((Q=O==null?void 0:O.querySelector('[name="modal-deadline"]'))==null?void 0:Q.value)??"";if(!q||!Z){ge({title:"Perhatian",message:"Masukkan deskripsi dan deadline untuk bidding.",type:"warning"});return}const se=O==null?void 0:O.querySelector("[data-modal-confirm]");await mt(se,async()=>{await v({action:"accept_kga",description:q,deadline:Z},"Status diperbarui dan bidding berhasil dibuat.")})}})}),k==null||k.addEventListener("click",()=>{Ue({title:"Terima Pesanan",message:'<p class="text-sm text-slate-600">Status pesanan akan dilanjutkan ke pengiriman mitra.</p>',confirmLabel:"Diterima",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const j=document.querySelector("#modal-root"),O=j==null?void 0:j.querySelector("[data-modal-confirm]");await mt(O,async()=>{await v({action:"accept_mitra"},"Status pesanan diperbarui ke dalam antrian.")})}})}),$==null||$.addEventListener("click",async j=>{const O=j.currentTarget;await mt(O,async()=>{await v({action:"ship_mitra"},"Status pesanan diperbarui ke dikirim.")})}),M==null||M.addEventListener("click",async j=>{const O=j.currentTarget;await mt(O,async()=>{await v({action:"complete_mitra"},"Status pesanan diperbarui ke selesai.")})}),H==null||H.addEventListener("click",()=>{Ue({title:"Konfirmasi Pengambilan",message:'<p class="text-sm text-slate-600">Pesanan akan ditandai sudah diambil anggota.</p>',confirmLabel:"Ya, sudah diambil",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const j=document.querySelector("#modal-root"),O=j==null?void 0:j.querySelector("[data-modal-confirm]");await mt(O,async()=>{await v({action:"pickup"},"Status diperbarui ke selesai.")})}})}),D==null||D.addEventListener("click",()=>{Ue({title:"Konfirmasi Pembayaran",message:'<p class="text-sm text-slate-600">Pesanan akan ditandai sudah diambil dan dibayar anggota.</p>',confirmLabel:"Ya, sudah dibayar",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const j=document.querySelector("#modal-root"),O=j==null?void 0:j.querySelector("[data-modal-confirm]");await mt(O,async()=>{await v({action:"pickup_paid"},"Status diperbarui ke selesai & pembayaran tercatat.")})}})}),R==null||R.addEventListener("click",()=>{Ue({title:"Tandai Pembayaran Lunas",message:'<p class="text-sm text-slate-600">Pembayaran akan ditandai telah diterima.</p>',confirmLabel:"Simpan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const j=document.querySelector("#modal-root"),O=j==null?void 0:j.querySelector("[data-modal-confirm]");await mt(O,async()=>{await v({action:"mark_paid"},"Pembayaran ditandai lunas.")})}})}),Y==null||Y.addEventListener("click",async j=>{const O=j.currentTarget;await mt(O,async()=>{await v({action:"mark_paid_mitra"},"Pembayaran mitra ditandai lunas.")})}),T==null||T.addEventListener("click",()=>{Ue({title:"Batalkan Pesanan",message:`
            <div class="space-y-3 text-sm text-slate-600">
              <p>Beri alasan penolakan agar tercatat di pesanan.</p>
              <textarea
                name="modal-reject-note"
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                placeholder="Alasan penolakan..."
                rows="3"
              ></textarea>
            </div>
          `,confirmLabel:"Batalkan",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{var se;const O=document.querySelector("#modal-root"),q=(((se=O==null?void 0:O.querySelector('[name="modal-reject-note"]'))==null?void 0:se.value)??"").trim();if(!q){ge({title:"Perhatian",message:"Alasan penolakan wajib diisi.",type:"warning"});return}const Z=O==null?void 0:O.querySelector("[data-modal-confirm]");await mt(Z,async()=>{await v({action:"reject",note:q},"Status pesanan diperbarui menjadi dibatalkan.")})}})})}await p()}}}function F5(t,e){return`
    <div class="space-y-5">
      ${R5(t)}
      ${t.notes?B5(t):""}
      ${O5(t.items??[])}
    </div>
  `}function R5(t){const e=t.shippingAddress;return`
    <article class="rounded-3xl border border-slate-200 p-5">
      <header class="flex items-center justify-between">
        <div>
          <p class="text-xs uppercase tracking-wide text-slate-400">Pengiriman</p>
          <p class="text-sm font-semibold text-slate-900">${t.customerName??"Pemesan tidak diketahui"}</p>
        </div>
        <span class="text-xs uppercase text-slate-500">${(e==null?void 0:e.label)??"Pengambilan di kwarda"}</span>
      </header>
      <div class="mt-4 space-y-2 text-sm text-slate-600">
        ${e?`
          <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Penerima</p>
          <p class="text-sm font-semibold text-slate-900">${e.recipient??"-"}</p>
          <p>${K5(e)}</p>
          <p class="text-xs text-slate-500">${e.phone??"-"}</p>
          ${e.notes?`<p class="text-xs text-primary-600">${e.notes}</p>`:""}
        `:'<p class="text-sm text-slate-500">Alamat pengiriman belum tersedia.</p>'}
      </div>
      <div class="mt-4 text-xs uppercase text-slate-400">Email</div>
      <p class="text-sm font-semibold text-slate-900">${t.customerEmail??"-"}</p>
    </article>
  `}function B5(t){return`
    <article class="rounded-3xl border border-slate-200 p-5 text-sm text-slate-700">
      <p class="text-xs uppercase tracking-wide text-slate-400">Catatan Order</p>
      <p class="mt-2 font-semibold text-slate-900">${t.notes}</p>
    </article>
  `}function O5(t,e){const a=t.map(n=>{const s=Number(n.harga_mitra??n.price??0),o=s*Number(n.quantity??0);return`
        <tr class="text-xs text-slate-600">
          <td class="py-3 pr-4">
            <p class="font-semibold text-slate-800">${n.name}</p>
          </td>
          <td class="py-3 pr-4">${n.quantity??0}</td>
          <td class="py-3 pr-4">${Do.format(s)}</td>
          <td class="py-3 text-right font-semibold text-slate-700">${Do.format(o)}</td>
        </tr>
      `}).join(""),r=t.map(n=>{const s=Number(n.harga_mitra??0);return`
        <div class="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
          <p class="text-sm font-semibold text-slate-900">${n.name}</p>
          <p class="text-[11px] text-slate-500">Qty: ${n.quantity??0}</p>
          <p class="text-[11px] text-slate-500">Harga Mitra: ${Do.format(s)}</p>
        </div>
      `}).join("");return`
    <article class="rounded-3xl border border-slate-200 p-5">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-semibold text-slate-900">Daftar Item</h2>
        <span class="text-xs uppercase tracking-wide text-slate-400">${t.length} item</span>
      </div>
      <div class="mt-4 hidden md:block overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm text-slate-600">
          <thead class="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th class="pb-3 pr-4 font-medium">Produk</th>
              <th class="pb-3 pr-4 font-medium">Qty</th>
              <th class="pb-3 pr-4 font-medium">Harga Kwarda</th>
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
  `}function U5(t,e){const a=["admin_kga","super_admin"].includes(e),r=(t.type??"").toLowerCase()==="mitra",n=e==="admin_kwarda"&&(t.paymentStatus??"")==="BT",s=a&&r&&(t.paymentStatus??"")==="BT";return`
    <div class="space-y-5 text-sm text-slate-500">
      <div>
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Status</p>
        <p class="text-base font-semibold text-slate-900">${t.statusLabel??"-"}</p>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Pembayaran</p>
        <p class="text-base font-semibold text-primary-600">${t.paymentStatusLabel??"-"}</p>
        ${n?'<button type="button" data-action="mark-paid" class="mt-2 inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-500">Sudah Dibayar</button>':""}
        ${s?'<button type="button" data-action="mark-paid-mitra" class="mt-2 inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-500">Sudah Dibayar</button>':""}
      </div>
      <div class="rounded-3xl border border-slate-200 bg-slate-50/70 p-5">
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Total Mitra</p>
        <p class="text-xl font-semibold text-primary-700">${Do.format(t.total_mitra??t.total??0)}</p>
      </div>
      <div>
        <p class="text-[11px] uppercase tracking-wide text-slate-400">Metode Pembayaran</p>
        <p class="text-sm font-semibold text-slate-900">${t.paymentMethod??"-"}</p>
      </div>
    </div>
  `}function H5(t,e){const a=[],r=e==="admin_kwarda",n=["admin_kga","super_admin"].includes(e),s=t.status,o=(t.type??"").toLowerCase()==="mitra",l=t.paymentStatus;return r&&s===fi.ORDER_PENDING_KWARDA?(a.push('<button type="button" data-action="accept-kwarda" class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">Diterima</button>'),a.push('<button type="button" data-action="reject" class="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Ditolak</button>')):r&&s===fi.ORDER_AWAITING_PICKUP?(a.push('<button type="button" data-action="pickup" class="inline-flex items-center justify-center rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600">Sudah Diambil</button>'),l!=="PA"&&a.push('<button type="button" data-action="pickup-paid" class="inline-flex items-center justify-center rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-50">Sudah Ambil + Bayar</button>')):n&&s===fi.ORDER_PENDING_KGA?(a.push(`<button type="button" data-action="${o?"accept-mitra":"accept-kga"}" class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500">${o?"Diterima":"Diterima dan Buat Bidding"}</button>`),a.push('<button type="button" data-action="reject" class="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Ditolak</button>')):n&&o&&s===fi.ORDER_IN_QUEUE?a.push('<button type="button" data-action="ship-mitra" class="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500">Dikirim</button>'):n&&o&&s===fi.ORDER_IN_TRANSIT?a.push('<button type="button" data-action="complete-mitra" class="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500">Sudah Diterima</button>'):a.push('<p class="text-sm text-slate-500">Tidak ada aksi tersedia untuk status saat ini.</p>'),`<div class="flex flex-wrap items-center gap-3">${a.join("")}</div>`}function Rp(){return`
    <div class="space-y-5">
      <div class="skeleton h-40 rounded-3xl"></div>
      <div class="skeleton h-32 rounded-3xl"></div>
      <div class="skeleton h-48 rounded-3xl"></div>
    </div>
  `}function Bp(){return`
    <div class="space-y-3">
      <div class="skeleton h-6 rounded-full"></div>
      <div class="skeleton h-6 rounded-full"></div>
      <div class="skeleton h-24 rounded-3xl"></div>
    </div>
  `}function Op(t){return`
    <div class="rounded-3xl border border-dashed border-red-200 bg-red-50/40 p-10 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function K5(t){return t?[t.detail,t.city,t.province,t.postalCode].filter(Boolean).join(", "):"-"}function G5(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}catch{return"-"}}function z5(){return{html:`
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
              ${V5()}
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
    `,afterRender:async()=>{const t=document.querySelector("[data-order-table]"),e=document.querySelector("[data-order-pagination]"),a=document.querySelector("[data-order-search]"),r=document.querySelector("[data-order-payment-filter]"),n=document.querySelector("[data-order-filter-form]");if((typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"").toLowerCase()!=="admin_kwarda"){const b=document.querySelector("section");b.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Akses ditolak. Hanya admin Kwarda.</div>';return}const o=typeof ue.getKwarda=="function"?ue.getKwarda():null,l=(o==null?void 0:o.id)??null;if(!l){const b=document.querySelector("section");b.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Akun tidak terhubung ke Kwarda.</div>';return}const d={orders:[],meta:null,page:1,perPage:8,search:"",paymentStatus:"BT"};async function c(){t&&(t.innerHTML='<div class="skeleton h-40 rounded-3xl"></div>');try{const b=await Ro({page:d.page,per_page:d.perPage,search:d.search,payment_status:d.paymentStatus,kwarda_id:l});d.orders=Array.isArray(b.items)?b.items:[],d.meta=b.meta??null,f(),w()}catch(b){console.error("Gagal memuat pesanan pembayaran",b),t&&(t.innerHTML=v("Gagal memuat daftar pesanan."))}}function f(){if(t){if(!d.orders.length){t.innerHTML=p();return}t.innerHTML=`
          <div class="hidden lg:grid grid-cols-[4fr,3fr,3fr,1fr] gap-4 border-b border-slate-200 pb-3 text-xs uppercase tracking-wide text-slate-400">
            <span>Nama</span>
            <span>Nomor & Tanggal</span>
            <span>Status</span>
            <span></span>
          </div>
        <div class="space-y-3">
          ${d.orders.map(b=>g(b)).join("")}
        </div>
      `}}function g(b){return`
          <div class="grid grid-cols-1 gap-3 rounded-3xl border border-slate-200 p-4 text-sm text-slate-600 lg:grid-cols-[4fr,3fr,3fr,1fr] lg:items-center lg:border-0">
            <div>
              <p class="text-sm font-semibold text-slate-900">${b.customerName??"Unknown"}</p>
            </div>
            <div>
              <p class="text-xs text-slate-500">#${b.number??b.id}</p>
              <p class="text-xs text-slate-500">${W5(b.createdAt)}</p>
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
        `}function w(){if(!e||!d.meta)return;const b=d.meta.total??0,A=d.meta.per_page??d.perPage,L=d.meta.page??d.page,_=d.meta.total_pages??Math.max(1,Math.ceil((b||0)/(A||1)));e.innerHTML=`
          <div class="flex items-center justify-between text-xs text-slate-600">
            <p>${b} pesanan · Halaman ${L} dari ${_}</p>
            <div class="flex items-center gap-2">
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="prev" ${L<=1?"disabled":""}>Sebelumnya</button>
              <button class="rounded-full border border-slate-200 px-3 py-1" data-pagination-action="next" ${L>=_?"disabled":""}>Berikutnya</button>
            </div>
          </div>
        `}e==null||e.addEventListener("click",b=>{const A=b.target.closest("[data-pagination-action]");if(!A||A.disabled)return;const L=A.dataset.paginationAction;if(L==="prev"&&d.page>1&&(d.page-=1,c()),L==="next"&&d.meta){const _=d.meta.total_pages??Math.max(1,Math.ceil((d.meta.total??0)/(d.meta.per_page??1)));d.page<_&&(d.page+=1,c())}}),n==null||n.addEventListener("submit",b=>{b.preventDefault(),d.search=(a==null?void 0:a.value.trim())??"",d.paymentStatus=(r==null?void 0:r.value)??"BT",d.page=1,c()});function p(){return`
          <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">
            Tidak ada pesanan sesuai filter saat ini.
          </div>
        `}function v(b){return`
          <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">
            ${b}
          </div>
        `}c()}}}function W5(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(t))}catch{return"-"}}function V5(){return[{value:"BT",label:"Belum Terbayar"},{value:"PA",label:"Pembayaran Anggota Selesai"},{value:"all",label:"Semua Pembayaran"}].map(e=>`<option value="${e.value}">${e.label}</option>`).join("")}function ac(t,e,a="Gagal memuat project."){if(!t.ok)throw new Error((e==null?void 0:e.message)??a);return e&&typeof e=="object"?e.data??e:{}}async function Im(t={}){const e=new URLSearchParams;e.set("page",t.page??1),e.set("per_page",t.per_page??10),t.status&&e.set("status",t.status);const a=await Te(`/project?${e.toString()}`);return ac(a.response,a.payload,"Gagal memuat project.")}async function Mm(t){if(!t)throw new Error("ID project tidak valid.");const e=await Te(`/project/${t}`);return ac(e.response,e.payload,"Gagal memuat detail project.")}async function J5(t,e,a){if(!t||!e)throw new Error("ID tidak valid.");const r=await Te(`/project/${t}/detail/${e}/status`,{method:"POST",body:JSON.stringify({status:a})});return ac(r.response,r.payload,"Gagal mengubah status.")}const Cd=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function Y5(){return{html:`
      <section class="space-y-6" data-laporan-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Laporan</p>
          <h1 class="text-2xl font-semibold text-slate-900">Laporan Penjualan Mitra</h1>
          <p class="text-sm text-slate-500">Ringkasan project mitra yang dibayar melalui KGA.</p>
        </header>
        <div data-laporan-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${Up()}
        </div>
      </section>
    `,afterRender:async()=>{const t=document.querySelector("[data-laporan-shell]"),e=document.querySelector("[data-laporan-table]");if((typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"").toLowerCase()!=="mitra"){t&&(t.innerHTML=Hp("Akses ditolak. Halaman khusus mitra."));return}async function r(){e&&(e.innerHTML=Up());try{const o=await Im({status:"done",page:1,per_page:50});console.log("[laporan-penjualan] data",o);const l=o.items??[];if(!l.length){e.innerHTML='<p class="text-sm text-slate-500">Belum ada data penjualan.</p>';return}e.innerHTML=X5(l),n()}catch(o){console.error("[laporan-penjualan] load failed",o),e.innerHTML=Hp(o.message||"Tidak dapat memuat laporan."),ge({title:"Gagal",message:o.message||"Tidak dapat memuat laporan.",type:"error"})}}function n(){e.querySelectorAll('[data-action="detail"]').forEach(l=>{l.addEventListener("click",async()=>{const d=l.getAttribute("data-id");if(d)try{const c=await Mm(d);s(c)}catch(c){console.error("[laporan-penjualan] detail failed",c),ge({title:"Gagal",message:c.message||"Tidak dapat memuat detail.",type:"error"})}})})}function s(o){const d=(Array.isArray(o.details)?o.details:[]).map(f=>`
          <tr class="text-xs text-slate-600">
            <td class="py-2 pr-4">${f.product_name??"-"}</td>
            <td class="py-2 pr-4 text-right">${f.qty??0}</td>
            <td class="py-2 pr-4 text-right">${Cd.format(f.nominal??0)}</td>
            <td class="py-2 text-right font-semibold text-slate-800">${Cd.format(f.subtotal??0)}</td>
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
          `:'<p class="text-sm text-slate-500">Tidak ada detail.</p>';Ue({title:`Detail Project #${o.id??""}`,message:c,showIcon:!1,confirmLabel:"Tutup"})}r()}}}function X5(t=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,1fr,1fr,120px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Tanggal</span>
      <span class="mb-1">Nominal</span>
      <span class="mb-1">Status Pembayaran</span>
      <span class="mb-1 text-right">Aksi</span>
    </div>
    <div class="space-y-3">
      ${t.map(e=>{const a=Z5(e.created_at??e.createdAt),r=Cd.format(e.total_nominal??e.total??e.nominal??0),n=(e.payment_status??e.paymentStatus??"").toUpperCase()||"Belum Terbayar";return`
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
                  data-id="${e.id??e.project_mitra_id??""}"
                >
                  Detail
                  <i class="ri-arrow-right-line text-sm"></i>
                </button>
              </div>
            </div>
          `}).join("")}
    </div>
  `}function Up(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function Hp(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}function Z5(t){if(!t)return"-";try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(t))}catch{return"-"}}function Q5(){return{html:`
      <section class="space-y-6" data-laporan-stok-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Laporan</p>
          <h1 class="text-2xl font-semibold text-slate-900">Laporan Stok Mitra</h1>
          <p class="text-sm text-slate-500">Daftar stok produk mitra yang masih tersedia.</p>
        </header>

        <div data-laporan-stok-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${Kp()}
        </div>
      </section>
    `,afterRender:async()=>{document.querySelector("[data-laporan-stok-shell]");const t=document.querySelector("[data-laporan-stok-table]"),e=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"").toLowerCase();e!=="mitra"&&console.warn("[laporan-stok-mitra] role bukan mitra",{role:e});async function a(){t.innerHTML=Kp();try{const n=((await Od({page:1,per_page:200,filter:"has_stock"})).items??[]).filter(s=>Number(s.stock??s.stok??0)>0);if(!n.length){t.innerHTML='<p class="text-sm text-slate-500">Tidak ada stok tersedia.</p>';return}t.innerHTML=ev(n)}catch(r){console.error("[laporan-stok-mitra] load failed",r),t.innerHTML=tv(r.message||"Tidak dapat memuat laporan stok."),ge({title:"Gagal",message:r.message||"Tidak dapat memuat laporan stok.",type:"error"})}}a()}}}function ev(t=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,120px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Produk</span>
      <span class="mb-1 text-right">Stok</span>
    </div>
    <div class="space-y-3">
      ${t.map(e=>{const a=Number(e.stock??e.stok??0);return`
            <div class="grid grid-cols-1 gap-3 border-b border-slate-200 pb-4 text-sm text-slate-600 md:grid-cols-[1fr,120px] md:items-center">
              <div>
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Produk</p>
                <p class="font-semibold text-slate-900">${e.name??e.product_name??"-"}</p>
              </div>
              <div class="text-left md:text-right">
                <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Stok</p>
                <p class="font-semibold text-slate-800">${a}</p>
              </div>
            </div>
          `}).join("")}
    </div>
  `}function Kp(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function tv(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}const av=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});async function rv(){const t=new URLSearchParams({type:"kwarda_to_kga",status:"unpaid",page:1,per_page:50}),{response:e,payload:a}=await Te(`/admin/invoice?${t.toString()}`);if(!e.ok)throw new Error((a==null?void 0:a.message)??"Gagal memuat transaksi.");return(a==null?void 0:a.data)??{items:[]}}async function nv(t){const{response:e,payload:a}=await Te(`/admin/invoice/${t}/status`,{method:"POST",body:JSON.stringify({status:"paid"})});if(!e.ok)throw new Error((a==null?void 0:a.message)??"Gagal memperbarui status.");return(a==null?void 0:a.data)??{}}function sv(){return{html:`
      <section class="space-y-6" data-kwarda-pay-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Pembayaran</p>
          <h1 class="text-2xl font-semibold text-slate-900">Konfirmasi Pembayaran Kwarda</h1>
          <p class="text-sm text-slate-500">Daftar transaksi kwarda &rarr; KGA yang menunggu konfirmasi.</p>
        </header>

        <div data-kwarda-pay-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${Gp()}
        </div>
      </section>
    `,afterRender:async()=>{const t=typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member";if(!["admin_kga","super_admin"].includes(t)){const n=document.querySelector("[data-kwarda-pay-shell]");n&&(n.innerHTML=zp("Akses ditolak."));return}document.querySelector("[data-kwarda-pay-shell]");const e=document.querySelector("[data-kwarda-pay-table]");async function a(){e.innerHTML=Gp();try{const s=(await rv()).items??[];if(!s.length){e.innerHTML='<p class="text-sm text-slate-500">Tidak ada transaksi menunggu pembayaran.</p>';return}e.innerHTML=iv(s),r()}catch(n){console.error("[konfirmasi-pembayaran-kwarda] load failed",n),e.innerHTML=zp(n.message||"Tidak dapat memuat data."),ge({title:"Gagal",message:n.message||"Tidak dapat memuat data.",type:"error"})}}function r(){e.querySelectorAll('[data-action="mark-paid"]').forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-id"),o=n.getAttribute("data-code");Ue({title:"Konfirmasi Pembayaran",message:`<p class="text-sm text-slate-600">Tandai transaksi ${o?`<strong>${o}</strong>`:""} sudah dibayar?</p>`,confirmLabel:"Tandai Lunas",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const l=document.querySelector("#modal-root"),d=l==null?void 0:l.querySelector("[data-modal-confirm]");d==null||d.setAttribute("disabled","disabled");try{await nv(s),ge({title:"Berhasil",message:"Transaksi ditandai lunas.",type:"success"}),await a()}catch(c){console.error("[konfirmasi-pembayaran-kwarda] mark paid failed",c),ge({title:"Gagal",message:c.message||"Tidak dapat memperbarui status.",type:"error"})}finally{d==null||d.removeAttribute("disabled")}}})})})}a()}}}function iv(t=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,1fr,1fr,140px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Kode Transaksi</span>
      <span class="mb-1">Kwarda</span>
      <span class="mb-1 text-right">Total</span>
      <span class="mb-1 text-right">Aksi</span>
    </div>
    <div class="space-y-3">
      ${t.map(e=>{const a=av.format(e.total??0),r=e.code??e.number??`#${e.id??""}`,n=e.nama_kwarda??e.kwarda_name??e.kwarda??"-",s=e.order_id??"";return`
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
                  data-id="${e.id??""}"
                  data-code="${r}"
                >
                  Terbayar
                </button>
                ${s?`<a href="/dashboard/orders/manage/${s}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">Lihat detail</a>`:""}
              </div>
            </div>
          `}).join("")}
    </div>
  `}function Gp(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function zp(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}const ov=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});async function lv(){const t=new URLSearchParams({type:"kga_to_mitra",status:"unpaid",page:1,per_page:50}),{response:e,payload:a}=await Te(`/admin/invoice?${t.toString()}`);if(!e.ok)throw new Error((a==null?void 0:a.message)??"Gagal memuat transaksi.");return(a==null?void 0:a.data)??{items:[]}}async function dv(t){const{response:e,payload:a}=await Te(`/admin/invoice/${t}/status`,{method:"POST",body:JSON.stringify({status:"paid"})});if(!e.ok)throw new Error((a==null?void 0:a.message)??"Gagal memperbarui status.");return(a==null?void 0:a.data)??{}}function cv(){return{html:`
      <section class="space-y-6" data-mitra-invoice-shell>
        <header class="space-y-1">
          <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">Pembayaran</p>
          <h1 class="text-2xl font-semibold text-slate-900">Konfirmasi Tagihan Mitra</h1>
          <p class="text-sm text-slate-500">Daftar transaksi KGA → Mitra yang menunggu konfirmasi.</p>
        </header>

        <div data-mitra-invoice-table class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          ${Wp()}
        </div>
      </section>
    `,afterRender:async()=>{const t=typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member";if(!["admin_kga","super_admin"].includes(t)){const n=document.querySelector("[data-mitra-invoice-shell]");n&&(n.innerHTML=Vp("Akses ditolak."));return}const e=document.querySelector("[data-mitra-invoice-table]");async function a(){e.innerHTML=Wp();try{const s=(await lv()).items??[];if(!s.length){e.innerHTML='<p class="text-sm text-slate-500">Tidak ada transaksi menunggu pembayaran.</p>';return}e.innerHTML=uv(s),r()}catch(n){console.error("[konfirmasi-tagihan-mitra] load failed",n),e.innerHTML=Vp(n.message||"Tidak dapat memuat data."),ge({title:"Gagal",message:n.message||"Tidak dapat memuat data.",type:"error"})}}function r(){e.querySelectorAll('[data-action="mark-paid"]').forEach(n=>{n.addEventListener("click",()=>{const s=n.getAttribute("data-id"),o=n.getAttribute("data-code");Ue({title:"Konfirmasi Pembayaran",message:`<p class="text-sm text-slate-600">Tandai transaksi ${o?`<strong>${o}</strong>`:""} sudah dibayar?</p>`,confirmLabel:"Tandai Lunas",cancelLabel:"Batal",showIcon:!1,onConfirm:async()=>{const l=document.querySelector("#modal-root"),d=l==null?void 0:l.querySelector("[data-modal-confirm]");d==null||d.setAttribute("disabled","disabled");try{await dv(s),ge({title:"Berhasil",message:"Transaksi ditandai lunas.",type:"success"}),await a()}catch(c){console.error("[konfirmasi-tagihan-mitra] mark paid failed",c),ge({title:"Gagal",message:c.message||"Tidak dapat memperbarui status.",type:"error"})}finally{d==null||d.removeAttribute("disabled")}}})})})}a()}}}function uv(t=[]){return`
    <div class="hidden md:grid grid-cols-[1fr,1fr,1fr,160px] items-center gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span class="mb-1">Kode Transaksi</span>
      <span class="mb-1">Nama Mitra</span>
      <span class="mb-1 text-right">Total</span>
      <span class="mb-1 text-right">Aksi</span>
    </div>
    <div class="space-y-3">
      ${t.map(e=>{const a=ov.format(e.total??0),r=e.code??e.number??`#${e.id??""}`,n=e.mitra_name??e.mitra??e.user_name??"-",s=e.project_id??"";return`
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
                  data-id="${e.id??""}"
                  data-code="${r}"
                >
                  Terbayar
                </button>
                ${s?`<a href="/dashboard/pesanan/${s}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">Lihat detail</a>`:""}
              </div>
            </div>
          `}).join("")}
    </div>
  `}function Wp(){return`
    <div class="space-y-3">
      ${Array.from({length:4}).map(()=>'<div class="skeleton h-16 rounded-2xl"></div>').join("")}
    </div>
  `}function Vp(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}const Jp=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),pv=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];function bi(){return{html:`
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
            ${Yp()}
          </div>
        </div>
      </section>
    `,afterRender:async()=>{const t=document.querySelector("[data-report-table]"),e=document.querySelector("[data-filter-month]"),a=document.querySelector("[data-filter-year]"),r=document.querySelector('[data-action="apply-filter"]'),n=document.querySelector("[data-report-title]"),s=typeof window<"u"?window.location.pathname:"",o=s.includes("/dashboard/laporan/kga-penjualan-mitra")||s.includes("/dashboard/laporan/pembelian-mitra")||s.includes("/dashboard/laporan/penjualan-mitra"),l=s.includes("/dashboard/laporan/pembelian-mitra")||s.includes("/dashboard/laporan/penjualan-mitra"),d=s.includes("/dashboard/laporan/pembelian-kga"),c=d||s.includes("/dashboard/laporan/penjualan-mitra")?"kga_to_mitra":o?"mitra_to_kga":"kwarda_to_kga",f=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member").toLowerCase();if(!(c==="kwarda_to_kga"&&["admin_kga","super_admin"].includes(f)||c==="mitra_to_kga"&&!l&&["admin_kga","super_admin"].includes(f)||l&&f==="mitra"||c==="kga_to_mitra"&&d&&["admin_kga","super_admin"].includes(f))){const k=document.querySelector("[data-kga-penjualan-shell]");k&&(k.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}n&&(d?n.textContent="Pembelian KGA":c==="kga_to_mitra"&&l?n.textContent="Penjualan Mitra":l?n.textContent="Pembelian Mitra":n.textContent=o?"Penjualan Mitra ke KGA":"Penjualan Anggota ke KGA");const w=new Date,p=w.getMonth()+1,v=w.getFullYear(),b={items:[],months:new Set,years:new Set,selectedMonth:p,selectedYear:v};function A(){const k=Array.from(b.months).sort((M,H)=>M-H),$=Array.from(b.years).sort((M,H)=>H-M);if(e){const M=k.map(H=>`<option value="${H}" ${String(b.selectedMonth)===String(H)?"selected":""}>${pv[H-1]??H}</option>`);e.innerHTML=M.join("")}if(a){const M=$.map(H=>`<option value="${H}" ${String(b.selectedYear)===String(H)?"selected":""}>${H}</option>`);a.innerHTML=M.join("")}}function L(k=[]){b.months.add(p),b.years.add(v),k.forEach($=>{const M=$.created_at??$.createdAt,H=M?new Date(M):null;H&&!Number.isNaN(H.getTime())&&(b.months.add(H.getMonth()+1),b.years.add(H.getFullYear()))})}function _(){if(!t)return;if(!b.items.length){t.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada data transaksi.</div>';return}const k=b.items.reduce((D,R)=>D+Number(R.total??0),0),$=`
          <div class="hidden md:grid grid-cols-[1fr,2fr,1fr,1fr] gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
            <span>Tanggal</span>
            <span>Transaksi</span>
            <span class="text-right">Total</span>
            <span>Keterangan</span>
          </div>
        `,M=b.items.map(D=>{const R=fv(D.created_at??D.createdAt),Y=D.order_id??D.orderId,T=D.project_id??D.projectId??null,j=D.project_code??T??"",O=c==="kga_to_mitra"&&j?j:D.order_code??D.code??Y??"",q=D.user_name??D.user??"-",Z=D.nama_kwarda??D.kwarda??"",ce=(D.status??"").toLowerCase()==="unpaid"?"Belum Terbayar":"",Q=Jp.format(Number(D.total??0)),pe=c==="kwarda_to_kga",ae=c!=="kga_to_mitra"&&!o;let ne="#";return c==="kga_to_mitra"&&T?ne=`/dashboard/pesanan/${T}`:c==="mitra_to_kga"&&l&&Y?ne=`/dashboard/order/${Y}`:Y&&(ne=`/dashboard/orders/manage/${Y}`),`
              <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[1fr,2fr,1fr,1fr] md:items-center">
                <div>
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Tanggal</p>
                  <p class="font-semibold text-slate-900">${R}</p>
                </div>
                <div>
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Transaksi</p>
                  <a href="${ne}" data-link class="font-semibold text-primary-700 hover:underline">
                    ${O||"-"}
                  </a>
                  ${c==="kga_to_mitra"?d?`<p class="text-[11px] text-slate-600">Vendor: ${q}</p>`:"":ae?`<p class="text-[11px] text-slate-600">a/n ${q}</p>`:""}
                  ${pe&&Z?`<p class="text-[11px] text-slate-500"><strong>${Z}</strong></p>`:""}
                </div>
                <div class="text-left md:text-right">
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Total</p>
                  <p class="font-semibold text-primary-700">${Q}</p>
                </div>
                <div>
                  <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Keterangan</p>
                  ${ce?'<p class="text-sm font-semibold text-red-600">Belum Terbayar</p>':""}
                </div>
              </div>
            `}).join(""),H=`
          <div class="mt-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-3 text-sm font-semibold text-slate-800 md:grid md:grid-cols-[1fr,2fr,1fr,1fr] md:items-center">
            <span class="hidden md:block"></span>
            <span>Total</span>
            <span class="text-left md:text-right text-primary-700">${Jp.format(k)}</span>
            <span></span>
          </div>
        `;t.innerHTML=$+'<div class="space-y-3">'+M+"</div>"+H}async function S({month:k,year:$,updateOptions:M=!1}={}){t&&(t.innerHTML=Yp());try{let H;l?H=await as({type:c,status:"all",month:k||p,year:$||v,per_page:200}):H=await yd({type:c,status:"all",month:k||p,year:$||v,per_page:200});const D=Array.isArray(H.items)?H.items:[];b.items=D,M&&(L(D),A()),_()}catch(H){console.error("[kga-penjualan-anggota] failed load",H),t&&(t.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat laporan.</div>'),ge({title:"Gagal",message:(H==null?void 0:H.message)??"Tidak dapat memuat laporan.",type:"error"})}}r==null||r.addEventListener("click",()=>{b.selectedMonth=Number(e==null?void 0:e.value)||p,b.selectedYear=Number(a==null?void 0:a.value)||v,S({month:b.selectedMonth,year:b.selectedYear,updateOptions:!1})}),await S({month:p,year:v,updateOptions:!0})}}}function fv(t){if(!t)return"-";try{const e=new Date(t);return Number.isNaN(e.getTime())?"-":String(e.getDate())}catch{return"-"}}function Yp(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}const mv=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function hv(t){return t?{waiting:"Waiting",pengerjaan:"Tahap Pengadaan",dikirim:"Pengiriman ke Kwarda",done:"Selesai"}[t]??t:"-"}function gv(){return{html:`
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
    `,afterRender:()=>{const t=document.querySelector("[data-project-list]"),e=document.querySelector("[data-project-pagination]"),a=document.querySelector("[data-project-filter]"),r=document.querySelector("[data-project-search]");typeof ue.getRole=="function"&&ue.getRole();const n={page:1,perPage:8,status:"active",search:"",items:[],meta:null},s=c=>{const f=String(c??"").toLowerCase();return f==="done"?"bg-emerald-100 text-emerald-700 border-emerald-200":f==="dikirim"?"bg-amber-50 text-amber-700 border-amber-200":f==="pengerjaan"?"bg-blue-50 text-blue-700 border-blue-200":"bg-slate-100 text-slate-700 border-slate-200"};function o(){if(t){if(!n.items.length){t.innerHTML='<div class="rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 p-10 text-center text-sm text-slate-600">Belum ada data.</div>',e==null||e.classList.add("hidden");return}t.innerHTML=n.items.map(c=>`
              <article class="flex flex-col gap-3 rounded-3xl border ${String(c.status??"").toLowerCase()==="done"?"border-emerald-200 bg-emerald-50/60":"border-slate-100"} p-5 shadow-sm sm:flex-row sm:items-center">
                <div class="flex-1">
                  <div class="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>${c.kwarda??"Kwarda -"}</span>
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${c.order_code??"-"}</span>
                    <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">${c.kode_bidding??"-"}</span>
                  </div>
                  <h2 class="mt-1 text-lg font-semibold text-slate-900">${c.mitra_name??"Mitra"}</h2>
                  <p class="text-sm text-slate-500">Total ${mv.format(c.total_nominal??0)}</p>
                </div>
                <div class="flex flex-col items-end gap-2">
                  <span class="rounded-full border ${s(c.status)} px-3 py-1 text-xs font-semibold">${hv(c.status)}</span>
                  <a href="/dashboard/pesanan/${c.id}" data-link class="inline-flex items-center gap-1 rounded-full border border-primary-600 px-4 py-2 text-xs font-semibold text-primary-600 transition hover:bg-primary-50">
                    Lihat Detail <i class="ri-arrow-right-line text-xs"></i>
                  </a>
                </div>
              </article>
            `).join(""),e==null||e.classList.remove("hidden")}}function l(){if(!e||!n.meta)return;const{page:c,per_page:f,total:g}=n.meta,w=Math.max(1,Math.ceil((g??0)/f));e.innerHTML=`
          <div class="flex items-center gap-2">
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="prev" ${c<=1?"disabled":""}>Sebelumnya</button>
            <button class="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-600" data-action="next" ${c>=w?"disabled":""}>Berikutnya</button>
          </div>
          <p>${g??0} project • Halaman ${c} dari ${w}</p>
        `}async function d(){t&&(t.innerHTML='<div class="skeleton h-36 rounded-3xl"></div><div class="skeleton h-36 rounded-3xl"></div>');try{const c=await Im({page:n.page,per_page:n.perPage,status:n.status==="active"?"":"done",search:n.search});n.items=c.items??[],n.meta=c.meta??null,o(),l()}catch(c){console.error("[project-list] gagal memuat",c),ge({type:"error",title:"Gagal",message:(c==null?void 0:c.message)??"Tidak dapat memuat project."})}}r==null||r.addEventListener("keypress",c=>{c.key==="Enter"&&(c.preventDefault(),n.search=r.value.trim(),n.page=1,d())}),a.value=n.status,a==null||a.addEventListener("change",()=>{n.status=a.value,n.page=1,d()}),e==null||e.addEventListener("click",c=>{const f=c.target.closest("button");if(!f||f.disabled)return;const g=f.dataset.action;if(g==="prev"&&n.page>1)n.page-=1;else if(g==="next"&&n.meta){const w=Math.max(1,Math.ceil((n.meta.total??0)/(n.meta.per_page??1)));n.page<w&&(n.page+=1)}d()}),d()}}}const bv=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function fd(t){return{waiting:"Waiting",pengerjaan:"Tahap Pengadaan",dikirim:"Pengiriman ke Kwarda",done:"Selesai"}[t]??t??"-"}function Xp(t){const e=String(t??"").toLowerCase();return e==="done"?"bg-emerald-100 text-emerald-700 border-emerald-200":e==="dikirim"?"bg-amber-100 text-amber-700 border-amber-200":e==="pengerjaan"?"bg-blue-100 text-blue-700 border-blue-200":"bg-slate-100 text-slate-700 border-slate-200"}function xv(t={}){return{html:`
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
    `,afterRender:async()=>{var b;const e=Number(((b=t==null?void 0:t.params)==null?void 0:b.id)??0),a=document.querySelector("[data-project-detail]");if(!e||!a)return;const r=a.querySelector("[data-project-title]"),n=a.querySelector("[data-project-subtitle]"),s=a.querySelector("[data-project-status]"),o=a.querySelector("[data-detail-list]"),l=a.querySelector("[data-project-order]"),d=a.querySelector("[data-project-kwarda]"),c=a.querySelector("[data-project-mitra]"),f=a.querySelector("[data-project-total]"),g=typeof ue.getRole=="function"?ue.getRole():"mitra";let w=null;const p=(A=[])=>{if(o){if(!A.length){o.innerHTML='<p class="text-sm text-slate-500">Tidak ada detail.</p>';return}o.innerHTML=A.map(L=>{const _=String(L.status??"").toLowerCase();let S="",k="";g==="mitra"&&_==="waiting"?(S="Mulai Dikerjakan",k="pengerjaan"):g==="mitra"&&_==="pengerjaan"?(S="Kirim ke Kwarda",k="dikirim"):g==="admin_kwarda"&&_==="dikirim"&&(S="Diterima",k="done");const $=!S;return`
              <div class="flex flex-col gap-3 rounded-2xl border border-slate-100 px-4 py-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p class="text-sm font-semibold text-slate-900">${L.product_name??"Produk"}</p>
                  <p class="text-xs text-slate-500">Qty: ${L.qty??0}</p>
                  <p class="text-xs text-slate-500">Status: ${fd(_)}</p>
                </div>
                <div class="flex items-center gap-2">
                  <span class="rounded-full border ${Xp(_)} px-3 py-1 text-[11px] font-semibold">${fd(_)}</span>
                  <button class="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${$?"bg-slate-100 text-slate-400 cursor-not-allowed":"bg-slate-900 text-white hover:bg-slate-800"}" data-action="update-status" data-detail-id="${L.id}" data-next-status="${k}" ${$?"disabled":""}>
                    ${S?`<i class="ri-arrow-right-up-line text-sm"></i>${S}`:"—"}
                  </button>
                </div>
              </div>
            `}).join(""),o.querySelectorAll('button[data-action="update-status"]').forEach(L=>{L.addEventListener("click",async()=>{const _=L.dataset.nextStatus,S=Number(L.dataset.detailId);!_||!S||await mt(L,async()=>{try{await J5(e,S,_),ge({type:"success",title:"Berhasil",message:"Status diperbarui."}),await v()}catch(k){ge({type:"error",title:"Gagal",message:(k==null?void 0:k.message)??"Tidak dapat memperbarui status."})}})})})}},v=async()=>{try{const A=await Mm(e);w=A;const L=A.project??{},_=A.details??[];r.textContent=L.kode_bidding?`Project ${L.kode_bidding}`:"Project",n.textContent=`Order ${L.order_code??"-"} • Mitra ${L.mitra_name??"-"}`,s.textContent=fd(L.status),s.className=`rounded-full border px-3 py-1 text-xs font-semibold ${Xp(L.status)}`,l.textContent=`Order: ${L.order_code??"-"} • Status: ${L.order_status??"-"}`,d.textContent=`Kwarda: ${L.nama_kwarda??"-"}`,c.textContent=`Mitra: ${L.mitra_name??"-"}`,f.textContent=`Nilai: ${bv.format(L.total_nominal??0)}`,p(_)}catch(A){console.error("[project-detail] gagal memuat",A),ge({type:"error",title:"Gagal",message:(A==null?void 0:A.message)??"Tidak dapat memuat detail project."}),a.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Detail project tidak tersedia.</div>'}};await v()}}}const yv=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}),vv={anggota_to_kwarda:{title:"Tagihan Untuk Anggota"},kwarda_to_kga:{title:"Tagihan Untuk Kwarda"},kga_to_mitra:{title:"Tagihan Untuk KGA"},mitra_to_kga:{title:"Tagihan Untuk Mitra"}},wv=[{id:"unpaid",label:"Unpaid"},{id:"paid",label:"Paid"},{id:"all",label:"Semua"}];function kv(t={}){return{html:`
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
              ${wv.map(e=>`<option value="${e.id}">${e.label}</option>`).join("")}
            </select>
          </div>
        </header>
        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div data-invoice-list>
            ${Zp()}
          </div>
          <div class="mt-4 flex items-center justify-between text-xs text-slate-500" data-invoice-pagination></div>
        </div>
      </section>
    `,afterRender:async({params:e})=>{var v;const a=document.querySelector("[data-invoice-shell]"),r=document.querySelector("[data-invoice-title]"),n=document.querySelector("[data-invoice-status]"),s=document.querySelector("[data-invoice-list]"),o=document.querySelector("[data-invoice-pagination]"),l=((v=t==null?void 0:t.params)==null?void 0:v.type)??(e==null?void 0:e.type)??"",d=vv[l]??null;if((typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"").toLowerCase(),!l||!d){a.innerHTML=Qp("Tipe invoice tidak valid.");return}const c={status:"unpaid",page:1,perPage:10,items:[],meta:null};r.textContent=d.title,n==null||n.addEventListener("change",()=>{c.status=n.value||"unpaid",c.page=1,f()}),o==null||o.addEventListener("click",b=>{const A=b.target.closest("[data-page]");if(!A)return;const L=Number(A.dataset.page);Number.isFinite(L)&&L>0&&L!==c.page&&(c.page=L,f())});async function f(){s&&(s.innerHTML=Zp());try{const b=await as({type:l,status:c.status,page:c.page,per_page:c.perPage});c.items=Array.isArray(b.items)?b.items:[],c.meta=b.meta??null,g(),w()}catch(b){console.error("[invoice] failed load",b),s&&(s.innerHTML=Qp("Tidak dapat memuat invoice.")),ge({title:"Gagal",message:(b==null?void 0:b.message)??"Tidak dapat memuat invoice.",type:"error"})}}function g(){if(s){if(!c.items.length){s.innerHTML=Sv();return}s.innerHTML=c.items.map(p).join("")}}function w(){if(!o)return;const b=c.meta;if(!b){o.innerHTML="";return}const A=b.total_pages??1,L=b.page??1,_=b.total??0,S=L>1?L-1:null,k=L<A?L+1:null;o.innerHTML=`
          <div class="flex items-center gap-2">
            <button ${S?"":"disabled"} data-page="${S??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Prev</button>
            <span>Hal ${L} / ${A} • ${_} data</span>
            <button ${k?"":"disabled"} data-page="${k??""}" class="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 disabled:opacity-50">Next</button>
          </div>
        `}function p(b){const A=(b.status??"").toLowerCase()==="paid"?"Paid":"Unpaid",L=(b.status??"").toLowerCase()==="paid"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700",_=`/dashboard/tagihan/${b.id??b.code??""}`,S=b.project_id&&b.project_id!==null&&b.project_id!==void 0?`<p class="text-xs text-slate-500">Project: ${b.project_id}</p>`:"";return`
          <div class="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="text-sm font-semibold text-slate-900">${b.code??"-"}</p>
              <p class="text-xs text-slate-500">Total: ${yv.format(b.total??0)}</p>
              <p class="text-xs text-slate-500">Order/Project: ${b.order_code??b.project_code??"-"}</p>
              ${S}
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full px-3 py-1 text-[11px] font-semibold ${L}">${A}</span>
              <a href="${_}" data-link class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                Detail
                <i class="ri-arrow-right-line text-sm"></i>
              </a>
            </div>
          </div>
        `}await f()}}}function Zp(){return`
    <div class="space-y-3">
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
      <div class="skeleton h-20 rounded-2xl"></div>
    </div>
  `}function Sv(){return`
    <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-6 text-center text-sm text-slate-600">
      Tidak ada invoice dengan filter ini.
    </div>
  `}function Qp(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}const md=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function hd(t={}){return{html:`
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
            ${Lv()}
          </div>
        </div>
      </section>
    `,afterRender:async({params:e})=>{var d;const a=((d=t==null?void 0:t.params)==null?void 0:d.id)??(e==null?void 0:e.id)??"",r=document.querySelector("[data-invoice-detail-shell]"),n=document.querySelector("[data-invoice-code]"),s=document.querySelector("[data-invoice-type]"),o=document.querySelector("[data-invoice-status]"),l=document.querySelector("[data-invoice-body]");if(!a){r.innerHTML=ef("Invoice tidak ditemukan.");return}try{const c=await u0(a);n.textContent=c.code??"-",s.textContent=c.type??"";const f=(c.status??"").toLowerCase()==="paid";o.textContent=f?"Paid":"Unpaid",o.className=`rounded-full px-3 py-1 text-xs font-semibold ${f?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`;const g=c.project_id&&c.project_id!==null&&c.project_id!==void 0?`<p>Project: <span class="font-semibold text-slate-900">${c.project_id}</span></p>`:"",w=c.order_id&&c.order_id!==null&&c.order_id!==void 0?`<p>Order: <span class="font-semibold text-slate-900">${c.order_code??c.order_id}</span></p>`:"",p=Array.isArray(c.items)?c.items:[],v=p.length>0?`
              <div class="mt-4 rounded-2xl border border-slate-200">
                <div class="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500">
                  <span>Item</span><span>Qty</span><span>Harga</span><span>Subtotal</span>
                </div>
                <div class="divide-y divide-slate-100">
                  ${p.map(A=>`
                        <div class="grid grid-cols-[2fr_1fr_1fr_1fr] px-4 py-2 text-sm text-slate-700">
                          <span>${A.name??"-"}</span>
                          <span>${A.quantity??0}</span>
                          <span>${md.format(A.price??0)}</span>
                          <span class="font-semibold">${md.format(A.subtotal??0)}</span>
                        </div>
                      `).join("")}
                </div>
              </div>
            `:'<p class="mt-3 text-sm text-slate-500">Tidak ada item.</p>',b=f?"":await Av(c);l.innerHTML=`
          <p>Total: <span class="font-semibold text-slate-900">${md.format(c.total??0)}</span></p>
          ${g}
          ${w}
          <p>Dibuat: ${c.created_at??"-"}</p>
          ${!f&&b?`<div class="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">${b}</div>`:""}
          ${v}
        `}catch(c){console.error("[invoice-detail] gagal memuat",c),l.innerHTML=ef("Tidak dapat memuat invoice."),ge({title:"Gagal",message:(c==null?void 0:c.message)??"Invoice tidak ditemukan.",type:"error"})}}}}function Lv(){return`
    <div class="space-y-2">
      <div class="skeleton h-5 w-1/2 rounded-full"></div>
      <div class="skeleton h-5 w-1/3 rounded-full"></div>
      <div class="skeleton h-5 w-1/4 rounded-full"></div>
    </div>
  `}function ef(t){return`
    <div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">
      ${t}
    </div>
  `}async function Av(t){const e=(t.type??"").toLowerCase();try{if(e==="anggota_to_kwarda"){const a=await _v(t.kwarda_id);return gd("Kwarda",a)}if(e==="kwarda_to_kga"||e==="mitra_to_kga"){const a=await Pv();return gd("KGA",a)}if(e==="kga_to_mitra"){const a=await Nv(t.user_id);return gd("Mitra",a)}}catch(a){console.error("[invoice-detail] rekening info gagal",a)}return""}function gd(t,e){if(!e)return"";if(typeof e=="string")return`Rekening tujuan (${t}): <span class="font-semibold">${e}</span>`;const a=[e.bank_name,e.bank_account,e.bank_holder].filter(Boolean).join(" | ");return a?`Rekening tujuan (${t}): <span class="font-semibold">${a}</span>`:""}async function _v(t){var r;if(!t)return"";const{response:e,payload:a}=await Te(`/kwarda/${t}`,{method:"GET"});return e.ok?rc(((r=a==null?void 0:a.data)==null?void 0:r.rekening)??""):""}async function Pv(){const{response:t,payload:e}=await Te("/settings/organization",{method:"GET"});return t.ok?rc(e==null?void 0:e.data):""}async function Nv(t){var n;if(!t)return"";const{response:e,payload:a}=await Te(`/user/mitra/${t}`,{method:"GET"});if(!e.ok)return"";const r=((n=a==null?void 0:a.data)==null?void 0:n.meta)??{};return rc(r.rekening??"")}function rc(t){if(!t)return"";if(typeof t=="string"){const e=t.trim();if(!e)return"";try{const a=JSON.parse(e);if(a&&typeof a=="object")return{bank_name:(a.bank_name??"").toString().trim(),bank_account:(a.bank_account??"").toString().trim(),bank_holder:(a.bank_holder??"").toString().trim()}}catch{}return e}return typeof t=="object"?{bank_name:(t.bank_name??"").toString().trim(),bank_account:(t.bank_account??"").toString().trim(),bank_holder:(t.bank_holder??"").toString().trim()}:""}const $v=new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0});function Tv(){return{html:`
      <section class="space-y-6" data-history-shell>
        <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-semibold uppercase tracking-wide text-primary-600">History Transaksi</p>
            <h1 class="text-2xl font-semibold text-slate-900" data-history-title>Transaksi Mitra</h1>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div class="overflow-x-auto" data-history-table>
            ${tf()}
          </div>
        </div>
      </section>
    `,afterRender:async()=>{const t=(typeof(ue==null?void 0:ue.getRole)=="function"?ue.getRole():"member").toLowerCase(),a=(typeof window<"u"?window.location.pathname:"").includes("/dashboard/laporan/history-transaksi-mitra"),r=document.querySelector("[data-history-shell]");if(!a||t!=="mitra"){r&&(r.innerHTML='<div class="rounded-3xl border border-dashed border-red-200 bg-red-50/60 p-6 text-center text-sm text-red-600">Akses ditolak.</div>');return}const n=document.querySelector("[data-history-table]"),s=document.querySelector("[data-history-title]");s&&(s.textContent="History Transaksi Mitra");async function o(){n&&(n.innerHTML=tf());try{const l=await Promise.all([as({type:"kga_to_mitra",status:"all",per_page:200}),as({type:"mitra_to_kga",status:"all",per_page:200})]),d=[];l.forEach(f=>{const g=Array.isArray(f.items)?f.items:[];d.push(...g)});const c=d.sort((f,g)=>new Date(g.created_at??g.createdAt??0)-new Date(f.created_at??f.createdAt??0));if(!c.length){n.innerHTML='<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-600">Tidak ada transaksi.</div>';return}n.innerHTML=Ev(c)}catch(l){console.error("[history-transaksi] load failed",l),n&&(n.innerHTML='<div class="rounded-2xl border border-dashed border-red-200 bg-red-50/60 p-8 text-center text-sm text-red-600">Gagal memuat data.</div>'),ge({title:"Gagal",message:(l==null?void 0:l.message)??"Tidak dapat memuat data.",type:"error"})}}await o()}}}function Ev(t=[]){const e=`
    <div class="hidden md:grid grid-cols-[1fr,2fr,1fr,2fr] gap-4 border-b border-slate-200 pb-3 mb-2 text-xs uppercase tracking-wide text-slate-400">
      <span>Tanggal</span>
      <span>Transaksi</span>
      <span class="text-right">Nominal</span>
      <span>Keterangan</span>
    </div>
  `,a=t.map(r=>{const n=(r.type??"").toLowerCase(),s=n==="kga_to_mitra",o=n==="mitra_to_kga",l=jv(r.created_at??r.createdAt),d=$v.format(Number(r.total??0)),c=r.project_id??r.projectId??"",f=r.project_code??r.code??c??"",g=r.order_id??r.orderId??"",w=r.order_code??r.code??g??"",p=s?"Penjualan":o?"Pembelian":"-";let v="-",b="#";return s&&c?(v=f||c,b=`/dashboard/pesanan/${c}`):o&&g&&(v=w||g,b=`/dashboard/order/${g}`),`
        <div class="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 text-sm text-slate-700 md:grid-cols-[1fr,2fr,1fr,2fr] md:items-center">
          <div>
            <p class="text-xs uppercase tracking-wide text-slate-400 md:hidden">Tanggal</p>
            <p class="font-semibold text-slate-900">${l}</p>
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
            <a href="${b}" data-link class="font-semibold text-primary-700 hover:underline">${v}</a>
          </div>
        </div>
      `}).join("");return e+'<div class="space-y-3">'+a+"</div>"}function tf(){return`
    <div class="space-y-3">
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
      <div class="skeleton h-16 rounded-2xl"></div>
    </div>
  `}function jv(t){if(!t)return"-";try{const e=new Date(t);return Number.isNaN(e.getTime())?"-":String(e.getDate())}catch{return"-"}}function pn(t){return"/dashboard"}const Cv=new Set(["member","anggota","mitra"]);function af({path:t}){const e=typeof ue.getRole=="function"?ue.getRole():"member";return Cv.has(e)?t:pn()}function Va({path:t}){return(typeof ue.getRole=="function"?ue.getRole():"member")!=="admin_kga"?pn():t}function Ja({path:t}){const e=typeof ue.getRole=="function"?ue.getRole():"member";return["admin_kga","super_admin"].includes(e)?t:pn()}function qv({path:t}){const e=typeof ue.getRole=="function"?ue.getRole():"member";return["admin_kga","admin_kwarda","super_admin"].includes(e)?t:pn()}const Iv=new Set(["super_admin","admin_kga","mitra"]);function rf({path:t}){const e=typeof ue.getRole=="function"?ue.getRole():"member";return Iv.has(e)?t:pn()}const Mv=new Set(["super_admin","admin_kga","admin_kwarda","mitra"]);function nf({path:t}){const e=typeof ue.getRole=="function"?ue.getRole():"member";return Mv.has(e)?t:pn()}function Po({path:t}){return(typeof ue.getRole=="function"?ue.getRole():"member")!=="mitra"?pn():t}function No({path:t}){const e=typeof ue.getRole=="function"?ue.getRole():"member";return["admin_kga","super_admin","admin_kwarda"].includes(e)?t:pn()}function Dv({path:t}){return(typeof ue.getRole=="function"?ue.getRole():"member")==="admin_kwarda"?t:pn()}const Fv=[{path:"/",title:"Beranda",requiresAuth:!0,render:a0},{path:"/dashboard",title:"Dashboard Anggota",requiresAuth:!0,layout:"dashboard",render:f0},{path:"/dashboard/users/anggota",title:"Manajemen Akun Anggota",requiresAuth:!0,layout:"dashboard",guard:Ja,render:Rg},{path:"/dashboard/users/mitra",title:"Manajemen Akun Mitra",requiresAuth:!0,layout:"dashboard",guard:Ja,render:Bg},{path:"/dashboard/users/kwarda",title:"Manajemen Akun Kwarda",requiresAuth:!0,layout:"dashboard",guard:Ja,render:Og},{path:"/dashboard/users/admin",title:"Admin Internal KGA",requiresAuth:!0,layout:"dashboard",guard:Ja,render:Ug},{path:"/dashboard/orders/manage",title:"Manajemen Orders",requiresAuth:!0,layout:"dashboard",guard:No,render:Fp},{path:"/dashboard/orders/mitra",title:"Manajemen Orders Mitra",requiresAuth:!0,layout:"dashboard",guard:No,render:Fp},{path:"/dashboard/orders/payment",title:"Pembayaran Orders",requiresAuth:!0,layout:"dashboard",guard:No,render:z5},{path:"/dashboard/kga/konfirmasi-pembayaran-kwarda",title:"Konfirmasi Pembayaran Kwarda",requiresAuth:!0,layout:"dashboard",guard:({path:t})=>{const e=typeof ue.getRole=="function"?ue.getRole():"member";return["admin_kga","super_admin"].includes(e)?t:"/dashboard"},render:sv},{path:"/dashboard/kga/konfirmasi-tagihan-mitra",title:"Konfirmasi Tagihan Mitra",requiresAuth:!0,layout:"dashboard",guard:({path:t})=>{const e=typeof ue.getRole=="function"?ue.getRole():"member";return["admin_kga","super_admin"].includes(e)?t:"/dashboard"},render:cv},{path:"/dashboard/laporan/kga-penjualan-anggota",title:"Laporan Penjualan Anggota",requiresAuth:!0,layout:"dashboard",guard:Ja,render:bi},{path:"/dashboard/laporan/kga-penjualan-mitra",title:"Laporan Penjualan Mitra",requiresAuth:!0,layout:"dashboard",guard:Ja,render:bi},{path:"/dashboard/laporan/pembelian-mitra",title:"Laporan Pembelian Mitra",requiresAuth:!0,layout:"dashboard",guard:Po,render:bi},{path:"/dashboard/laporan/pembelian-kga",title:"Laporan Pembelian KGA",requiresAuth:!0,layout:"dashboard",guard:Ja,render:bi},{path:"/dashboard/laporan/penjualan-mitra",title:"Laporan Penjualan Mitra",requiresAuth:!0,layout:"dashboard",guard:Po,render:bi},{path:"/dashboard/laporan/history-transaksi-mitra",title:"History Transaksi Mitra",requiresAuth:!0,layout:"dashboard",guard:Po,render:Tv},{path:"/dashboard/mitra/laporan-penjualan",title:"Laporan Penjualan Mitra",requiresAuth:!0,layout:"dashboard",render:Y5},{path:"/dashboard/mitra/laporan-stok",title:"Laporan Stok Mitra",requiresAuth:!0,layout:"dashboard",render:Q5},{path:"/dashboard/orders/manage/:id",title:"Detail Transaksi",requiresAuth:!0,layout:"dashboard",guard:No,render:D5},{path:"/dashboard/pesanan",title:"Daftar Pesanan",requiresAuth:!0,layout:"dashboard",guard:nf,render:gv},{path:"/dashboard/pesanan/:id",title:"Detail Pesanan",requiresAuth:!0,layout:"dashboard",guard:nf,render:xv},{path:"/dashboard/settings/home-hero",title:"Pengaturan Hero Beranda",requiresAuth:!0,layout:"dashboard",guard:Ja,render:eb},{path:"/dashboard/settings/data-organisasi",title:"Data Organisasi",requiresAuth:!0,layout:"dashboard",guard:qv,render:tb},{path:"/dashboard/settings/kwarda",title:"Manajemen Kwarda",requiresAuth:!0,layout:"dashboard",guard:Ja,render:ab},{path:"/dashboard/user/:type/:id",title:"Detail User",requiresAuth:!0,layout:"dashboard",guard:Ja,render:sb},{path:"/dashboard/taxonomy/:taxonomy/:id",title:"Edit Taxonomy",requiresAuth:!0,layout:"dashboard",guard:Va,render:Pg},{path:"/dashboard/taxonomy/:taxonomy",title:"Taxonomy",requiresAuth:!0,layout:"dashboard",guard:Va,render:Fl},{path:"/dashboard/taxonomy/informasi",title:"Taxonomy Informasi",requiresAuth:!0,layout:"dashboard",guard:Va,render:Fl},{path:"/dashboard/taxonomy/product",title:"Taxonomy Produk",requiresAuth:!0,layout:"dashboard",guard:Va,render:Fl},{path:"/dashboard/bidding",title:"Bidding",requiresAuth:!0,layout:"dashboard",guard:rf,render:D0},{path:"/dashboard/bidding/manage",title:"Manajemen Bidding",requiresAuth:!0,layout:"dashboard",guard:Ja,render:V0},{path:"/dashboard/bidding/manage/:id",title:"Detail Bidding",requiresAuth:!0,layout:"dashboard",guard:Ja,render:X0},{path:"/dashboard/product/anggota",title:"Produk Anggota",requiresAuth:!0,layout:"dashboard",guard:Va,render:su},{path:"/dashboard/product/mitra",title:"Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Va,render:su},{path:"/dashboard/product/mitra-stock",title:"Stok Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Po,render:Lg},{path:"/dashboard/product/manajemen-stok-kga",title:"Manajemen Stok KGA",requiresAuth:!0,layout:"dashboard",guard:Ja,render:Ag},{path:"/dashboard/product/anggota/new",title:"Tambah Produk Anggota",requiresAuth:!0,layout:"dashboard",guard:Va,render:bo},{path:"/dashboard/product/mitra/new",title:"Tambah Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Va,render:bo},{path:"/dashboard/product/anggota/edit/:id",title:"Edit Produk Anggota",requiresAuth:!0,layout:"dashboard",guard:Va,render:bo},{path:"/dashboard/product/mitra/edit/:id",title:"Edit Produk Mitra",requiresAuth:!0,layout:"dashboard",guard:Va,render:bo},{path:"/dashboard/product/kwarda",title:"Pricing Kwarda",requiresAuth:!0,layout:"dashboard",render:bg},{path:"/dashboard/product/kwarda-stock-report",title:"Laporan Stok Kwarda",requiresAuth:!0,layout:"dashboard",guard:Dv,render:gb},{path:"/dashboard/post/:post_type",title:"Daftar Postingan",requiresAuth:!0,layout:"dashboard",guard:Va,render:cg},{path:"/dashboard/post/:post_type/new",title:"Tambah Postingan",requiresAuth:!0,layout:"dashboard",guard:Va,render:tu},{path:"/dashboard/bidding/detail/:id",title:"Bidding Detail",requiresAuth:!0,layout:"dashboard",guard:rf,render:z0},{path:"/dashboard/post/:post_type/edit/:id",title:"Edit Postingan",requiresAuth:!0,layout:"dashboard",guard:Va,render:tu},{path:"/dashboard/orders",title:"Orders",requiresAuth:!0,layout:"dashboard",guard:!1,render:A0},{path:"/dashboard/order/:id",title:"Detail Pesanan",requiresAuth:!0,layout:"dashboard",render:k5},{path:"/account/invoice/:id",title:"Invoice Pesanan",requiresAuth:!0,layout:"dashboard",render:u5},{path:"/dashboard/tagihan/:id",title:"Detail Invoice",requiresAuth:!0,layout:"dashboard",render:hd},{path:"/dashboard/invoice/:type",title:"Daftar Invoice",requiresAuth:!0,layout:"dashboard",render:kv},{path:"/dashboard/invoice/detail/:id",title:"Detail Invoice",requiresAuth:!0,layout:"dashboard",render:hd},{path:"/dashboard/tagihan/:id",title:"Detail Invoice",requiresAuth:!0,layout:"dashboard",render:hd},{path:"/products",title:"Katalog Produk",requiresAuth:!0,render:x2},{path:"/keranjang",title:"Keranjang Belanja",requiresAuth:!0,guard:af,render:yb},{path:"/checkout",title:"Checkout",requiresAuth:!0,guard:af,render:Tb},{path:"/product/search",title:"Pencarian Produk",requiresAuth:!0,render:U2},{path:"/product/:slug",title:"Detail Produk",requiresAuth:!0,render:_2},{path:"/product-category/:slug",title:"Kategori Produk",requiresAuth:!0,render:q2},{path:"/categories",title:"Kategori Produk",requiresAuth:!0,render:M2},{path:"/topik",title:"Topik Artikel",requiresAuth:!0,render:J2},{path:"/topik/:slug",title:"Detail Topik",requiresAuth:!0,render:tx},{path:"/informasi",title:"Informasi Publik",requiresAuth:!0,render:ax},{path:"/informasi/:slug",title:"Detail Informasi",requiresAuth:!0,render:sx},{path:"/dashboard/profile",title:"Profil Akun",requiresAuth:!0,layout:"dashboard",render:lx},{path:"/login",title:"Masuk",requiresAuth:!1,render:Gb,guard:({path:t})=>t==="/login"&&ue.isAuthenticated()?"/":t},{path:"/logout",title:"Keluar",requiresAuth:!0,render:zb},{path:"/register",title:"Pilih Jenis Akun",requiresAuth:!1,render:Wb},{path:"/register/kga",title:"Registrasi Admin KGA",requiresAuth:!1,render:r2},{path:"/register/kwarda",title:"Registrasi Admin Kwarda",requiresAuth:!1,render:s2},{path:"/register/mitra",title:"Registrasi Mitra Produksi",requiresAuth:!1,render:i2},{path:"/register/anggota",title:"Registrasi Anggota",requiresAuth:!1,render:l2},{path:"/verify-email",title:"Verifikasi Email",requiresAuth:!1,layout:"full",render:d2},{path:"/waiting-approval",title:"Menunggu Verifikasi",requiresAuth:!0,layout:"full",render:c2},{path:"/forgot-password",title:"Reset Password",requiresAuth:!1,render:u2},{path:"/reset-password",title:"Reset Password",requiresAuth:!1,layout:"full",render:f2},{path:"*",title:"Halaman Tidak Ditemukan",requiresAuth:!1,render:m2}];function Rv(t="/",e="/"){if(!t||!e)return!1;const a=s=>s.length>1&&s.endsWith("/")?s.slice(0,-1):s,r=a(t),n=a(e);return r==="/"?n==="/":n===r||n.startsWith(`${r}/`)}function Bv({items:t=[],activePath:e="/"}={}){if(!t.length)return"";const a=r=>{const n=Rv(r.path,e),s="flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[12px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",o=n?"bg-primary-50 text-primary-600 shadow-[0_10px_30px_-16px] shadow-primary-500/50":"text-slate-500 hover:bg-slate-50";return`
      <a
        href="${r.path}"
        data-link
        class="${s} ${o}"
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
        ${t.map(a).join("")}
      </nav>
    </div>
  `}function Ov(t){return t?t.split(" ").filter(Boolean).map(e=>e[0]).join("").slice(0,2).toUpperCase():"A"}function Uv(t=[]){const e=[],a=[];let r=null;return t.forEach(n=>{switch(n.slot){case"cart":r=n;break;case"more":a.push(n);break;default:e.push(n)}}),{primary:e,more:a,cart:r}}function Hv(t=[]){return`
    <div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <a class="flex items-center gap-3 text-primary-600 transition hover:text-primary-500" href="/login" data-link>
        <img src="/logo.png" alt="Logo" class="h-10 w-auto" />
      </a>
      <nav class="flex items-center gap-6">
        ${t.map(e=>`
              <div class="hidden items-center gap-2 md:flex" data-menu-group="${e.id}">
                <span class="text-[11px] uppercase tracking-wide text-slate-400">${e.label}</span>
                <div class="flex items-center gap-1">
                  ${e.items.map(a=>{const r="rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",n=a.accent?"bg-primary-600 text-white hover:bg-primary-500":"text-slate-600 hover:bg-primary-50 hover:text-primary-600";return`<a class="${r} ${n}" href="${a.path}" data-link>${a.label}</a>`}).join("")}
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
  `}function Kv(t,e){if(!t)return"";const a=(t==null?void 0:t.path)??"/keranjang",r=(t==null?void 0:t.icon)??"ri-shopping-cart-line",n=(t==null?void 0:t.label)??"Keranjang",s=e>0?"":"hidden";return`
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
        ${e}
      </span>
    </a>
  `}function Gv(){return`
    <button
      type="button"
      class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2 md:hidden"
      data-mobile-menu-toggle="true"
      aria-label="Buka menu navigasi"
    >
      <i class="ri-menu-line text-lg"></i>
      Menu
    </button>
  `}function zv(){return`
    <button
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary-200 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:ring-offset-2 md:hidden"
      data-sidebar-open
      aria-label="Buka menu dashboard"
    >
      <i class="ri-menu-line text-lg"></i>
    </button>
  `}function Wv(t=[]){return t.length?t.map(e=>Vv(e)).join(""):""}function Vv(t){const e="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",a=t.accent?"border-primary-600 bg-primary-600 text-white hover:bg-primary-500":"border-slate-200 text-slate-600 hover:border-primary-200 hover:bg-primary-50 hover:text-primary-600";return Array.isArray(t.children)&&t.children.length?`
      <div class="relative" data-topbar-dropdown>
        <button
          type="button"
          class="${e} ${a}"
          data-topbar-dropdown-toggle
          aria-haspopup="menu"
          aria-expanded="false"
        >
          ${t.label}
          <i class="ri-arrow-down-s-line text-base"></i>
        </button>
        <div
          class="absolute left-0 top-full z-[120] mt-2 hidden min-w-[14rem] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white/95 p-2 text-sm text-slate-600 shadow-2xl backdrop-blur-sm"
          data-topbar-dropdown-panel
          role="menu"
        >
          ${t.children.map(r=>`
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
    `:`<a class="${e} ${a}" href="${t.path}" data-link>${t.label}</a>`}function Jv(t){const e=Ov(t??"Anggota"),a=t?`Akun ${t}`:"Akun anggota";return`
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
            ${e}
          </span>
          <div class="text-xs leading-snug text-slate-500">
            <p class="text-sm font-semibold text-slate-700">${t??"Anggota Pramuka"}</p>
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
  `}function Yv({menus:t,isAuthenticated:e,cartCount:a=0,userName:r,layout:n="default"}){if(!e)return Hv(t);const s=(t==null?void 0:t[0])??{id:"member",items:[]},{primary:o,more:l,cart:d}=Uv(s.items);if(n==="dashboard")return`
      <div class="mx-auto flex w-full max-w-6xl items-center justify-between px-2 py-2 sm:px-4">
        <a class="flex items-center gap-3 text-white transition hover:text-primary-200" href="/" data-link>
          <img src="/logo-white.png" alt="Logo" class="h-8 w-auto" />
        </a>
        ${zv()}
      </div>
    `;const f=[...o,...l],g=Gv();return`
    <div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <a class="flex items-center gap-3 text-primary-600 transition hover:text-primary-500" href="/" data-link>
        <img src="/logo.png" alt="Logo" class="h-10 w-auto" />
      </a>
      <nav class="relative ml-auto flex items-center gap-4 text-slate-600">
        <div class="hidden max-w-full items-center gap-2 whitespace-nowrap md:flex md:overflow-visible" data-menu-group="${s.id}">
          
          <div class="flex items-center gap-1">
            ${Wv(f)}
          </div>
        </div>
        <div class="flex items-center gap-2">
          ${Kv(d,a)}
          ${Jv(r)}
          ${g}
        </div>
      </nav>
    </div>
  `}function Xv(t){return t?t.split(" ").filter(Boolean).map(e=>e[0]).join("").slice(0,2).toUpperCase():"A"}function Zv({items:t=[],activePath:e="/",user:a={},quickLinks:r=[]}){const n=g=>!!(g&&(e===g||g!=="/"&&e.startsWith(g))),s=(g,w)=>g?`<span class="text-xs text-slate-400 ${w?"text-slate-300":""}">${g}</span>`:"",o=(g,w,p="")=>{const v="group flex flex-col gap-1 rounded-2xl border border-transparent px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-primary-300/60",b=w?"bg-primary-500/20 border-primary-400/40 text-white shadow-inner shadow-primary-900/20":"bg-transparent text-slate-200 hover:bg-primary-500/10 hover:text-white",A=w?"text-primary-200":"text-primary-300/80 group-hover:text-primary-200";return`
      <a href="${g.path}" data-link class="${v} ${b} ${p}" data-sidebar-link>
        <span class="flex items-center gap-3 text-sm font-semibold">
          <i class="${g.icon??"ri-arrow-right-line"} text-lg ${A}"></i>
          ${g.label}
        </span>
        ${s(g.description,w)}
      </a>
    `},l=(g,w)=>o(g,w,"pl-4 text-sm rounded-2xl bg-slate-900/60 border border-white/10"),d=(g,w,p,v)=>{const b=`sidebar-accordion-panel-${w}`,A=g.child.map($=>{const M=n($.path);return $.path?l($,M):""}).join("");if(!A)return"";const L="group flex w-full text-left flex-col gap-1 rounded-2xl border border-transparent px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-primary-300/60",_=p||v?"bg-primary-500/20 border-primary-400/40 text-white shadow-inner shadow-primary-900/20":"bg-transparent text-slate-200 hover:bg-primary-500/10 hover:text-white",S=p||v?"text-primary-200":"text-primary-300/80 group-hover:text-primary-200",k=p||v;return`
      <div class="space-y-2" data-sidebar-accordion>
        <button
          type="button"
          class="${L} ${_}"
          data-sidebar-accordion-toggle
          aria-expanded="${k}"
          aria-controls="${b}"
        >
          <span class="flex flex-col gap-1">
            <span class="flex items-center gap-3 text-sm font-semibold">
              <i class="${g.icon??"ri-arrow-right-line"} text-lg ${S}"></i>
              ${g.label}
            </span>
            ${s(g.description,k)}
          </span>
        </button>
        <div
          id="${b}"
          class="space-y-1 ${k?"":"hidden"} pl-6"
          data-sidebar-accordion-panel
        >
          ${A}
        </div>
      </div>
    `},c=(g,w)=>{const p=Array.isArray(g.child)&&g.child.length>0,v=n(g.path),b=p&&g.child.some(A=>n(A.path));return p?d(g,w,v,b):o(g,v)},f=t.length>0?t.map((g,w)=>c(g,w)).join(""):'<p class="px-4 py-3 text-xs text-slate-500">Belum ada menu untuk peran ini.</p>';return`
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
          ${Xv(a.name??"Anggota")}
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
                    ${r.map(g=>{const w=g.action==="logout-now",p=w?"button":"a",v=w?'type="button" data-action="logout-now"':`href="${g.path}" data-link`,b=w?"ri-logout-circle-line":"ri-arrow-right-up-line";return`
                          <${p} ${v} class="flex w-full items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-left text-sm font-semibold text-slate-200 transition hover:border-primary-300/40 hover:bg-primary-500/10 hover:text-white" data-sidebar-link>
                            <span class="flex items-center gap-3">
                              <i class="${g.icon??"ri-arrow-right-line"} text-lg text-primary-200"></i>
                              ${g.label}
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
  `}let or,ta,cn,Ya,vr,sf=!1;function of(t=null,e=null){t?ta=t:ta=document.querySelector('[data-slot="sidebar"]'),e?cn=e:cn=document.querySelector("[data-sidebar-backdrop]"),sf||(document.addEventListener("click",Qv),document.addEventListener("click",nw),document.addEventListener("click",ew),document.addEventListener("click",tw),document.addEventListener("click",aw),document.addEventListener("click",rw),document.addEventListener("keydown",sw),sf=!0),ta&&(ta.removeEventListener("click",lf),ta.addEventListener("click",lf))}async function Qv(t){const e=t.target.closest('button[data-loading="auto"]');e&&(e.disabled||await mt(e,()=>un(600)))}function ew(t){if(t.target.closest("[data-mobile-menu-toggle]")){t.preventDefault(),iw();return}t.target.closest("[data-mobile-menu-close]")&&(t.preventDefault(),qd()),or&&t.target===or&&qd()}function tw(t){if(t.target.closest("[data-sidebar-open]")){t.preventDefault(),ow();return}if(t.target.closest("[data-sidebar-close]")){t.preventDefault(),Li();return}t.target===cn&&Li()}function lf(t){t.target.closest("[data-sidebar-link]")&&(window.matchMedia("(min-width: 1024px)").matches||Li())}function aw(t){const e=t.target.closest("[data-sidebar-accordion-toggle]");if(!e)return;t.preventDefault();const a=e.closest("[data-sidebar-accordion]");if(!a)return;const r=a.querySelector("[data-sidebar-accordion-panel]");if(!r)return;const s=!(e.getAttribute("aria-expanded")==="true");e.setAttribute("aria-expanded",String(s)),r.classList.toggle("hidden",!s)}function rw(t){const e=t.target.closest("[data-topbar-dropdown-toggle]");if(e){t.preventDefault();const r=e.closest("[data-topbar-dropdown]");if(!r)return;(Ya==null?void 0:Ya.container)===r?ss():lw(r);return}const a=t.target.closest("[data-user-menu-toggle]");if(a){t.preventDefault();const r=a.closest("[data-user-menu]");if(!r)return;(vr==null?void 0:vr.container)===r?is():dw(r);return}t.target.closest("[data-topbar-dropdown-link]")&&ss(),t.target.closest("[data-user-menu-link]")&&is(),Ya&&!Ya.container.contains(t.target)&&ss(),vr&&!vr.container.contains(t.target)&&is()}function nw(t){const e=t.target.closest('[data-action="logout-now"]');e&&(t.preventDefault(),ss(),is(),Li(),e.dataset.state!=="loading"&&(e.dataset.state="loading",e.setAttribute("disabled","disabled"),If({silentToast:!1}).finally(()=>{e.removeAttribute("disabled"),delete e.dataset.state})))}function sw(t){if(t.key!=="Escape")return;let e=!1;return ta&&ta.dataset.sidebarState==="open"&&(Li(),e=!0),Ya&&(ss(),e=!0),vr&&(is(),e=!0),e}function iw(){cw();const t=typeof ue.getRole=="function"?ue.getRole():"member",e=pf({isAuthenticated:ue.isAuthenticated(),role:t}),a=or.querySelector("[data-mobile-menu-body]"),r=(s=[])=>s.map(o=>`
          <a
            class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary-200 hover:text-primary-600"
            href="${o.path}"
            data-link
          >
            ${o.label}
          </a>
        `).join(""),n=(s=[])=>s.map(o=>Array.isArray(o.children)&&o.children.length?`
            <div class="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4">
              <p class="text-sm font-semibold text-slate-800">${o.label}</p>
              <div class="flex flex-col gap-2">
                ${r(o.children)}
              </div>
            </div>
          `:`
          <a
            class="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary-200 hover:text-primary-600"
            href="${o.path}"
            data-link
          >
            ${o.label}
          </a>
        `).join("");a.innerHTML=e.map(s=>`
        <div class="flex flex-col gap-2">
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">${s.label}</p>
          <div class="flex flex-col gap-2">
            ${n(s.items)}
          </div>
        </div>
      `).join('<div class="h-px bg-slate-100"></div>'),or.classList.remove("hidden")}function qd(){or&&or.classList.add("hidden")}function ow(){ta&&(ta.dataset.sidebarState="open",ta.classList.remove("hidden"),ta.classList.add("flex"),ta.classList.remove("-translate-x-full"),ta.classList.add("translate-x-0"),cn==null||cn.classList.remove("hidden"))}function Li(){ta&&(ta.dataset.sidebarState="closed",ta.classList.add("-translate-x-full"),ta.classList.remove("translate-x-0"),cn==null||cn.classList.add("hidden"),window.setTimeout(()=>{(ta==null?void 0:ta.dataset.sidebarState)!=="open"&&ta.classList.add("hidden")},250))}function lw(t){if(ss(),is(),!t)return;const e=t.querySelector("[data-topbar-dropdown-panel]"),a=t.querySelector("[data-topbar-dropdown-toggle]");!e||!a||(e.classList.remove("hidden"),a.setAttribute("aria-expanded","true"),t.classList.add("dropdown-open"),a.classList.add("border-primary-200","bg-primary-50","text-primary-600","shadow-sm"),Ya={container:t,panel:e,toggle:a})}function ss(){Ya&&(Ya.panel.classList.add("hidden"),Ya.toggle.setAttribute("aria-expanded","false"),Ya.container.classList.remove("dropdown-open"),Ya.toggle.classList.remove("border-primary-200","bg-primary-50","text-primary-600","shadow-sm"),Ya=null)}function dw(t){if(is(),ss(),!t)return;const e=t.querySelector("[data-user-menu-panel]"),a=t.querySelector("[data-user-menu-toggle]");!e||!a||(e.classList.remove("hidden"),a.setAttribute("aria-expanded","true"),vr={container:t,panel:e,toggle:a})}function is(){vr&&(vr.panel.classList.add("hidden"),vr.toggle.setAttribute("aria-expanded","false"),vr=null)}function cw(){or||(or=document.createElement("div"),or.className="fixed inset-0 z-[120] hidden overflow-y-auto bg-slate-900/40 backdrop-blur transition md:hidden",or.innerHTML=`
    <div class="ml-auto flex h-full w-full max-w-md flex-col gap-4 overflow-y-auto rounded-l-3xl bg-white p-6 shadow-2xl">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-semibold text-slate-900">Navigasi</h2>
        <button type="button" class="rounded-full border border-slate-200 p-2 text-lg text-slate-600" data-mobile-menu-close>
          <i class="ri-close-line"></i>
        </button>
      </div>
      <div class="flex flex-col gap-4 pb-6" data-mobile-menu-body></div>
    </div>
  `,or.addEventListener("click",t=>{t.target.closest("a[data-link]")&&qd()}),document.body.appendChild(or))}function df(){return`
    <div class="relative flex min-h-screen bg-gradient-to-br from-white to-slate-100" data-app-shell>
      <div class="flex min-h-screen flex-1 flex-col" data-slot="content">
        <header class="relative z-40 border-b border-slate-200 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/80" data-slot="topbar"></header>
        <main class="relative flex-1 overflow-y-auto">
          <div class="mx-auto w-full max-w-6xl px-4 pt-8 pb-28 sm:px-6 lg:px-8 lg:pb-16" data-slot="page"></div>
        </main>
        <div data-slot="bottom-nav"></div>
      </div>
    </div>
  `}function uw(){return`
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
  `}function pw(){return`
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white" data-app-shell>
      <main class="flex min-h-screen items-center justify-center px-4 py-12 pb-28 md:pb-16" data-slot="page"></main>
      <div data-slot="bottom-nav"></div>
    </div>
  `}function fw(){const t=document.getElementById("app");if(!t){console.error("Root element #app not found");return}t.innerHTML=df(),t.querySelector("[data-app-shell]");let e=t.querySelector('[data-slot="topbar"]'),a=t.querySelector('[data-slot="page"]'),r=t.querySelector('[data-slot="sidebar"]');t.querySelector('[data-slot="content"]');let n=t.querySelector('[data-slot="bottom-nav"]'),s=t.querySelector("[data-sidebar-backdrop]"),o={count:0},l=null;const d={anggota:"Dashboard Anggota",mitra:"Dashboard Mitra",admin_kwarda:"Admin Kwarda",admin_kga:"Admin KGA",super_admin:"Super Admin"};let c="default",f={path:window.location.pathname};const g=$=>{if(!e)return;const M=e.querySelector("[data-cart-count]");if(!M)return;const H=Number($),D=Number.isFinite(H)?H:0;M.textContent=String(D),D>0?M.classList.remove("hidden"):M.classList.add("hidden")},w=async()=>{if(!ue.isAuthenticated()){o={count:0},g(0);return}if((typeof ue.getRole=="function"?ue.getRole():"member")!=="member"){o={count:0},g(0);return}return l||(l=(async()=>{try{const M=await Uh(),H=Number((M==null?void 0:M.itemCount)??0);o={count:Number.isFinite(H)?H:0},g(o.count)}catch(M){console.warn("[App] Failed syncing cart summary",M)}finally{l=null}})(),l)},p=()=>{if(!e)return;const $=ue.isAuthenticated(),M=typeof ue.getRole=="function"?ue.getRole():"member";(!$||M!=="member")&&(o={count:0});const H=c==="dashboard"?"relative z-[90] border-b border-slate-900/60 bg-slate-900 text-white shadow-sm supports-[backdrop-filter]:bg-slate-900/80 lg:hidden":"relative z-[60] border-b border-slate-200 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/80";e.className=H;const D=pf({isAuthenticated:$,role:M}),R=typeof ue.getUserName=="function"?ue.getUserName():void 0;e.innerHTML=Yv({menus:D,isAuthenticated:$,cartCount:o.count??0,userName:R,layout:c}),g(o.count??0),$&&M==="member"&&w()},v=()=>{if(!n)return;const $=(f==null?void 0:f.path)??window.location.pathname;if(c==="full"||["/login","/register","/register/kga","/register/kwarda","/register/mitra","/register/anggota","/forgot-password","/reset-password","/verify-email","/waiting-approval"].some(Y=>$===Y||$.startsWith(`${Y}/`))){n.innerHTML="";return}const H=typeof ue.getRole=="function"?ue.getRole():"member",D=qh(H),R=$;n.innerHTML=Bv({items:D,activePath:R})},b=$=>{if(!r)return;const M=typeof ue.getRole=="function"?ue.getRole():"member",H=jh(M),D=typeof ue.getUserName=="function"?ue.getUserName():void 0;r.innerHTML=Zv({items:H,activePath:($==null?void 0:$.path)??window.location.pathname,user:{name:D,roleLabel:d[M]??"Dashboard"},quickLinks:[{label:"Beranda",path:"/",icon:"ri-home-6-line"},{label:"Logout",path:"/logout",icon:"ri-logout-circle-line",action:"logout-now"}]})},A=()=>{r&&(r.dataset.sidebarState="closed",r.classList.add("-translate-x-full"),r.classList.remove("translate-x-0"),r.classList.add("hidden"),s==null||s.classList.add("hidden"))},L=($,M)=>{c=$,f=M,$==="dashboard"?(t.innerHTML=uw(),t.querySelector("[data-app-shell]"),e=t.querySelector('[data-slot="topbar"]'),a=t.querySelector('[data-slot="page"]'),r=t.querySelector('[data-slot="sidebar"]'),t.querySelector('[data-slot="content"]'),n=t.querySelector('[data-slot="bottom-nav"]'),s=t.querySelector("[data-sidebar-backdrop]"),p(),v(),b(M),A()):$==="full"?(t.innerHTML=pw(),t.querySelector("[data-app-shell]"),a=t.querySelector('[data-slot="page"]'),e=null,r=null,n=t.querySelector('[data-slot="bottom-nav"]'),s=null,p(),v(),A()):(t.innerHTML=df(),t.querySelector("[data-app-shell]"),e=t.querySelector('[data-slot="topbar"]'),a=t.querySelector('[data-slot="page"]'),t.querySelector('[data-slot="content"]'),n=t.querySelector('[data-slot="bottom-nav"]'),s=t.querySelector("[data-sidebar-backdrop]"),r=null,p(),v(),A()),xd(t),of(r,s)},_=()=>{ue.isAuthenticated()?w():(o={count:0},g(0)),c==="dashboard"&&b(f),p(),v()},S=new Ph({routes:Fv,onRouteChange:async($,M)=>{L((M==null?void 0:M.layout)??"default",M),a=t.querySelector('[data-slot="page"]'),document.title=(M==null?void 0:M.title)??"Gerakin",a.dataset.route=(M==null?void 0:M.path)??"",a.innerHTML=$.html,typeof $.afterRender=="function"&&await $.afterRender({navigate:(H,D)=>S.navigate(H,D),auth:ue,params:(M==null?void 0:M.params)??{},searchParams:(M==null?void 0:M.searchParams)??new URLSearchParams,url:M==null?void 0:M.url}),window.scrollTo(0,0)}});L("default",f);const k=ue.subscribe(_);vf(t),xd(t),of(),S.init(),window.addEventListener("beforeunload",()=>{k()})}document.addEventListener("DOMContentLoaded",()=>{fw()});export{jt as _};

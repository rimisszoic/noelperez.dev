// scroll reveal + mobile menu + simple interactions
document.addEventListener('DOMContentLoaded', () => {
    const reveals=document.querySelectorAll('.fade-up, .card, .flip-card, .post-card, .preview-card');
    const obs=new IntersectionObserver((entries) => {
        entries.forEach(entrie => {
            if(entrie.isIntersecting){
                entrie.target.classList.add('inview');
                obs.unobserve(entrie.target);
            }
        });
    },{threshold: 0.18});
    reveals.forEach(reveal => obs.observe(reveal));
    
    // cursor dot solo en zonas
    const cursor=document.createElement('div');
    cursor.classList.add("cursor-dot");
    document.body.appendChild(cursor);

    let cursorActive=false;

    document.querySelectorAll(".cursor-zone").forEach(zone => {
        zone.addEventListener("mouseover", () => {
            cursor.style.display="block !important";      // mostrar dot
            cursorActive=true;
            console.log("Entrando en zona"); // debug

        });
        zone.addEventListener("mouseout", () => {
            cursor.style.display="none !important";       // ocultar dot
            cursorActive=false;
            console.log("Saliendo en zona"); // debug
        });
    });

    document.addEventListener("mousemove", (e) => {
        if(cursorActive) {
            console.log("move", e.clientX, e.clientY); // debug
            cursor.style.left=`${e.clientX}px`;
            cursor.style.top=`${e.clientY}px`;
        }
    });
    
    // mobile nav
    const toggle=document.querySelector('.mobile-toggle');
    const nav=document.querySelector('.main-nav');
    if(toggle&&nav){
        toggle.addEventListener('click', () => {
            nav.style.display=nav.style.display==='flex'?'none':'flex';
            nav.style.flexDirection='column';
            nav.style.position='absolute';
            nav.style.right='20px';
            nav.style.top='64px';
            nav.style.background='rgba(7,10,16,0.9)';
            nav.style.borderRadius='10px';
        });
    }
});
/* ===============================
   VIDEO SOURCES
================================*/

const VIDEOS = [
    {src:"videos/video1.mp4", title:"Cinematic Reel", tag:"cinematic"},
    {src:"videos/video2.mp4", title:"Instagram Reel", tag:"reel"},
    {src:"videos/video3.mp4", title:"Photography Edit", tag:"social"},
    {src:"videos/video4.mp4", title:"Cinematic Cut", tag:"cinematic"},
    {src:"videos/video5.mp4", title:"Template Reel", tag:"reel"},
    {src:"videos/video6.mp4", title:"Social Edit", tag:"social"},
    {src:"videos/video7.mp4", title:"Creative Reel", tag:"reel"},
    {src:"videos/video8.mp4", title:"Cinematic Edit", tag:"cinematic"},
];


/* ===============================
   RENDER VIDEO GRID
================================*/

function renderGrid(filter="all"){

    const grid = document.getElementById("workGrid");

    const filtered = filter === "all"
        ? VIDEOS
        : VIDEOS.filter(v => v.tag === filter);

    grid.innerHTML = filtered.map((video,i)=>`

        <div class="work-item"
             data-src="${video.src}"
             data-title="${video.title}"
             data-tag="${video.tag}"
             style="transition-delay:${i*80}ms">

            <video class="wi-thumb"
                   src="${video.src}"
                   muted
                   loop
                   playsinline
                   preload="metadata">
            </video>

            <div class="wi-overlay">
                <div class="wi-title">${video.title}</div>
                <div class="wi-tag">${video.tag}</div>
            </div>

            <div class="wi-play">▶</div>

        </div>

    `).join("");


    /* Hover Preview */

    grid.querySelectorAll(".work-item").forEach(item=>{

        const video = item.querySelector(".wi-thumb");

        item.addEventListener("mouseenter",()=>{
            video.play().catch(()=>{});
        });

        item.addEventListener("mouseleave",()=>{
            video.pause();
            video.currentTime = 0;
        });

        item.addEventListener("click",()=>{
            openLightbox(
                item.dataset.src,
                item.dataset.title,
                item.dataset.tag
            );
        });

    });


    /* Scroll Reveal */

    const observer = new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },{threshold:0.05});

    grid.querySelectorAll(".work-item").forEach(el=>{
        observer.observe(el);
    });

}


/* ===============================
   LIGHTBOX PLAYER
================================*/

function openLightbox(src,title,tag){

    const lightbox = document.getElementById("lightbox");
    const video    = document.getElementById("lbVideo");

    video.src = src;
    video.load();
    video.play().catch(()=>{});

    document.getElementById("lbTitle").textContent = title;
    document.getElementById("lbTag").textContent   = tag;

    lightbox.classList.add("open");
    document.body.style.overflow="hidden";

}


function closeLightbox(){

    const lightbox = document.getElementById("lightbox");
    const video    = document.getElementById("lbVideo");

    lightbox.classList.remove("open");

    video.pause();
    video.src="";

    document.body.style.overflow="";

}


document.getElementById("lbClose").addEventListener("click",closeLightbox);
document.getElementById("lbBackdrop").addEventListener("click",closeLightbox);

document.addEventListener("keydown",e=>{
    if(e.key==="Escape") closeLightbox();
});


/* ===============================
   FILTER BUTTONS
================================*/

document.querySelectorAll(".filter-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        document.querySelectorAll(".filter-btn")
        .forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        renderGrid(btn.dataset.filter);

    });

});


/* ===============================
   INIT
================================*/

renderGrid("all");
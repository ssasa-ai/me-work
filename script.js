// 滚动观察：区块渐入 + 技能条动画
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("active");
            // 触发进度条填充动画
            entry.target.querySelectorAll(".skill-fill").forEach(bar => {
                const w = bar.dataset.width;
                bar.style.width = w + "%";
            })
        }
    })
}, { threshold: 0.12 });

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

const tabloAdatok = [
    { 
        nev: "Mátészalkai Szakképzési Centrum Gépészeti Technikum és Kollégium", 
        osztaly: "12.D", 
        kep: "Tablo.jpg"
    },
    { 
        nev: "Mátészalkai Szakképzési Centrum Gépészeti Technikum és Kollégium", 
        osztaly: "12.A", 
        kep: "Tablo2.jpg"
    },
    { 
        nev: "Mátészalkai Szakképzési Centrum Gépészeti Technikum és Kollégium", 
        osztaly: "12.A", 
        kep: "Tablo3.jpg"
    },
    ];

    function renderTablok(szuroSzoveg = "") {
        const container = document.getElementById("tabloContainer");
        container.innerHTML = "";
            
        const szovegKicsi = szuroSzoveg.toLowerCase().trim();
        let szurtTablok = tabloAdatok;
            
        if (szovegKicsi !== "") {
            szurtTablok = tabloAdatok.filter(tablo => 
                tablo.nev.toLowerCase().includes(szovegKicsi) || 
                tablo.osztaly.toLowerCase().includes(szovegKicsi)
            );
        }
            
            
        szurtTablok.forEach(tablo => {
            const kartya = document.createElement("div");
            kartya.className = "tablo-kartya";
            kartya.innerHTML = `
                <img src="${tablo.kep}" alt="${tablo.nev}" loading="lazy" onerror="this.src='https://picsum.photos/id/404/400/300'">
                <div class="tablo-info">
                    <div class="tablo-nev">${tablo.nev}</div>
                    <div class="tablo-osztaly">${tablo.osztaly}</div>
                </div>
            `;
            kartya.addEventListener("click", () => {
                const lightbox = document.getElementById("lightbox");
                const lightboxImg = document.getElementById("lightboxImg");
                lightboxImg.src = tablo.kep;
                lightbox.classList.add("active");
            });
            container.appendChild(kartya);
        });
        }
        
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const resetBtn = document.getElementById("resetBtn");
        
    function handleSearch() {
        renderTablok(searchInput.value);
    }
        
    searchBtn.addEventListener("click", handleSearch);
    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        renderTablok("");
    });
        
    searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    });
        
    const lightbox = document.getElementById("lightbox");
    lightbox.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
        
    renderTablok("");
document.addEventListener('DOMContentLoaded', () => {
    const folderContainer = document.querySelector('.folder-scroll-container');
    const galleryContainer = document.querySelector('.image-grid');
    let currentFolder = null;

    fetch('folders.json')
        .then(response => response.json())
        .then(folders => {
            renderFolders(folders);
            if (folders.length > 0) {
                currentFolder = folders[0];
                renderGallery(folders[0]);
            }
        });

    function renderFolders(folders) {
        folderContainer.innerHTML = '';
        
        folders.forEach(folder => {
            const folderEl = document.createElement('div');
            folderEl.className = 'folder';

            folderEl.innerHTML = `
                <div class="folder-icon-container">
                    <i class="fa-solid fa-folder folder-icon"></i>
                </div>
                <div class="folder-details">
                    <p class="folder-name">${folder.name}</p>
                </div>
                <div class="folder-count">${folder.images.length}</div>
            `;
            
            folderContainer.appendChild(folderEl);

            folderEl.onclick = () => {
                document.querySelectorAll('.folder').forEach(el => el.classList.remove('active'));
                folderEl.classList.add('active');
                currentFolder = folder;
                renderGallery(folder);
            };
        });

        const firstFolder = folderContainer.querySelector('.folder');
        if (firstFolder) {
            firstFolder.classList.add('active');
        }

        setupModal();
    }

    function setupModal() {
        const modal = document.querySelector('.modal');
        const closeButton = document.querySelector('.close-button');
        
        if (closeButton) {
            closeButton.onclick = () => {
                modal.classList.remove('show');
            };
        }

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    function renderGallery(folder) {
        galleryContainer.innerHTML = '';
        
        const isMobile = window.innerWidth <= 480;
        
        const shuffledImages = [...folder.images].sort(() => Math.random() - 0.5);
        
        shuffledImages.forEach((img, index) => {
            const item = document.createElement('div');
            const imageSrc = img.src || 'assets/cubester1.png';

            item.className = 'image-card';
            item.style.backgroundColor = 'white';
            item.style.overflow = 'hidden';
            item.style.position = 'relative';
            
            if (isMobile) {
                item.style.flex = '1 1 100%';
                item.style.maxWidth = '100%';
                item.style.width = '100%';
            } else {
                const randomChoice = Math.random();
                let width;
                
                if (randomChoice < 0.3) {
                    width = 3;
                } else if (randomChoice < 0.7) {
                    width = 2;
                } else if (randomChoice < 0.9) {
                    width = 1.5;
                } else {
                    width = 1;
                }
                
                item.style.flex = `1 1 calc(${100 / width}% - 20px)`;
                item.style.maxWidth = 'none';
                item.style.width = '';
            }

            const imgEl = document.createElement('img');
            imgEl.src = imageSrc;
            imgEl.style.position = 'absolute';
            imgEl.style.top = '0';
            imgEl.style.left = '0';
            imgEl.style.width = '100%';
            imgEl.style.height = '100%';
            imgEl.style.objectFit = 'contain';
            imgEl.style.transform = 'scale(1.02)';
            item.appendChild(imgEl);

            item.style.animationDelay = `${index * 0.05}s`;

            const title = document.createElement('div');
            title.textContent = img.title || `${folder.name} Image ${index + 1}`;
            title.style.position = 'absolute';
            title.style.bottom = '8px';
            title.style.left = '0';
            title.style.right = '0';
            title.style.textAlign = 'center';
            title.style.fontFamily = "'Nunito', sans-serif";
            title.style.fontSize = '12px';
            title.style.lineHeight = '16px';
            title.style.fontWeight = '800';
            title.style.textTransform = 'uppercase';
            title.style.color = 'rgb(92, 255, 182)';
            title.style.textShadow = 'rgb(23, 5, 87) 2px 0px 0px, rgb(23, 5, 87) 1.89px 0.65px 0px, rgb(23, 5, 87) 1.57px 1.24px 0px, rgb(23, 5, 87) 1.08px 1.68px 0px, rgb(23, 5, 87) 0.47px 1.94px 0px, rgb(23, 5, 87) -0.19px 1.99px 0px, rgb(23, 5, 87) -0.83px 1.82px 0px, rgb(23, 5, 87) -1.38px 1.45px 0px, rgb(23, 5, 87) -1.78px 0.91px 0px, rgb(23, 5, 87) -1.98px 0.28px 0px, rgb(23, 5, 87) -1.96px -0.38px 0px, rgb(23, 5, 87) -1.73px -1px 0px, rgb(23, 5, 87) -1.31px -1.51px 0px, rgb(23, 5, 87) -0.74px -1.86px 0px, rgb(23, 5, 87) -0.09px -2px 0px, rgb(23, 5, 87) 0.57px -1.92px 0px, rgb(23, 5, 87) 1.16px -1.63px 0px, rgb(23, 5, 87) 1.63px -1.16px 0px, rgb(23, 5, 87) 1.92px -0.56px 0px';
            title.style.zIndex = '2';
            item.appendChild(title);

            item.onclick = () => {
                showImageModal(imageSrc, title.textContent);
            };

            galleryContainer.appendChild(item);
        });
    }

    function showImageModal(imageSrc, titleText) {
        const modal = document.querySelector('.modal');
        const modalImg = document.getElementById('img-in-modal');
        
        if (modal && modalImg) {
            modal.classList.add('show');
            modalImg.innerHTML = '';
            
            const imgContainer = document.createElement('div');
            imgContainer.style.position = 'relative';
            imgContainer.style.width = '100%';
            imgContainer.style.height = 'calc(100% - 30px)';
            imgContainer.style.display = 'flex';
            imgContainer.style.justifyContent = 'center';
            imgContainer.style.alignItems = 'center';
            
            const bigImg = document.createElement('img');
            bigImg.src = imageSrc;
            bigImg.style.width = '100%';
            bigImg.style.height = '100%';
            bigImg.style.objectFit = 'contain';
            bigImg.style.transform = 'scale(1.02)';
            imgContainer.appendChild(bigImg);
            
            const modalTitle = document.createElement('div');
            modalTitle.textContent = titleText;
            modalTitle.style.position = 'absolute';
            modalTitle.style.bottom = '8px';
            modalTitle.style.left = '0';
            modalTitle.style.right = '0';
            modalTitle.style.textAlign = 'center';
            modalTitle.style.fontFamily = "'Nunito', sans-serif";
            modalTitle.style.fontSize = '16px';
            modalTitle.style.lineHeight = '20px';
            modalTitle.style.fontWeight = '800';
            modalTitle.style.textTransform = 'uppercase';
            modalTitle.style.color = 'rgb(92, 255, 182)';
            modalTitle.style.textShadow = 'rgb(23, 5, 87) 2px 0px 0px, rgb(23, 5, 87) 1.89px 0.65px 0px, rgb(23, 5, 87) 1.57px 1.24px 0px, rgb(23, 5, 87) 1.08px 1.68px 0px, rgb(23, 5, 87) 0.47px 1.94px 0px, rgb(23, 5, 87) -0.19px 1.99px 0px, rgb(23, 5, 87) -0.83px 1.82px 0px, rgb(23, 5, 87) -1.38px 1.45px 0px, rgb(23, 5, 87) -1.78px 0.91px 0px, rgb(23, 5, 87) -1.98px 0.28px 0px, rgb(23, 5, 87) -1.96px -0.38px 0px, rgb(23, 5, 87) -1.73px -1px 0px, rgb(23, 5, 87) -1.31px -1.51px 0px, rgb(23, 5, 87) -0.74px -1.86px 0px, rgb(23, 5, 87) -0.09px -2px 0px, rgb(23, 5, 87) 0.57px -1.92px 0px, rgb(23, 5, 87) 1.16px -1.63px 0px, rgb(23, 5, 87) 1.63px -1.16px 0px, rgb(23, 5, 87) 1.92px -0.56px 0px';
            modalTitle.style.zIndex = '2';
            
            modalImg.appendChild(imgContainer);
            modalImg.appendChild(modalTitle);
        }
    }

    window.addEventListener('resize', () => {
        if (currentFolder) {
            renderGallery(currentFolder);
        }
    });
});
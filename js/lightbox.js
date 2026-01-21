

class Lightbox {
  constructor() {
    this.currentIndex = 0;
    this.images = [];
    this.overlay = null;
    this.init();
  }

 
  init() {
  
    this.createOverlay();
 
    const galleryLinks = document.querySelectorAll('#gallery a');
    
 
    galleryLinks.forEach((link, index) => {
      const img = link.querySelector('img');
      this.images.push({
        src: link.href, 
        thumbnail: img.src,
        caption: link.getAttribute('data-caption') || '',
        title: link.getAttribute('title') || img.getAttribute('alt') || ''
      });
      
      
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        link.classList.add('flipping');
        
        
        setTimeout(() => {
          this.open(index);
          
          setTimeout(() => {
            link.classList.remove('flipping');
          }, 600);
        }, 300);
      });
    });

    
    document.addEventListener('keydown', (e) => {
      if (!this.overlay.classList.contains('active')) return;
      
      switch(e.key) {
        case 'Escape':
          this.close();
          break;
        
      }
    });
  }

  
  createOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
      <div class="lightbox-content">
        <img src="" alt="" class="lightbox-image">
        <div class="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    this.overlay = overlay;

    
    overlay.querySelector('.lightbox-close').addEventListener('click', () => this.close());
    
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.close();
      }
    });
  }

  /**
   * Open the lightbox with a specific image
   * @param {number} index - Index of the image to display
   */
  open(index) {
    this.currentIndex = index;
    this.updateImage();
    this.overlay.classList.add('active');
    
    document.body.style.overflow = 'hidden';
  }

  
  close() {
    this.overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

 
  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.updateImage();
  }

  
  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this.updateImage();
  }

  
  updateImage() {
    const image = this.images[this.currentIndex];
    const imgElement = this.overlay.querySelector('.lightbox-image');
    const captionElement = this.overlay.querySelector('.lightbox-caption');
    
    imgElement.src = image.src;
    imgElement.alt = image.title;
    
    
    captionElement.innerHTML = '';
    if (image.caption) {
      const titleElement = document.createElement('strong');
      titleElement.textContent = image.title;
      captionElement.appendChild(titleElement);
      captionElement.appendChild(document.createElement('br'));
      captionElement.appendChild(document.createTextNode(image.caption));
    } else {
      captionElement.textContent = image.title;
    }
  }
}


document.addEventListener('DOMContentLoaded', () => {
  const music = document.getElementById('bgMusic');
  
 
  const playMusic = () => {
    music.play().catch(err => console.log('Audio autoplay blocked:', err));
    document.removeEventListener('click', playMusic);
    document.removeEventListener('keydown', playMusic);
  };
  
  document.addEventListener('click', playMusic);
  document.addEventListener('keydown', playMusic);
  
  new Lightbox();
});

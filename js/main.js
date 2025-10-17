// ==========================================
// スムーススクロール機能
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '#!') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('#header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // モバイルメニューを閉じる
            closeMobileMenu();
        }
    });
});

// ==========================================
// ハンバーガーメニュー
// ==========================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

function closeMobileMenu() {
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        hamburger?.classList.remove('active');
    }
}

function toggleMobileMenu() {
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        hamburger?.classList.toggle('active');
    }
}

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileMenu();
    });

    // メニュー外をクリックしたら閉じる
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // モバイルメニュー内のクリックは伝播を止める
    mobileMenu.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            closeMobileMenu();
        }
    });
}

// ==========================================
// ヘッダーのスクロール効果
// ==========================================
const header = document.getElementById('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header?.classList.add('shadow-xl');
    } else {
        header?.classList.remove('shadow-xl');
    }
    
    lastScrollTop = scrollTop;
});

// ==========================================
// Intersection Observer - スクロールアニメーション
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.style.opacity = '1';
            // 一度表示されたら監視を解除（パフォーマンス向上）
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// アニメーション対象の要素を設定
document.addEventListener('DOMContentLoaded', () => {
    // カード要素にアニメーションを適用
    const animatedElements = document.querySelectorAll('.card-hover, .group');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.1}s`;
        fadeInObserver.observe(el);
    });
});

// ==========================================
// 現在のセクションをハイライト（ナビゲーション）
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavigation() {
    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('text-primary-500', 'font-bold');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('text-primary-500', 'font-bold');
                }
            });
        }
    });
}

// スクロール時のパフォーマンス最適化（throttle）
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            highlightNavigation();
            ticking = false;
        });
        ticking = true;
    }
});

// ==========================================
// パララックス効果（ヒーローセクション）
// ==========================================
const heroSection = document.querySelector('#home');
if (heroSection) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = heroSection.querySelectorAll('.container > div');
        
        parallaxElements.forEach(el => {
            const speed = 0.5;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ==========================================
// 数字カウントアップアニメーション
// ==========================================
function animateCountUp(element, target, unit, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.innerHTML = `${Math.floor(current)}<span class="text-2xl font-medium">${unit}</span>`;
    }, 16);
}

// 設備の数字にカウントアップアニメーションを適用
const countUpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            if (!element.classList.contains('counted')) {
                const targetNumber = parseInt(element.dataset.target);
                const unit = element.dataset.unit;
                
                if (!isNaN(targetNumber)) {
                    element.classList.add('counted');
                    animateCountUp(element, targetNumber, unit, 1500);
                    countUpObserver.unobserve(element);
                }
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const numberElements = document.querySelectorAll('#facilities .text-5xl');
    numberElements.forEach(el => {
        // 数字部分のみを取得
        const numberMatch = el.textContent.match(/\d+/);
        if (numberMatch) {
            const number = parseInt(numberMatch[0]);
            const span = el.querySelector('span');
            const unit = span ? span.textContent : '';
            
            // データ属性に保存
            el.dataset.target = number;
            el.dataset.unit = unit;
            
            // 初期表示を0に設定
            el.innerHTML = `0<span class="text-2xl font-medium">${unit}</span>`;
            
            // オブザーバーに登録
            countUpObserver.observe(el);
        }
    });
});

// ==========================================
// ページ読み込み時のアニメーション
// ==========================================
window.addEventListener('load', () => {
    document.body.classList.add('opacity-100');
    
    // ヒーローセクションのアニメーション
    const heroContent = document.querySelector('#home .container > div');
    if (heroContent) {
        heroContent.classList.add('animate-fade-in');
    }
});

// ==========================================
// 画像の遅延読み込み（ネイティブサポート）
// ==========================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
} else {
    // フォールバック: Intersection Observerを使用
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// ブラウザの戻る/進むボタン対応
// ==========================================
window.addEventListener('popstate', () => {
    const hash = window.location.hash;
    if (hash) {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
            const headerHeight = document.querySelector('#header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
});

// ==========================================
// マウスホバー時の3D効果（カード）
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card-hover');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});

// ==========================================
// スクロール進捗バー（オプション）
// ==========================================
function updateScrollProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    
    // プログレスバーがある場合は更新
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
}

window.addEventListener('scroll', updateScrollProgress);

// ==========================================
// デバッグ情報（開発用）
// ==========================================
console.log('%c株式会社舘野製作所 コーポレートサイト', 'font-size: 20px; font-weight: bold; color: #1e5a9f;');
console.log('%cTailwind CSS版 - モダンデザイン', 'font-size: 14px; color: #ff6b35;');
console.log('お問い合わせ: tateno-ss@h4.dion.ne.jp');

// パフォーマンス測定
if (window.performance) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`ページ読み込み時間: ${pageLoadTime}ms`);
    });
}

// ==========================================
// エラーハンドリング
// ==========================================
window.addEventListener('error', (e) => {
    console.error('エラーが発生しました:', e.error);
});

// ==========================================
// タッチデバイス対応
// ==========================================
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const difference = touchStartY - touchEndY;
    
    // 必要に応じてスワイプアクションを追加
    if (Math.abs(difference) > swipeThreshold) {
        if (difference > 0) {
            // 上スワイプ
        } else {
            // 下スワイプ
        }
    }
}

// ==========================================
// お問い合わせフォーム送信処理
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // フォームデータを取得
            const formData = new FormData(contactForm);
            const data = {
                company: formData.get('company'),
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone') || '未記入',
                message: formData.get('message')
            };
            
            // 送信ボタンを無効化
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>送信中...';
            
            try {
                // メール本文を作成
                const emailBody = `【お問い合わせ内容】

会社名: ${data.company}
お名前: ${data.name}
メールアドレス: ${data.email}
電話番号: ${data.phone}

お問い合わせ内容:
${data.message}

---
このメールは株式会社舘野製作所のウェブサイトから送信されました。`;
                
                // mailto リンクを使用してメールクライアントを開く
                const mailtoLink = `mailto:tateno-ss@h4.dion.ne.jp?subject=${encodeURIComponent('【ウェブサイト】お問い合わせ')}&body=${encodeURIComponent(emailBody)}`;
                
                // メールクライアントを開く
                window.location.href = mailtoLink;
                
                // 成功メッセージを表示
                showFormMessage('success', 'メールクライアントを起動しました。送信を完了してください。');
                
                // フォームをリセット
                setTimeout(() => {
                    contactForm.reset();
                }, 1000);
                
            } catch (error) {
                console.error('送信エラー:', error);
                showFormMessage('error', '送信に失敗しました。お手数ですが、直接メールまたはお電話でご連絡ください。');
            } finally {
                // 送信ボタンを元に戻す
                setTimeout(() => {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonText;
                }, 2000);
            }
        });
    }
    
    // フォームメッセージを表示する関数
    function showFormMessage(type, message) {
        if (formMessage) {
            formMessage.classList.remove('hidden', 'bg-green-500', 'bg-red-500', 'text-white');
            
            if (type === 'success') {
                formMessage.classList.add('bg-green-500', 'text-white');
            } else {
                formMessage.classList.add('bg-red-500', 'text-white');
            }
            
            formMessage.textContent = message;
            
            // 5秒後に非表示
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        }
    }
});

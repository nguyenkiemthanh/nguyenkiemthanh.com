'use strict';

/**
 * Kịch bản tương tác Editorial Luxury — nguyenkiemthanh.com
 * Thuần DOM/Selector, tối ưu hiệu năng và khả năng truy cập.
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Mobile Navigation Drawer */
const mobileMenuBtn = document.querySelector('[data-mobile-menu-btn]');
const mainNav = document.querySelector('[data-nav]');
const navLinks = document.querySelectorAll('[data-nav-link]');

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 2. Active Nav Link on Scroll + Smooth Scroll Reveal */
const revealElements = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('[data-section]');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.revealDelay || 0);
          setTimeout(function () {
            entry.target.classList.add('is-visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });
} else {
  revealElements.forEach(function (el) {
    el.classList.add('is-visible');
  });
}

if ('IntersectionObserver' in window && sections.length > 0) {
  const navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      });
    },
    { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
  );

  sections.forEach(function (sec) {
    navObserver.observe(sec);
  });
}

/* 3. Cursor-Tracking Spotlight on Bento & Showcase Cards */
if (!prefersReducedMotion) {
  document.querySelectorAll('[data-spotlight]').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x.toFixed(2) + '%');
      card.style.setProperty('--mouse-y', y.toFixed(2) + '%');
    });
  });

  const tiltCard = document.querySelector('[data-tilt-card]');
  if (tiltCard) {
    tiltCard.addEventListener('pointermove', function (e) {
      const rect = tiltCard.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
      tiltCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    tiltCard.addEventListener('pointerleave', function () {
      tiltCard.style.transform = '';
    });
  }
}

/* 4. Bộ lọc Hệ sinh thái Dự án */
const filterButtons = document.querySelectorAll('[data-filter-btn]');
const filterItems = document.querySelectorAll('[data-filter-item]');

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const val = this.dataset.filterValue || 'all';
    filterButtons.forEach(function (b) {
      b.classList.toggle('active', b === btn);
    });
    filterItems.forEach(function (item) {
      const matches = val === 'all' || item.dataset.category === val;
      item.classList.toggle('active', matches);
      if (matches) item.classList.add('is-visible');
    });
  });
});

/* 5. Kho nội dung chi tiết cho Dự án & Bài viết Thân - Tâm - Trí */
const DETAIL_CONTENT = {
  'fanpage-11': {
    badge: 'Hệ sinh thái Cộng đồng • 38–58 tuổi',
    title: 'Hệ thống 11 Fanpage Thân - Tâm - Trí',
    meta: 'Người sáng lập & định hướng nội dung: Nguyễn Kiêm Thành',
    topic: 'Chia sẻ Cộng đồng Thân - Tâm - Trí (38-58 tuổi)',
    html: `
      <p>Hệ thống <strong>11 Fanpage Thân - Tâm - Trí</strong> được xây dựng dành riêng cho cộng đồng người đi làm, quản lý và chủ doanh nghiệp trong độ tuổi <strong>38–58</strong> — lứa tuổi đã đi qua nửa chặng đường sự nghiệp và trân quý những giá trị sâu sắc, thực chất.</p>
      <ul>
        <li><strong>Nhóm trang Dưỡng Thân:</strong> Chia sẻ thói quen vận động vừa sức, dinh dưỡng cân bằng, chăm sóc giấc ngủ và duy trì thể lực dẻo dai trên sân Golf cũng như trong đời sống.</li>
        <li><strong>Nhóm trang Tĩnh Tâm:</strong> Những suy ngẫm lắng đọng giúp hóa giải căng thẳng thương trường, giữ hòa khí gia đình và nuôi dưỡng lòng biết ơn.</li>
        <li><strong>Nhóm trang Khai Trí:</strong> Tinh thần học tập suốt đời, đọc sách tinh hoa và ứng dụng công nghệ mới (xAI) giản dị, dễ hiểu cho người trung niên.</li>
      </ul>
      <p>Mỗi bài viết đều hướng tới sự ngắn gọn, chân thành, không phô trương, giúp người đọc có thêm một điểm tựa tích cực mỗi ngày.</p>
    `
  },
  'gia-pha': {
    badge: 'Di sản Dòng tộc • Truyền thống nhiều thế hệ',
    title: 'Cổng Gia phả Chi II Họ Nguyễn Kiêm',
    meta: 'Lưu giữ cội nguồn • Kết nối con cháu muôn phương',
    topic: 'Kết nối Gia phả Chi II Họ Nguyễn Kiêm',
    html: `
      <p><em>“Cây có gốc mới nở cành xanh ngọn, nước có nguồn mới bể rộng sông sâu.”</em></p>
      <p>Cổng thông tin <strong>Gia phả Chi II Họ Nguyễn Kiêm</strong> là tâm huyết gìn giữ tư liệu lịch sử dòng tộc một cách bài bản, tôn nghiêm và dễ tiếp cận cho cả thế hệ lớn tuổi lẫn con cháu trẻ tuổi sinh sống, làm việc khắp mọi miền.</p>
      <ul>
        <li>Hệ thống hóa phả đồ các đời, tiểu sử công đức tổ tiên và quy ước gia phong dòng họ.</li>
        <li>Cập nhật lịch giỗ chạp, tin tức khuyến học, mừng thọ và các dịp sum họp đại gia đình Chi II Họ Nguyễn Kiêm.</li>
        <li>Bảo toàn dữ liệu độc lập, an toàn, dễ dàng bổ sung qua từng thế hệ kế tiếp.</li>
      </ul>
    `
  },
  'chubb-life': {
    badge: 'Hoạch định Tài chính & Bảo vệ Gia đình',
    title: 'Tư vấn Bảo hiểm Nhân thọ Chubb Life',
    meta: 'Đồng hành minh bạch • Chuẩn mực • Tận tâm',
    topic: 'Tư vấn Bảo hiểm Chubb Life',
    html: `
      <p>Trong vai trò <strong>Tư vấn Bảo hiểm Chubb Life</strong>, anh Nguyễn Kiêm Thành tiếp cận bảo hiểm nhân thọ dưới góc nhìn của một nhà điều hành và một người trụ cột gia đình: thực tế, rõ ràng và đặt sự an toàn dài hạn của khách hàng lên trên hết.</p>
      <ul>
        <li>Phân tích đúng nhu cầu bảo vệ thu nhập của người trụ cột và quỹ dự phòng y tế cho cả gia đình.</li>
        <li>Giải thích minh bạch điều khoản, quyền lợi và lộ trình đóng phí phù hợp với dòng tiền thực tế.</li>
        <li>Đồng hành chăm sóc hợp đồng lâu dài, tận tình hỗ trợ khách hàng trong mọi thủ tục quyền lợi.</li>
      </ul>
    `
  },
  'kien-tao-xai': {
    badge: 'Học tập suốt đời • Tri thức Thời đại số',
    title: 'Học tập & Chia sẻ Kiến Tạo Cuộc Sống xAI',
    meta: 'Kết hợp trải nghiệm từng trải và công nghệ nhân văn',
    topic: 'Chia sẻ Cộng đồng Thân - Tâm - Trí (38-58 tuổi)',
    html: `
      <p>Tham gia học tập và chia sẻ tại cộng đồng <strong>Kiến Tạo Cuộc Sống xAI</strong>, anh Nguyễn Kiêm Thành lan tỏa thông điệp: ở độ tuổi 40–50+, chúng ta không chạy đua công nghệ theo trào lưu, mà biến AI thành người trợ lý điềm đạm phục vụ cuộc sống.</p>
      <ul>
        <li>Ứng dụng AI để hệ thống hóa tri thức quản trị doanh nghiệp, biên tập tài liệu và tối ưu thời gian làm việc.</li>
        <li>Dành phần thời gian tiết kiệm được cho sức khỏe bản thân, gia đình và những kết nối giàu giá trị con người.</li>
      </ul>
    `
  },
  'post-than-khoe': {
    badge: 'Chuyên mục Dưỡng Thân • Độ tuổi 38–58',
    title: 'Dưỡng Thân tuổi 38–58: Kỷ luật vận động vừa sức để đi đường dài',
    meta: 'Chia sẻ từ Nguyễn Kiêm Thành',
    topic: 'Chia sẻ Cộng đồng Thân - Tâm - Trí (38-58 tuổi)',
    html: `
      <p>Bước qua tuổi 38, cơ thể bắt đầu gửi đi những tín hiệu rất thật sau mỗi đêm thức khuya hay những buổi tiếp khách liên miên. Ở chặng đường này, rèn luyện thể chất không còn để chứng tỏ thắng thua, mà để giữ nguồn năng lượng bền bỉ cho 20–30 năm cống hiến tiếp theo.</p>
      <p>Qua trải nghiệm điều hành công việc và gắn bó cùng anh em <strong>CLB Golf Friendship</strong>, ba nguyên tắc giản dị nhưng hiệu quả nhất gồm:</p>
      <ul>
        <li><strong>Đều đặn hơn quyết liệt:</strong> 30 phút đi bộ nhanh, giãn cơ buổi sáng hoặc những vòng Golf điều độ cuối tuần quý giá hơn nhiều so với việc tập quá sức rồi bỏ dở.</li>
        <li><strong>Lắng nghe nhịp thở và cột sống:</strong> Giữ tư thế thẳng, hít thở sâu ngay giữa giờ làm việc giúp khí huyết lưu thông và giảm hẳn mỏi mệt vùng vai gáy.</li>
        <li><strong>Tôn trọng giấc ngủ tự nhiên:</strong> Ngủ đủ và đúng giờ là khoản đầu tư sinh lời cao nhất cho sức khỏe người trung niên.</li>
      </ul>
    `
  },
  'post-tam-an': {
    badge: 'Chuyên mục Tĩnh Tâm • Góc nhìn Điều hành',
    title: 'Giữ Tâm an giữa thương trường: Khoảng lặng sáng suốt của người cầm lái',
    meta: 'Chia sẻ từ Nguyễn Kiêm Thành',
    topic: 'Chia sẻ Cộng đồng Thân - Tâm - Trí (38-58 tuổi)',
    html: `
      <p>Người làm quản lý doanh nghiệp hay gánh vác kinh tế gia đình thường đứng giữa rất nhiều dòng xoáy: biến động thị trường vật liệu, bài toán nhân sự, tiến độ hợp đồng và nỗi lo chu toàn cho cha mẹ già, con cái trưởng thành.</p>
      <p>Khi tâm xao động, quyết định dễ vội vàng. Ngược lại, chỉ cần dành riêng <strong>15 phút tĩnh lặng mỗi sáng sớm</strong> bên tách trà ấm trước khi mở điện thoại, ghi xuống 3 việc thực sự quan trọng nhất trong ngày và giữ chữ Tín làm kim chỉ nam, mọi áp lực đều dần trở nên sáng rõ, nhẹ nhàng hơn.</p>
      <p>Tâm an không phải là cuộc sống không có sóng gió, mà là giữ được tay lái vững vàng và thái độ tử tế ngay giữa sóng gió.</p>
    `
  },
  'post-tri-sang': {
    badge: 'Chuyên mục Khai Trí • Kiến Tạo Cuộc Sống xAI',
    title: 'Khai Trí cùng xAI: Khi vốn sống chín muồi gặp gỡ công nghệ mới',
    meta: 'Chia sẻ từ Nguyễn Kiêm Thành',
    topic: 'Chia sẻ Cộng đồng Thân - Tâm - Trí (38-58 tuổi)',
    html: `
      <p>Không ít anh chị ở tuổi ngoài 40 e ngại rằng trí tuệ nhân tạo (AI) chỉ dành cho giới trẻ công nghệ. Thực tế hoàn toàn ngược lại: AI phát huy giá trị sâu sắc nhất khi được dẫn dắt bởi những người có <strong>vốn sống dày dặn, tư duy thực tế và câu hỏi đúng trọng tâm</strong>.</p>
      <p>Khi thực hành cùng cộng đồng <strong>Kiến Tạo Cuộc Sống xAI</strong>, việc kết hợp kinh nghiệm điều hành doanh nghiệp với các công cụ số giúp chúng ta tóm tắt tài liệu nhanh hơn, chuẩn hóa quy trình gọn gàng hơn và lưu giữ tri thức gia đình, dòng tộc mạch lạc hơn rất nhiều.</p>
    `
  },
  'post-gia-phong': {
    badge: 'Di sản & Gia đình • Tiếp nối Thế hệ',
    title: 'Từ sự nghiệp đến gia phong: Lưu giữ giá trị sống cho thế hệ mai sau',
    meta: 'Chia sẻ từ Nguyễn Kiêm Thành',
    topic: 'Kết nối Gia phả Chi II Họ Nguyễn Kiêm',
    html: `
      <p>Khi đi qua những năm tháng bận rộn nhất của sự nghiệp, câu hỏi lớn dần trong lòng mỗi người là: <em>Chúng ta sẽ để lại điều gì bền vững cho thế hệ tiếp nối?</em></p>
      <p>Bên cạnh những công trình vững chãi hay những hợp đồng bảo hiểm chu toàn bảo vệ tương lai con trẻ, di sản tinh thần vô giá chính là <strong>nếp nhà hiếu đễ, chữ Tín làm người và sự gắn kết dòng tộc</strong>. Đó cũng là lý do cổng Gia phả Chi II Họ Nguyễn Kiêm và ngôi nhà số nguyenkiemthanh.com được chăm chút hôm nay — giản dị, sáng trong và bền bỉ cùng năm tháng.</p>
    `
  }
};

/* 6. Modal Chi tiết & Kết nối */
const modalContainer = document.querySelector('[data-modal-container]');
const overlay = document.querySelector('[data-overlay]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const modalBadge = document.querySelector('[data-modal-badge]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalMeta = document.querySelector('[data-modal-meta]');
const modalBody = document.querySelector('[data-modal-body]');
const modalConnectBtn = document.querySelector('[data-modal-connect-btn]');
const topicHiddenInput = document.querySelector('[data-topic-input]');
const topicSelectBtn = document.querySelector('[data-topic-select]');
const topicValueDisplay = document.querySelector('[data-topic-value]');
const topicOptions = document.querySelectorAll('[data-topic-option]');

const setTopicSelection = function (topicVal, topicLabel) {
  if (topicHiddenInput) topicHiddenInput.value = topicVal;
  if (topicValueDisplay) topicValueDisplay.textContent = topicLabel || ('Chủ đề: ' + topicVal);
  if (topicSelectBtn) {
    topicSelectBtn.classList.remove('active');
    topicSelectBtn.setAttribute('aria-expanded', 'false');
  }
};

if (topicSelectBtn) {
  topicSelectBtn.addEventListener('click', function () {
    const isActive = this.classList.toggle('active');
    this.setAttribute('aria-expanded', String(isActive));
  });
}

topicOptions.forEach(function (optBtn) {
  optBtn.addEventListener('click', function () {
    setTopicSelection(this.dataset.topicOption, this.textContent.trim());
  });
});

let currentModalTopic = '';

const closeDetailModal = function () {
  if (modalContainer) modalContainer.classList.remove('active');
};

const openDetailModal = function (key) {
  const data = DETAIL_CONTENT[key];
  if (!data || !modalContainer) return;

  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title;
  modalMeta.textContent = data.meta;
  modalBody.innerHTML = data.html;
  currentModalTopic = data.topic || '';

  modalContainer.classList.add('active');
};

document.querySelectorAll('[data-detail-trigger]').forEach(function (trigger) {
  trigger.addEventListener('click', function (event) {
    event.preventDefault();
    openDetailModal(this.dataset.detailTrigger);
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDetailModal);
if (overlay) overlay.addEventListener('click', closeDetailModal);

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && modalContainer && modalContainer.classList.contains('active')) {
    closeDetailModal();
  }
});

if (modalConnectBtn) {
  modalConnectBtn.addEventListener('click', function () {
    closeDetailModal();
    const contactSec = document.getElementById('lien-he');
    if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
    if (currentModalTopic) {
      setTopicSelection(currentModalTopic, 'Chủ đề: ' + currentModalTopic);
    }
  });
}

/* 7. Biểu mẫu Liên hệ — Chuẩn tĩnh cho GitHub Pages */
const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');
const formFeedback = document.querySelector('[data-form-feedback]');
const feedbackTitle = document.querySelector('[data-feedback-title]');
const feedbackBody = document.querySelector('[data-feedback-body]');
const mailtoLink = document.querySelector('[data-mailto-link]');
const copyMsgBtn = document.querySelector('[data-copy-msg-btn]');

let latestComposedMessage = '';

const checkFormValidity = function () {
  if (!form || !formBtn) return;
  if (form.checkValidity()) {
    formBtn.removeAttribute('disabled');
  } else {
    formBtn.setAttribute('disabled', '');
  }
};

formInputs.forEach(function (input) {
  input.addEventListener('input', checkFormValidity);
  input.addEventListener('change', checkFormValidity);
});

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) return;

    const fullname = form.elements.fullname.value.trim();
    const contactChannel = form.elements.contact_channel.value.trim();
    const topic = form.elements.topic.value;
    const message = form.elements.message.value.trim();

    const subject = `[nguyenkiemthanh.com] ${topic} — ${fullname}`;
    latestComposedMessage =
      `Kính gửi anh Nguyễn Kiêm Thành,\n\n` +
      `- Người gửi: ${fullname}\n` +
      `- Thông tin liên hệ: ${contactChannel}\n` +
      `- Chủ đề: ${topic}\n\n` +
      `Nội dung trao đổi:\n${message}\n\n` +
      `Trân trọng!`;

    if (mailtoLink) {
      mailtoLink.href =
        `mailto:lienhe@nguyenkiemthanh.com?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(latestComposedMessage)}`;
    }

    if (feedbackTitle && feedbackBody && formFeedback) {
      feedbackTitle.textContent = `Cảm ơn ${fullname}! Nội dung kết nối đã sẵn sàng.`;
      feedbackBody.textContent =
        'Quý anh/chị có thể nhấn nút mở ứng dụng Email bên dưới để gửi trực tiếp tới anh Nguyễn Kiêm Thành, hoặc sao chép lời nhắn để gửi qua Zalo/Facebook.';
      formFeedback.hidden = false;
    }
  });
}

if (copyMsgBtn) {
  copyMsgBtn.addEventListener('click', function () {
    if (!latestComposedMessage || !navigator.clipboard) return;
    navigator.clipboard.writeText(latestComposedMessage).then(function () {
      copyMsgBtn.textContent = 'Đã sao chép lời nhắn!';
      setTimeout(function () {
        copyMsgBtn.textContent = 'Sao chép nội dung lời nhắn';
      }, 2500);
    });
  });
}

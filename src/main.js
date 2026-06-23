import './style.css';

// 在这里直接填写每个作品的内容。想新增作品，就复制一份 { ... } 粘贴到数组里；
// 想删除作品，就把对应的 { ... } 整段删掉（包括后面的逗号）。
const works = [
  {
    id: 1,
    date: '占位日期 1',
    title: '占位作品标题 1',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 1 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 1',
    // 图片地址：可以填网络图片链接，也可以把图片放进 src/assets 文件夹后 import 进来再填变量名
    images: [
      'https://picsum.photos/seed/work-1-0/600/750',
      'https://picsum.photos/seed/work-1-1/600/750',
      'https://picsum.photos/seed/work-1-2/600/750',
    ],
  },
  {
    id: 2,
    date: '占位日期 2',
    title: '占位作品标题 2',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 2 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 2',
    images: [
      'https://picsum.photos/seed/work-2-0/600/750',
      'https://picsum.photos/seed/work-2-1/600/750',
      'https://picsum.photos/seed/work-2-2/600/750',
    ],
  },
  {
    id: 3,
    date: '占位日期 3',
    title: '占位作品标题 3',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 3 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 3',
    images: [
      'https://picsum.photos/seed/work-3-0/600/750',
      'https://picsum.photos/seed/work-3-1/600/750',
      'https://picsum.photos/seed/work-3-2/600/750',
    ],
  },
  {
    id: 4,
    date: '占位日期 4',
    title: '占位作品标题 4',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 4 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 4',
    images: [
      'https://picsum.photos/seed/work-4-0/600/750',
      'https://picsum.photos/seed/work-4-1/600/750',
      'https://picsum.photos/seed/work-4-2/600/750',
    ],
  },
  {
    id: 5,
    date: '占位日期 5',
    title: '占位作品标题 5',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 5 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 5',
    images: [
      'https://picsum.photos/seed/work-5-0/600/750',
      'https://picsum.photos/seed/work-5-1/600/750',
      'https://picsum.photos/seed/work-5-2/600/750',
    ],
  },
  {
    id: 6,
    date: '占位日期 6',
    title: '占位作品标题 6',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 6 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 6',
    images: [
      'https://picsum.photos/seed/work-6-0/600/750',
      'https://picsum.photos/seed/work-6-1/600/750',
      'https://picsum.photos/seed/work-6-2/600/750',
    ],
  },
  {
    id: 7,
    date: '占位日期 7',
    title: '占位作品标题 7',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 7 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 7',
    images: [
      'https://picsum.photos/seed/work-7-0/600/750',
      'https://picsum.photos/seed/work-7-1/600/750',
      'https://picsum.photos/seed/work-7-2/600/750',
    ],
  },
  {
    id: 8,
    date: '占位日期 8',
    title: '占位作品标题 8',
    tags: ['占位标签A', '占位标签B'],
    lead: '这里是占位作品 8 的详细描述文字，介绍这件作品的视觉语境、风格特点和创作背景，等内容确定后整段替换。',
    creator: '占位创作者 8',
    images: [
      'https://picsum.photos/seed/work-8-0/600/750',
      'https://picsum.photos/seed/work-8-1/600/750',
      'https://picsum.photos/seed/work-8-2/600/750',
    ],
  },
];

document.getElementById('year').textContent = new Date().getFullYear();

const grid = document.getElementById('works-grid');
grid.innerHTML = works
  .map(
    (w) => `
    <div class="work-card" data-id="${w.id}">
      <div class="work-image-stack">
        ${w.images
          .map(
            (src, idx) =>
              `<img src="${src}" alt="" class="${idx === 0 ? 'active' : ''}" style="--r:${(idx - 1) * 6}deg" />`
          )
          .join('')}
      </div>
      <div class="work-date">${w.date}</div>
      <div class="work-title">${w.title}</div>
      <div class="work-tags">${w.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    </div>
  `
  )
  .join('');

// rotate through each card's image stack like a shuffling photo deck
grid.querySelectorAll('.work-image-stack').forEach((stack) => {
  const imgs = Array.from(stack.children);
  if (imgs.length < 2) return;
  let current = 0;
  setInterval(() => {
    imgs[current].classList.remove('active');
    current = (current + 1) % imgs.length;
    imgs[current].classList.add('active');
  }, 2200 + Math.random() * 800);
});

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');

function openModal(id) {
  const w = works.find((x) => x.id === Number(id));
  if (!w) return;
  modalContent.innerHTML = `
    <div class="modal-meta">${w.date} · ${w.tags.join(' / ')}</div>
    <div class="modal-title">${w.title}</div>
    <p class="modal-lead">${w.lead}</p>
    <div class="modal-creator">创作者：${w.creator}</div>
  `;
  modal.classList.add('open');
}

function closeModal() {
  modal.classList.remove('open');
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('.work-card');
  if (card) openModal(card.dataset.id);
});

modal.querySelectorAll('[data-close]').forEach((el) =>
  el.addEventListener('click', closeModal)
);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// simple scroll-based parallax, mirrors the original site's data-parallax
const bg = document.querySelector('[data-parallax]');
const slow = document.querySelector('[data-parallax-slow]');

function onScroll() {
  const y = window.scrollY;
  if (bg) bg.style.transform = `translateY(${y * 0.25}px)`;
  if (slow) slow.style.transform = `translateY(${y * 0.1}px)`;
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

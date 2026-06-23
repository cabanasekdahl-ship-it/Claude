import './style.css';

// 在这里直接填写每个作品的内容。想新增作品，就复制一份 { ... } 粘贴到数组里；
// 想删除作品，就把对应的 { ... } 整段删掉（包括后面的逗号）。
const works = [
  {
    id: 1,
    date: '2025.9.20',
    title: '万象城',
    tags: ['书城', 'ins','五四广场'],
    lead: '这个小常璐好雅哈哈哈哈哈，怎么这么好呢，在记录你的同时你也在记录着我嘿嘿嘿',
    creator: '幸运の小韩',
    // 图片地址：可以填网络图片链接，也可以把图片放进 src/assets 文件夹后 import 进来再填变量名
    images: [
      'https://picsum.photos/seed/work-1-0/600/750',
      'https://picsum.photos/seed/work-1-1/600/750',
      'https://picsum.photos/seed/work-1-2/600/750',
    ],
  },
  {
    id: 2,
    date: '2025.10.18',
    title: '金茂湾',
    tags: ['日落', '海风吹啊吹'],
    lead: '风巨大，世纪晚霞火烧云烧的也不烈，但超级开心哈哈哈哈。',
    creator: '小韩小韩',
    images: [
      'https://picsum.photos/seed/work-2-0/600/750',
      'https://picsum.photos/seed/work-2-1/600/750',
      'https://picsum.photos/seed/work-2-2/600/750',
    ],
  },
  {
    id: 3,
    date: '2025.11.1',
    title: '浮山森林公园 3',
    tags: ['绿油油', '回归自然'],
    lead: '小韩，常璐，DJの三人行，浮山忒大了根本逛不完',
    creator: '快乐の小韩',
    images: [
      'https://picsum.photos/seed/work-3-0/600/750',
      'https://picsum.photos/seed/work-3-1/600/750',
      'https://picsum.photos/seed/work-3-2/600/750',
    ],
  },
  {
    id: 4,
    date: '2025.11.7',
    title: '八大关',
    tags: ['秋雨', '淀粉肠'],
    lead: '没赶上蓝调时刻，也是非常浪漫哈哈哈哈',
    creator: '躲雨の小韩',
    images: [
      'https://picsum.photos/seed/work-4-0/600/750',
      'https://picsum.photos/seed/work-4-1/600/750',
      'https://picsum.photos/seed/work-4-2/600/750',
    ],
  },
  {
    id: 5,
    date: '2026.5.8',
    title: '雕塑园',
    tags: ['海浪', '链接' ,'鼓励'],
    lead: 'OMG，这天的我在亲爱的老常璐鼓励下给三个陌生人分享了照片涅，美哉美哉',
    creator: '社牛の小韩',
    images: [
      'https://picsum.photos/seed/work-5-0/600/750',
      'https://picsum.photos/seed/work-5-1/600/750',
      'https://picsum.photos/seed/work-5-2/600/750',
    ],
  },
  {
    id: 6,
    date: '2026.5.25',
    title: '海琴广场遛弯',
    tags: ['跷跷板', '散步'],
    lead: '遛弯消食，跷跷板，跟不上的广场舞，平淡的日子里溢出的幸福',
    creator: '快乐の小韩',
    images: [
      'https://picsum.photos/seed/work-6-0/600/750',
      'https://picsum.photos/seed/work-6-1/600/750',
      'https://picsum.photos/seed/work-6-2/600/750',
    ],
  },
  {
    id: 7,
    date: '2026.6.16',
    title: '小麦岛',
    tags: ['日落', '海浪', '玛雅堆'],
    lead: '吹海风，看日落，下一次带两瓶饮料干杯哈哈哈哈',
    creator: '幸福小韩 ',
    images: [
      'https://picsum.photos/seed/work-7-0/600/750',
      'https://picsum.photos/seed/work-7-1/600/750',
      'https://picsum.photos/seed/work-7-2/600/750',
    ],
  },
  {
    id: 8,
    date: '2026.6.20',
    title: '咱加咖啡馆',
    tags: ['PPT干活', '公交', '散步'],
    lead: ' 幸福降临在掌心，在你身边好安心啊啊啊',
    creator: '燃尽の小韩',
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

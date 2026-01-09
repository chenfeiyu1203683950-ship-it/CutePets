const cat1 = "/pets/cat1.jpg";
const cat2 = "/pets/cat2.jpg";
const cat3 = "/pets/cat3.jpg";
const cat4 = "/pets/cat4.jpg";
const gou1 = "/pets/gou1.jpg";
const gou2 = "/pets/gou2.jpg";
const gou3 = "/pets/gou3.jpg";
const gou4 = "/pets/gou4.jpg";
const gou5 = "/pets/gou5.jpg";
const gou6 = "/pets/gou6.jpg";
const gou7 = "/pets/gou7.jpg";
const gou8 = "/pets/gou8.jpg";
const gou9 = "/pets/gou9.jpg";
const gou10 = "/pets/gou10.jpg";
const niao1 = "/pets/niao1.jpg";
const niao2 = "/pets/niao2.jpg";
const niao3 = "/pets/niao3.jpg";
const niao4 = "/pets/niao4.jpg";
const niao5 = "/pets/niao5.jpg";
const niao6 = "/pets/niao6.jpg";
const niao7 = "/pets/niao7.jpg";
const niao8 = "/pets/niao8.jpg";
const niao9 = "/pets/niao9.jpg";
const she1 = "/pets/she1.jpg";
const she2 = "/pets/she2.jpg";
const she3 = "/pets/she3.jpg";
const she4 = "/pets/she4.jpg";
const she5 = "/pets/she5.jpg";
const she6 = "/pets/she6.jpg";
const xiyi1 = "/pets/xiyi1.jpg";
const xiyi2 = "/pets/xiyi2.jpg";
const xiyi3 = "/pets/xiyi3.jpg";
const xiyi4 = "/pets/xiyi4.jpg";
const xiyi5 = "/pets/xiyi5.jpg";
const xiyi6 = "/pets/xiyi6.jpg";
const xiyi7 = "/pets/xiyi7.jpg";



export const pets = [
  {
    id: 1,
    name: "团子",
    type: "Cat",
    breed: "橘白猫",
    gender: "女孩",
    age: "3个月",
    location: "上海·徐汇",
    tags: ["粘人", "安静", "新手友好"],
    price: "免费领养",
    image: cat1,
    liked: true,
    stats: [
      { label: "亲人度", value: 95, color: "bg-pink-400" },
      { label: "活泼度", value: 60, color: "bg-orange-400" },
      { label: "健康度", value: 100, color: "bg-green-400" },
    ],
    description:
      '团子是一只非常温柔的小猫咪。她是在小区花园被救助的，性格稍微有点胆小，但一旦熟悉了就会变成"粘人精"。已经学会使用猫砂，适合安静的家庭。',
    story:
      "救助人发现她的时候，她正躲在车底瑟瑟发抖。经过一周的调养，她已经是一只健康快乐的小猫啦！她特别喜欢玩逗猫棒，希望能找到一个永远爱她的家。",
  },
  {
    id: 2,
    name: "布丁",
    type: "Dog",
    breed: "金毛寻回犬",
    gender: "男孩",
    age: "5个月",
    location: "杭州·西湖",
    tags: ["活泼", "贪吃", "大暖汪"],
    price: "领养费用 500元",
    image: cat2, // Keeping original mapping
    liked: false,
    stats: [
      { label: "亲人度", value: 90, color: "bg-pink-400" },
      { label: "活泼度", value: 95, color: "bg-orange-400" },
      { label: "健康度", value: 98, color: "bg-green-400" },
    ],
    description:
      '布丁是典型的"大暖汪"，见人就摇尾巴，对所有人都很友好。他稍微有点贪吃，需要控制体重哦！精力比较旺盛，需要主人每天带他出去遛弯。',
    story:
      "布丁的前主人因为工作调动无法继续抚养，忍痛将他送养。他从小就接受了良好的社会化训练，会坐下、握手等简单指令。",
  },
  {
    id: 3,
    name: "雪球",
    type: "Rabbit",
    breed: "侏儒兔",
    gender: "女孩",
    age: "1岁",
    location: "北京·朝阳",
    tags: ["呆萌", "好养", "安静"],
    price: "免费领养",
    image: cat3, // Keeping original mapping
    liked: false,
    stats: [
      { label: "亲人度", value: 60, color: "bg-pink-400" },
      { label: "活泼度", value: 40, color: "bg-orange-400" },
      { label: "健康度", value: 100, color: "bg-green-400" },
    ],
    description:
      "一只安静的小兔子，喜欢吃胡萝卜和提摩西草。不需要太大的活动空间，非常适合上班族饲养。",
    story:
      "雪球是以前主人自家繁殖的小兔子。因为家里兔子太多了，希望能为她找个新家。",
  },
  {
    id: 4,
    name: "奥利奥",
    type: "Cat",
    breed: "奶牛猫",
    gender: "男孩",
    age: "2岁",
    location: "深圳·南山",
    tags: ["高冷", "聪明", "甚至会开门"],
    price: "免费领养",
    image: cat4,
    liked: true,
    stats: [
      { label: "亲人度", value: 40, color: "bg-pink-400" },
      { label: "活泼度", value: 80, color: "bg-orange-400" },
      { label: "智商", value: 99, "color": "bg-purple-400" },
    ],
    description:
      "猫中哈士奇？不，他是猫中爱因斯坦。会开门、会冲马桶（有时候），需要一个能和他斗智斗勇的主人。",
    story: "流浪期间凭借高智商混迹于各大写字楼，被喂得胖乎乎的。",
  },
];

export const teamMembers = [
  {
    name: "Sarah Wu",
    role: "创始人 & 首席铲屎官",
    desc: "拥有3只猫和1只狗的资深宠物爱好者。",
    avatar: "bg-orange-200",
  },
  {
    name: "David Chen",
    role: "技术总监",
    desc: "用代码构建这个温暖的小世界。",
    avatar: "bg-blue-200",
  },
  {
    name: "Lily Zhang",
    role: "视觉设计",
    desc: "所有可爱元素的创造者。",
    avatar: "bg-pink-200",
  },
  ];

export const testimonials = [
  {
    user: "Kiki",
    comment: "在这个网站领养了我的第一只猫咪，过程非常顺利，志愿者也很负责！",
    rating: 5,
  },
  {
    user: "Mike",
    comment: "社区氛围真的太好了，大家都很友善，学到了很多养宠知识。",
    rating: 5,
  },
];

export const mock_images = {
  cat: [cat1, cat2, cat3, cat4],
  dog: [gou1, gou2, gou3, gou4, gou5, gou6, gou7, gou8, gou9, gou10],
  bird: [niao1, niao2, niao3, niao4, niao5, niao6, niao7, niao8, niao9],
  snake: [she1, she2, she3, she4, she5, she6],
  xiyi: [xiyi1, xiyi2, xiyi3, xiyi4, xiyi5, xiyi6, xiyi7],
};

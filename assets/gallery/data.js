/* Gallery 测试数据 —— 之后换成真实照片时只需修改这个文件。
   每个国家: id / 国名 / 副标题 / 旅行起止日期 / 封面 / 地图中心
   每个地区: 英文名 / 坐标 / 日期 / 照片列表 */
const TRIPS = [
  {
    id: 'japan',
    country: 'JAPAN',
    outline: 'ROLLS',
    subtitle: '日本毕业旅行',
    start: '2025-03-28',
    end: '2025-04-12',
    cover: 'images/DSC_5753-web.webp',
    regions: [
      {
        name: 'OSAKA', coords: [34.6937, 135.5023], dates: '2025.03.28 – 03.31',
        photos: [
          { src: 'images/DSC_5753-web.webp', date: '2025-03-28' },
          { src: 'images/DSC_3625-2-web.webp', date: '2025-03-30' }
        ]
      },
      {
        name: 'KYOTO', coords: [35.0116, 135.7681], dates: '2025.04.01 – 04.05',
        photos: [
          { src: 'images/IMG_5886-web.webp', date: '2025-04-02' },
          { src: 'images/DSC_4523-web.webp', date: '2025-04-04' }
        ]
      },
      {
        name: 'KAMAKURA', coords: [35.3192, 139.5467], dates: '2025.04.08 – 04.12',
        photos: [
          { src: 'images/DSC_3625-2-web.webp', date: '2025-04-09' },
          { src: 'images/DSC_5753-web.webp', date: '2025-04-11' }
        ]
      }
    ]
  },
  {
    id: 'iceland',
    country: 'ICELAND',
    outline: 'ROLLS',
    subtitle: '冰岛环岛公路旅行',
    start: '2024-09-14',
    end: '2024-09-24',
    cover: 'images/IMG_5886-web.webp',
    regions: [
      {
        name: 'REYKJAVIK', coords: [64.1466, -21.9426], dates: '2024.09.14 – 09.16',
        photos: [
          { src: 'images/IMG_5886-web.webp', date: '2024-09-14' },
          { src: 'images/DSC_4523-web.webp', date: '2024-09-15' }
        ]
      },
      {
        name: 'VIK', coords: [63.4186, -19.0060], dates: '2024.09.18 – 09.20',
        photos: [
          { src: 'images/DSC_5753-web.webp', date: '2024-09-18' },
          { src: 'images/DSC_3625-2-web.webp', date: '2024-09-19' }
        ]
      },
      {
        name: 'JOKULSARLON', coords: [64.0784, -16.2306], dates: '2024.09.21 – 09.24',
        photos: [
          { src: 'images/DSC_4523-web.webp', date: '2024-09-22' },
          { src: 'images/IMG_5886-web.webp', date: '2024-09-23' }
        ]
      }
    ]
  },
  {
    id: 'italy',
    country: 'ITALY',
    outline: 'ROLLS',
    subtitle: '意大利艺术之旅',
    start: '2023-05-02',
    end: '2023-05-14',
    cover: 'images/DSC_3625-2-web.webp',
    regions: [
      {
        name: 'ROME', coords: [41.9028, 12.4964], dates: '2023.05.02 – 05.06',
        photos: [
          { src: 'images/DSC_3625-2-web.webp', date: '2023-05-03' },
          { src: 'images/DSC_5753-web.webp', date: '2023-05-05' }
        ]
      },
      {
        name: 'FLORENCE', coords: [43.7696, 11.2558], dates: '2023.05.07 – 05.10',
        photos: [
          { src: 'images/DSC_4523-web.webp', date: '2023-05-08' },
          { src: 'images/IMG_5886-web.webp', date: '2023-05-09' }
        ]
      },
      {
        name: 'VENICE', coords: [45.4408, 12.3155], dates: '2023.05.11 – 05.14',
        photos: [
          { src: 'images/DSC_5753-web.webp', date: '2023-05-12' },
          { src: 'images/DSC_3625-2-web.webp', date: '2023-05-13' }
        ]
      }
    ]
  }
];

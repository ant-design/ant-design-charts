import { DotMap } from '@ant-design/charts';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Selected provincial records from the 2020 census, placed at their capitals.
// https://www.stats.gov.cn/sj/zxfb/202302/t20230203_1901083.html
const provinces = [
  ['新疆', 'Xinjiang', 87.62, 43.82, 25852345],
  ['西藏', 'Tibet', 91.12, 29.65, 3648100],
  ['青海', 'Qinghai', 101.78, 36.62, 5923957],
  ['四川', 'Sichuan', 104.07, 30.57, 83674866],
  ['云南', 'Yunnan', 102.83, 24.88, 47209277],
  ['内蒙古', 'Inner Mongolia', 111.75, 40.84, 24049155],
  ['黑龙江', 'Heilongjiang', 126.53, 45.8, 31850088],
  ['辽宁', 'Liaoning', 123.43, 41.81, 42591407],
  ['北京', 'Beijing', 116.41, 39.9, 21893095],
  ['山东', 'Shandong', 117.12, 36.65, 101527453],
  ['河南', 'Henan', 113.63, 34.75, 99365519],
  ['陕西', 'Shaanxi', 108.94, 34.34, 39528999],
  ['湖北', 'Hubei', 114.31, 30.59, 57752557],
  ['江苏', 'Jiangsu', 118.8, 32.06, 84748016],
  ['浙江', 'Zhejiang', 120.21, 30.25, 64567588],
  ['福建', 'Fujian', 119.3, 26.08, 41540086],
  ['广东', 'Guangdong', 113.26, 23.13, 126012510],
  ['广西', 'Guangxi', 108.37, 22.82, 50126804],
  ['海南', 'Hainan', 110.2, 20.05, 10081232],
].map(([name, nameEn, longitude, latitude, population]) => ({ name, nameEn, longitude, latitude, population }));

const zh = document.documentElement.lang.startsWith('zh');
const formatter = new Intl.NumberFormat(zh ? 'zh-CN' : 'en');

function Demo() {
  const [selected, setSelected] = useState();

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', gap: 8 }}>
      <DotMap
        data={provinces}
        longitudeField="longitude"
        latitudeField="latitude"
        getRadius={{ field: 'population', scale: { type: 'sqrt', range: [4, 15] } }}
        getFillColor="#7252c7"
        opacity={0.76}
        onReady={(map) =>
          map.fitBounds(
            [
              [84, 18],
              [130, 49],
            ],
            { padding: 20 },
          )
        }
        onClick={({ properties }) => setSelected(properties)}
        containerStyle={{ height: '100%' }}
      />
      <span aria-live="polite" style={{ fontSize: 13 }}>
        {selected
          ? `${zh ? selected.name : selected.nameEn} · ${formatter.format(selected.population)} ${zh ? '人' : 'people'}`
          : zh
          ? '点越大，常住人口越多'
          : 'Larger bubbles represent more residents'}
      </span>
    </div>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);

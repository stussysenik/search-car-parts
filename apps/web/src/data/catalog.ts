import corolla from '@/assets/cars/toyota-corolla.jpg';
import golf from '@/assets/cars/volkswagen-golf.jpg';
import octavia from '@/assets/cars/skoda-octavia.jpg';
import f150 from '@/assets/cars/ford-f-150.jpg';
import civic from '@/assets/cars/honda-civic.jpg';

import brakePad from '@/assets/parts/brake-pad.jpg';
import brakeRotor from '@/assets/parts/brake-rotor.jpg';
import oilFilter from '@/assets/parts/oil-filter.jpg';
import airFilter from '@/assets/parts/air-filter.jpg';
import sparkPlug from '@/assets/parts/spark-plug.jpg';
import waterPump from '@/assets/parts/water-pump.jpg';
import belt from '@/assets/parts/serpentine-belt.jpg';
import strut from '@/assets/parts/strut.jpg';

export const PART_IMAGES: Record<string, number> = {
  'brake-pad': brakePad, 'brake-rotor': brakeRotor, 'oil-filter': oilFilter,
  'air-filter': airFilter, 'spark-plug': sparkPlug, 'water-pump': waterPump,
  belt, strut,
};

export type Part = {
  key: string;
  oem: string;
  name: string;
  fit: string;
  verified: boolean;
  source?: `https://${string}`;
};

export type Model = {
  key: string;
  make: string;
  model: string;
  year: number;
  generation: string;
  region: 'us' | 'eu';
  strength: string;
  photo: number;
  parts: Part[];
};

const part = (key: string, oem: string, name: string, fit: string, verified = false, source?: `https://${string}`): Part =>
  ({ key, oem, name, fit, verified, source });

export const MODELS: Model[] = [
  {
    key: 'corolla', make: 'Toyota', model: 'Corolla', year: 2019,
    generation: 'E210 · LE 1.8L', region: 'us', strength: '50M+ units · global', photo: corolla,
    parts: [
      part('brake-pad', '04465-02220', 'Disc brake pad kit, front', '2009-2013 1.8L', true,
        'https://autoparts.toyota.com/products/product/pad-kit-disc-brake-0446502220'),
      part('brake-rotor', '43512-0F010', 'Rotor, front', 'LE 1.8L'),
      part('oil-filter', '90915-YZZN1', 'Oil filter', 'all 1.8L'),
      part('air-filter', '17801-0T020', 'Air filter', 'all 1.8L'),
      part('spark-plug', '90919-01253', 'Spark plug', '1.8L CVT'),
      part('water-pump', '19201-0F010', 'Water pump', '1.8L CVT'),
      part('belt', '90080-17235', 'Serpentine belt', '1.8L CVT'),
      part('strut', '48710-0F010', 'Strut, front right', 'LE, FWD'),
    ],
  },
  {
    key: 'golf', make: 'Volkswagen', model: 'Golf', year: 2017,
    generation: 'Mk7 · 1.4 TSI', region: 'eu', strength: 'Europe top spot', photo: golf,
    parts: [
      part('brake-pad', '5Q0698151', 'Brake pad set, front', '1.4 TSI'),
      part('brake-rotor', '5Q0615301A', 'Rotor, front', '1.4 TSI'),
      part('oil-filter', '06J115403C', 'Oil filter', '2.0 TSI'),
      part('air-filter', '1K0127434A', 'Air filter', '1.4 TSI'),
      part('spark-plug', '101905621A', 'Spark plug', '1.4 TSI'),
      part('water-pump', '03C121005', 'Water pump', '1.4 TSI'),
      part('belt', '6Q0260811', 'Serpentine belt', '1.4 TSI'),
      part('strut', '5Q0413031', 'Strut, front right', '1.4 TSI'),
    ],
  },
  {
    key: 'octavia', make: 'Škoda', model: 'Octavia', year: 2018,
    generation: 'Mk3 · 1.5 TSI', region: 'eu', strength: 'MQB shared parts', photo: octavia,
    parts: [
      part('brake-pad', '5Q0698151', 'Brake pad set, front', '1.5 TSI'),
      part('brake-rotor', '5Q0615301A', 'Rotor, front', '1.5 TSI'),
      part('oil-filter', '06J115403C', 'Oil filter', '1.5 TSI'),
      part('air-filter', '1K0127434A', 'Air filter', '1.5 TSI'),
      part('spark-plug', '101905621A', 'Spark plug', '1.5 TSI'),
      part('water-pump', '03C121005', 'Water pump', '1.5 TSI'),
      part('belt', '6Q0260811', 'Serpentine belt', '1.5 TSI'),
      part('strut', '5Q0413031', 'Strut, front right', '1.5 TSI'),
    ],
  },
  {
    key: 'f150', make: 'Ford', model: 'F-150', year: 2018,
    generation: 'XLT · 3.5L', region: 'us', strength: 'North America volume', photo: f150,
    parts: [
      part('brake-pad', 'FL3Z-2V001-A', 'Brake pad set, front', '3.5 EcoBoost'),
      part('brake-rotor', 'FL3Z-1125-A', 'Rotor, front', '3.5 EcoBoost'),
      part('oil-filter', 'FL-820S', 'Oil filter', '3.5 EcoBoost'),
      part('air-filter', 'FA-1883', 'Air filter', '3.5 EcoBoost'),
      part('spark-plug', 'SP-479', 'Spark plug', '3.5 EcoBoost'),
      part('water-pump', 'FR3Z-8501-A', 'Water pump', '3.5 EcoBoost'),
      part('belt', 'JK4-8620-A', 'Serpentine belt', '3.5 EcoBoost'),
      part('strut', 'FL3Z-18124-A', 'Strut, front right', '4x4'),
    ],
  },
  {
    key: 'civic', make: 'Honda', model: 'Civic', year: 2019,
    generation: 'FC · LX 2.0L', region: 'us', strength: 'deep NA aftermarket', photo: civic,
    parts: [
      part('brake-pad', '45022-TBA-A00', 'Disc brake pad set, front', '2016-2021 2.0L', true,
        'https://www.hondaautomotiveparts.com/oem-parts/honda-brake-pads-front-45022tbaa00'),
      part('brake-rotor', '45251-TBA-A00', 'Rotor, front', '2.0L LX'),
      part('oil-filter', '15400-PLM-A02', 'Oil filter', 'all 2.0L'),
      part('air-filter', '17220-5A0-A00', 'Air filter', '2.0L LX'),
      part('spark-plug', '12290-59B-003', 'Spark plug', '2.0L LX'),
      part('water-pump', '19200-5A0-003', 'Water pump', '2.0L LX'),
      part('belt', '31120-5A0-003', 'Serpentine belt', '2.0L LX'),
      part('strut', '51620-TBA-A01', 'Strut, front right', '2.0L LX'),
    ],
  },
];

export const modelByKey = (key: string | string[] | undefined): Model =>
  MODELS.find((m) => m.key === key) ?? MODELS[0];

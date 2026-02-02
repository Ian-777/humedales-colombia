import { collection, doc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

const humedales = [
  {
    id: 'conejera',
    nombre: 'Humedal La Conejera',
    ubicacion: 'Bogotá',
    descripcion: 'Humedal urbano importante para aves.',
    latitude: 4.741,
    longitude: -74.113,
  },
  {
    id: 'cienaga_santa_marta',
    nombre: 'Ciénaga Grande de Santa Marta',
    ubicacion: 'Magdalena',
    descripcion: 'Complejo de humedales costeros.',
    latitude: 10.859,
    longitude: -74.454,
  },
];

export const seedHumedales = async () => {
  try {
    for (const h of humedales) {
      await setDoc(doc(collection(db, 'humedales'), h.id), h);
    }
    console.log('✅ Humedales creados correctamente');
  } catch (error) {
    console.error('❌ Error creando humedales:', error);
  }
};

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCategory } from '../../asyncMock';
import ProductCard from '../components/ProductCard';

export default function homeView() {
  
  return (
    <>
      <h1>Home</h1>
      <p>Bienvenidos</p>
    </>
  );
}


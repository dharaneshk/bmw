// src/api.js
const CARXE_KEY = import.meta.env.VITE_CARXE_API_KEY || 'wtohrsnd4_6gwhrwxm6_6ngh049gx';

/**
 * Fetch BMW specs by year and model using CarsXE API
 */
export const fetchCarSpecsByModel = async (year = '2023', model = '3 Series') => {
  try {
    const url = `https://api.carsxe.com/specs?key=${CARXE_KEY}&year=${year}&make=BMW&model=${encodeURIComponent(model)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching specs from CarsXE:', error);
    return null;
  }
};

/**
 * Fetch BMW image URLs using CarsXE API
 */
export const fetchCarImages = async (model = '3 Series', year = '2023') => {
  try {
    const url = `https://api.carsxe.com/images?key=${CARXE_KEY}&make=BMW&model=${encodeURIComponent(model)}&year=${year}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching images from CarsXE:', error);
    return null;
  }
};
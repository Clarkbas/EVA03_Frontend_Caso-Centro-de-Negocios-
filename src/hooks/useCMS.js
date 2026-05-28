// Punto 3: Integración con CMS (gestión de contenido)

import { useState, useEffect } from 'react';

/**
 * Hook para gestionar contenido desde CMS
 * Simula CMS usando localStorage para desarrollo
 * En producción, conectar con API real del CMS
 */
export const useCMS = (collectionName, initialValue = []) => {
  const [items, setItems] = useState(initialValue);
  const [loading, setLoading] = useState(true);

  // Cargar items desde "CMS"
  useEffect(() => {
    const loadItems = () => {
      try {
        const stored = localStorage.getItem(`cms_${collectionName}`);
        if (stored) {
          setItems(JSON.parse(stored));
        } else {
          // Si no hay datos almacenados, usar valores iniciales
          localStorage.setItem(`cms_${collectionName}`, JSON.stringify(initialValue));
          setItems(initialValue);
        }
      } catch (err) {
        console.error('Error cargando CMS:', err);
        setItems(initialValue);
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, [collectionName, initialValue]);

  // Crear nuevo item
  const create = (item) => {
    const newItem = {
      ...item,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setItems(updated);
    localStorage.setItem(`cms_${collectionName}`, JSON.stringify(updated));
    return newItem;
  };

  // Actualizar item
  const update = (id, updates) => {
    const updated = items.map(item => 
      item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
    );
    setItems(updated);
    localStorage.setItem(`cms_${collectionName}`, JSON.stringify(updated));
  };

  // Eliminar item
  const remove = (id) => {
    const updated = items.filter(item => item.id !== id);
    setItems(updated);
    localStorage.setItem(`cms_${collectionName}`, JSON.stringify(updated));
  };

  // Obtener item por ID
  const getItem = (id) => {
    return items.find(item => item.id === id);
  };

  return {
    items,
    loading,
    create,
    update,
    remove,
    getItem
  };
};

/**
 * Función para administrar contenido vía Postman-like interface
 * Puede usarse para testing y administración
 */
export const CMSAPI = {
  getAll: (collection) => {
    const stored = localStorage.getItem(`cms_${collection}`);
    return stored ? JSON.parse(stored) : [];
  },

  create: (collection, item) => {
    const items = CMSAPI.getAll(collection);
    const newItem = { ...item, id: Date.now() };
    items.push(newItem);
    localStorage.setItem(`cms_${collection}`, JSON.stringify(items));
    return newItem;
  },

  update: (collection, id, updates) => {
    const items = CMSAPI.getAll(collection);
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates };
      localStorage.setItem(`cms_${collection}`, JSON.stringify(items));
      return items[index];
    }
    return null;
  },

  delete: (collection, id) => {
    const items = CMSAPI.getAll(collection);
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(`cms_${collection}`, JSON.stringify(filtered));
  }
};

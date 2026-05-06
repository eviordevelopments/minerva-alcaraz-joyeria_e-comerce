"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserAlbum {
  id: string;
  name: string;
  description: string;
  productIds: string[];
  createdAt: string;
}

interface AlbumState {
  albums: UserAlbum[];
  createAlbum: (name: string, description: string) => void;
  deleteAlbum: (id: string) => void;
  addProductToAlbum: (albumId: string, productId: string) => void;
  removeProductFromAlbum: (albumId: string, productId: string) => void;
  renameAlbum: (id: string, name: string, description: string) => void;
}

export const useAlbumStore = create<AlbumState>()(
  persist(
    (set) => ({
      albums: [],
      createAlbum: (name, description) => set((state) => ({
        albums: [
          ...state.albums,
          {
            id: Math.random().toString(36).substring(7),
            name,
            description,
            productIds: [],
            createdAt: new Date().toISOString(),
          }
        ]
      })),
      deleteAlbum: (id) => set((state) => ({
        albums: state.albums.filter((a) => a.id !== id)
      })),
      addProductToAlbum: (albumId, productId) => set((state) => ({
        albums: state.albums.map((a) => 
          a.id === albumId && !a.productIds.includes(productId)
            ? { ...a, productIds: [...a.productIds, productId] }
            : a
        )
      })),
      removeProductFromAlbum: (albumId, productId) => set((state) => ({
        albums: state.albums.map((a) => 
          a.id === albumId 
            ? { ...a, productIds: a.productIds.filter((id) => id !== productId) }
            : a
        )
      })),
      renameAlbum: (id, name, description) => set((state) => ({
        albums: state.albums.map((a) => 
          a.id === id ? { ...a, name, description } : a
        )
      })),
    }),
    {
      name: 'ma-user-albums',
    }
  )
);

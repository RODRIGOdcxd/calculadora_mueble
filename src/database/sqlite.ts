import * as SQLite from 'expo-sqlite';
import { Product } from '../models/product';

const db = SQLite.openDatabase('muebles.db');

export function initDB() {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY NOT NULL,
        name TEXT,
        description TEXT,
        price REAL,
        imageUrl TEXT
      );`
    );
  });
}

export function addProduct(p: Omit<Product, 'id'>, onSuccess?: () => void, onError?: (err: any) => void) {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO products (name, description, price, imageUrl) VALUES (?, ?, ?, ?);',
      [p.name, p.description || null, p.price, p.imageUrl || null],
      () => onSuccess && onSuccess(),
      (_, err) => {
        onError && onError(err);
        return true;
      }
    );
  });
}

export function getProducts(onResult: (rows: Product[]) => void, onError?: (err: any) => void) {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM products;',
      [],
      (_, result) => {
        // @ts-ignore rows._array exists in expo-sqlite ResultSet
        onResult(result.rows._array as Product[]);
      },
      (_, err) => {
        onError && onError(err);
        return true;
      }
    );
  });
}

export function deleteProduct(id: number, onSuccess?: () => void, onError?: (err: any) => void) {
  db.transaction(tx => {
    tx.executeSql('DELETE FROM products WHERE id = ?;', [id], () => onSuccess && onSuccess(), (_, err) => { onError && onError(err); return true; });
  });
}

export default db;

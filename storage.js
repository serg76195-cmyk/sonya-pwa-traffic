// Простая локальная память
export const STORAGE_KEYS = {
  name: 'sonya:name'
};

export function getName(){
  return localStorage.getItem(STORAGE_KEYS.name) || null;
}

export function setName(v){
  localStorage.setItem(STORAGE_KEYS.name, v);
}

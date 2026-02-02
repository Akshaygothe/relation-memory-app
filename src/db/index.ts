import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export const openDatabase = async () => {
  return SQLite.openDatabase({
    name: 'relation_memory.db',
    location: 'default',
  });
};

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import {
  listTransactions, createTransaction, updateTransaction, deleteTransaction, resetDemoData
} from '../api/transactions.js';
import { listCategories, createCategory } from '../api/categories.js';
import { cloneDefaultCategories } from '../data/categories.js';
import { DEFAULT_MONTH } from '../data/seed.js';
import { deriveStats, sortOperations } from '../lib/finance.js';

const FinanceContext = createContext(null);

const initialState = { status: 'loading', transactions: [], categories: cloneDefaultCategories(), error: null, toast: null, month: DEFAULT_MONTH };

function reducer(state, action) {
  switch (action.type) {
    case 'MONTH_SET':
      return { ...state, month: action.payload };
    case 'LOAD_START':
      return { ...state, status: 'loading', error: null };
    case 'LOAD_SUCCESS':
      return { ...state, status: 'ready', transactions: action.payload.transactions, categories: action.payload.categories, error: null };
    case 'LOAD_ERROR':
      return { ...state, status: 'error', error: action.payload };
    case 'TRANSACTIONS_SET':
      return { ...state, transactions: action.payload };
    case 'CATEGORY_ADD':
      return { ...state, categories: [...state.categories, action.payload] };
    case 'ADD':
      return { ...state, transactions: [...state.transactions, action.payload] };
    case 'UPDATE':
      return { ...state, transactions: state.transactions.map(op => op.id === action.payload.id ? action.payload : op) };
    case 'DELETE':
      return { ...state, transactions: state.transactions.filter(op => op.id !== action.payload) };
    case 'TOAST_SHOW':
      return { ...state, toast: action.payload };
    case 'TOAST_HIDE':
      return { ...state, toast: null };
    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const toastTimer = useRef(null);

  const load = useCallback(async () => {
    dispatch({ type: 'LOAD_START' });
    try {
      const [transactions, categories] = await Promise.all([listTransactions(), listCategories()]);
      dispatch({ type: 'LOAD_SUCCESS', payload: { transactions, categories } });
    } catch (error) {
      dispatch({ type: 'LOAD_ERROR', payload: error?.message || 'Не удалось загрузить данные' });
    }
  }, []);

  useEffect(() => { load(); return () => clearTimeout(toastTimer.current); }, [load]);

  const showToast = useCallback((message, tone = 'success') => {
    dispatch({ type: 'TOAST_SHOW', payload: { message, tone, key: Date.now() } });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => dispatch({ type: 'TOAST_HIDE' }), 3400);
  }, []);

  const dismissToast = useCallback(() => { clearTimeout(toastTimer.current); dispatch({ type: 'TOAST_HIDE' }); }, []);
  const setMonth = useCallback(month => { dispatch({ type: 'MONTH_SET', payload: month }); }, []);

  const addOperation = useCallback(async (input) => {
    const op = await createTransaction(input);
    dispatch({ type: 'ADD', payload: op });
    showToast('Операция добавлена');
    return op;
  }, [showToast]);

  const editOperation = useCallback(async (id, input) => {
    const op = await updateTransaction(id, input);
    dispatch({ type: 'UPDATE', payload: op });
    showToast('Изменения сохранены');
    return op;
  }, [showToast]);

  const removeOperation = useCallback(async (id) => {
    await deleteTransaction(id);
    dispatch({ type: 'DELETE', payload: id });
    showToast('Операция удалена');
  }, [showToast]);

  const addCategory = useCallback(async (input) => {
    const category = await createCategory(input);
    dispatch({ type: 'CATEGORY_ADD', payload: category });
    showToast('Категория создана');
    return category;
  }, [showToast]);

  const loadDemoData = useCallback(async () => {
    const rows = await resetDemoData();
    dispatch({ type: 'TRANSACTIONS_SET', payload: rows });
    showToast('Демо-данные загружены');
  }, [showToast]);

  const value = useMemo(() => {
    const stats = deriveStats(state.transactions, state.categories, state.month);
    const sorted = sortOperations(state.transactions);
    return {
      ...state,
      stats,
      sortedTransactions: sorted,
      load,
      retry: load,
      reload: load,
      showToast,
      dismissToast,
      addOperation,
      editOperation,
      removeOperation,
      addCategory,
      loadDemoData,
      setMonth,
    };
  }, [state, load, showToast, dismissToast, setMonth, addOperation, editOperation, removeOperation, addCategory, loadDemoData]);

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance используется вне FinanceProvider');
  return ctx;
}

import { supabase } from './supabase'

let _uid = null
export const setDbUserId = (id) => { _uid = id }

export const store = {
  get: async (k) => {
    try {
      if (!_uid) return localStorage.getItem('tv_' + k) || null
      const { data } = await supabase
        .from('user_data')
        .select('value')
        .eq('user_id', _uid)
        .eq('key', k)
        .maybeSingle()
      return data?.value ?? localStorage.getItem('tv_' + k) ?? null
    } catch {
      return localStorage.getItem('tv_' + k) || null
    }
  },
  set: async (k, v) => {
    try {
      const value = typeof v === 'string' ? v : JSON.stringify(v)
      localStorage.setItem('tv_' + k, value)
      if (!_uid) return
      await supabase
        .from('user_data')
        .upsert({ user_id: _uid, key: k, value }, { onConflict: 'user_id,key' })
    } catch {}
  },
  getJSON: async (k) => {
    try {
      const v = await store.get(k)
      return v ? JSON.parse(v) : null
    } catch {
      return null
    }
  },
}

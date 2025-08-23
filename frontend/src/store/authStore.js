import { create } from 'zustand'
import axios from '../lib/axios'


const useAuthStore = create((set) => ({
  user: null,
  isLoading: false,
  error: null,
  logout: () => {
    set({ user: null, isLoading: false, error: null })
    localStorage.clear()
  },
  authenticate: async () => {
    try {
      set({ isLoading: true })
      const res = await axios.get('auth/me', {
        headers: {
          Authorization: `Berear ${localStorage.getItem('jwttoken')}`
        }
      });
      set({ user: res.data.user, error:null, isLoading: false })
    } catch (error) {
      console.log(error)
      const msg = error.status ? error.response.data: error.message
      set({ error: msg, user: null, isLoading: false })
      localStorage.clear()
    }
  },
}))

export default useAuthStore

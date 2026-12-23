import axios from "axios";
import { cachedGet } from "../utils/apiCache";

const usersApi = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}users/`
})

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Token ${token}` } : {};
};

export const getUser = () => usersApi.get(`users/me/`, { headers: getAuthHeaders() })
export const getUserProfile = () => usersApi.get(`users/profile/`, { headers: getAuthHeaders() })
export const getUserById = (userId) => usersApi.get(`users/${userId}/`, { headers: getAuthHeaders() })
export const getUserProfileColors = () => cachedGet('cache:users:profile_colors', () => usersApi.get(`profile_colors/`, { headers: getAuthHeaders() }))
export const getUserExperience = () => cachedGet('cache:users:experience', () => usersApi.get(`experience/`, { headers: getAuthHeaders() }))
export const getUserGenders = () => cachedGet('cache:users:genders', () => usersApi.get(`genders/`, { headers: getAuthHeaders() }))
export const getUserBadges = (userId) => usersApi.get(`user-badges/?user=${userId}`, { headers: getAuthHeaders() })
export const getCountries = () => cachedGet('cache:users:countries', () => usersApi.get(`countries/`, { headers: getAuthHeaders() }))
export const getUserBadgeInfo = () => usersApi.get(`users/user-badge-information/`, { headers: getAuthHeaders() })
export const getProfileStats = () => usersApi.get(`users/profile-stats/`, { headers: getAuthHeaders() })
export const getUserActivity = (userId) => usersApi.get(`users/${userId}/activity/`, { headers: getAuthHeaders() })
export const getUserCategories = (userId) => usersApi.get(`users/${userId}/categories/`, { headers: getAuthHeaders() })
export const getUserRanking = (userId) => usersApi.get(`users/${userId}/ranking/`, { headers: getAuthHeaders() })
export const getUserStories = (userId, { ordering = '-created_time', page = 1, pageSize = 10 } = {}, signal) => {
    const params = new URLSearchParams({ ordering, page, page_size: pageSize });
    return usersApi.get(`users/${userId}/stories/?${params}`, { headers: getAuthHeaders(), signal });
};
export const registerUser = (data) => usersApi.post('users/', data)
export const googleLogin = (idToken) => usersApi.post('users/google_login/', { id_token: idToken })
export const updateUserBadges = () => usersApi.post(`user-badges/update-badges/`, null, { headers: getAuthHeaders() })

export const updatePassword = (data) => usersApi.put(`users/update_password/`, data, { headers: getAuthHeaders() })
export const updateUser = (userId, data) => {
    const headers = getAuthHeaders();
    delete headers['Content-Type'];
    return usersApi.patch(`users/${userId}/`, data, { headers });
};
export const lostPassword = (data) => usersApi.post('users/send_reset_code/', data)
export const resetPassword = (data) => usersApi.post('users/reset_password/', data)


// Rankings
export const getUsersByRanking = (rankingType, page = 1, search = '') => {
    const orderBy = rankingType === '0' ? '-points' : '-average_score';
    const params = new URLSearchParams({ ordering: orderBy, page });
    if (search) params.append('search', search);
    return usersApi.get(`topusers/?${params}`, { headers: getAuthHeaders() });
}

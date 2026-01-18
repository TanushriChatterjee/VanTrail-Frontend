import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const base_url = 'https://api.trailfinder.ibartstech.com';

export const logInReq = async (email, password) => {
  const data = {
    email: email,
    password: password,
  };

  try {
    const response = await axios.post(`${base_url}/api/login`, data);
    if (response.data) {
      return response.data;
    } else {
      return response.error;
    }
  } catch (error) {
    console.log(error, 'gygg');
  }
};

export const registerReq = async (username, email, password) => {
  const data = {
    userName: username,
    email: email,
    password: password,
    type: 'user',
  };
  try {
    const response = await axios.post(`${base_url}/api/signup`, data);
    return response.data;
  } catch (error) {
    console.log(error, 'error register');
  }
};

export const fetchTop5Trails = async () => {
  try {
    const response = await axios.get(`${base_url}/api/topfivetrails`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const fetchTrailDetail = async id => {
  try {
    const response = await axios.get(`${base_url}/api/trails?id=${id}`);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const createWishlist = async (uid, trailId) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.post(
      `${base_url}/api/wishlist?uid=${uid}&trailId=${trailId}`,
      {},
      config,
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const fetchUserDetails = async uid => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };
    const response = await axios.get(
      `${base_url}/api/admin/user?uid=${uid}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateUserProfile = async (
  uid,
  userName,
  email,
  contact,
  profileImage,
  currentAvatarUri,
) => {
  try {
    const token = await AsyncStorage.getItem('token');
    console.log(uid, userName, email, contact, profileImage, currentAvatarUri);
    const formData = new FormData();
    formData.append('uid', uid);
    formData.append('username', userName);
    formData.append('email', email);
    formData.append('contact', contact);

    if (
      profileImage &&
      profileImage.uri &&
      profileImage.uri !== currentAvatarUri
    ) {
      const fileExtension = profileImage.uri.split('.').pop().toLowerCase();

      let mimeType = 'image/jpeg';
      if (fileExtension === 'png') {
        mimeType = 'image/png';
      } else if (fileExtension === 'jpg' || fileExtension === 'jpeg') {
        mimeType = 'image/jpeg';
      }

      formData.append('file', {
        uri: profileImage.uri,
        type: mimeType,
        name: profileImage.uri.split('/').pop(),
      });
    }

    const response = await axios.put(
      `${base_url}/api/profile?uid=${uid}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `${token}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log('Error updating user profile:', error.message);
  }
};

export const fetchUserWishlist = async uid => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.get(
      `${base_url}/api/wishlist?uid=${uid}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching wishlist:', error.message);
  }
};

export const deleteWishlist = async (uid, id) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.delete(
      `${base_url}/api/wishlist?uid=${uid}&id=${id}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error deleting wishlist:', error.message);
  }
};

export const fetchRecommendation = async uid => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.get(
      `${base_url}/api/recomendation?uid=${uid}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching recommendation:', error.message);
  }
};

export const fetchReViews = async trailId => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.get(
      `${base_url}/api/rating?id=${trailId}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching reviews:', error.message);
  }
};

export const addRatingReview = async (uid, trailId, reviewData) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await axios.post(
      `${base_url}/api/rating?uid=${uid}&trailId=${trailId}`,
      {
        star: reviewData.rating,
        review: reviewData.review,
        time: reviewData.time,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `${token}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log('Error creating reviews:', error.message);
    throw error;
  }
};

export const fetchFilteredTrails = async filters => {
  try {
    const queryParams = new URLSearchParams(filters).toString();
    const response = await axios.get(
      `${base_url}/api/filter-trails?${queryParams}`,
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching filtered trails:', error);
    throw error;
  }
};

export const verifyOtp = async (email, otp) => {
  try {
    const response = await axios.post(
      `${base_url}/api/verify-otp`,
      {
        email,
        otp,
      },
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log('Error verifying otp:', error);
    throw error;
  }
};

export const forgotPassword = async email => {
  try {
    const response = await axios.get(
      `${base_url}/api/forgot-password?email=${email}`,
    );
    return response.data;
  } catch (error) {
    console.log('Error sending email:', error);
  }
};

export const changePassword = async (email, otp, password) => {
  try {
    const response = await axios.post(
      `${base_url}/api/change-password`,
      {
        email,
        otp,
        password,
      },
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      },
    );
    return response;
  } catch (error) {
    console.log('Error changing password:', error);
  }
};

export const deleteUser = async uid => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };
    const response = await axios.delete(
      `${base_url}/api/admin/user?uid=${uid}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error deleting user:', error);
  }
};

export const fetchTrialsForUser = async uid => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.get(
      `${base_url}/api/user/trials?userId=${uid}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching trials:', error.message);
  }
};

export const addTrail = async trailData => {
  console.log(trailData, 'trailData');
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
        'Content-Type': 'multipart/form-data',
      },
    };

    const formData = new FormData();

    formData.append('userId', trailData.userId.toString());
    formData.append('trailTitle', trailData.trailTitle);
    formData.append('camping', trailData.camping.toString());
    formData.append(
      'difficulty',
      trailData.difficulty.toString().toLowerCase(),
    );
    formData.append(
      'dogFriendly',
      trailData.dogFriendly.toString().toLowerCase(),
    );
    formData.append('publicTransit', trailData.publicTransit.toString());
    formData.append('time', trailData.time.toString());
    formData.append('roundTrip', trailData.roundTrip.toString());
    formData.append(
      'elevationGain',
      trailData.elevationGain.toString().toLowerCase(),
    );
    formData.append('season', trailData.season.toString().toLowerCase());
    formData.append(
      'fromVancouver',
      trailData.fromVancouver.toString().toLowerCase(),
    );
    formData.append('longitude', trailData.longitude.toString());
    formData.append('latitude', trailData.latitude.toString());
    formData.append('details', trailData.details);

    if (trailData.file) {
      console.log('Main Image: ', trailData.file);
      formData.append('file', {
        uri: trailData.file.uri,
        type: trailData.file.type,
        name: trailData.file.fileName,
      });
    }

    if (trailData.image1) {
      console.log('Image 1: ', trailData.image1);
      formData.append('image1', {
        uri: trailData.image1.uri,
        type: trailData.image1.type,
        name: trailData.image1.fileName,
      });
    }

    if (trailData.image2) {
      console.log('Image 2: ', trailData.image2);
      formData.append('image2', {
        uri: trailData.image2.uri,
        type: trailData.image2.type,
        name: trailData.image2.fileName,
      });
    }

    if (trailData.image3) {
      console.log('Image 3: ', trailData.image3);
      formData.append('image3', {
        uri: trailData.image3.uri,
        type: trailData.image3.type,
        name: trailData.image3.fileName,
      });
    }

    const response = await axios.post(
      `${base_url}/api/user/trials`,
      formData,
      config,
    );
    console.log(response.data, 'Response Data');
    return response.data;
  } catch (error) {
    console.log('Error adding trail:', error.message);
    throw error;
  }
};

export const addReport = async (uid, trailId, message) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const response = await axios.post(
      `${base_url}/api/report?trailId=${trailId}&userId=${uid}`,
      {
        message: message,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `${token}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log('Error adding report message:', error.message);
    throw error;
  }
};

export const fetchReportById = async (uid, trialId) => {
  try {
    const token = await AsyncStorage.getItem('token');

    const config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const response = await axios.get(
      `${base_url}/api/report?uid=${uid}&trialId=${trialId}`,
      config,
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching report message:', error.message);
    throw error;
  }
};

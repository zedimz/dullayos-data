'use strict';

/* ═══ STATE ═══ */
var S = {
  currentGalleryIndex: 0,
  favorites: [],
  activeFilter: 'all',
  toastTimer: null,
  ticking: false,
  apiStatus: 'loading',
  data: {
    artikel: [],
    testimoni: [],
    galeri: [],
    peralatan: [],
    tim: []
  }
};

var ARTICLES = {};
var GALLERY = [];
var EQUIPMENT_DATA = {};
var TESTIMONI_DATA = [];
var TIM_DATA = [];

/* ═══ TEKS DEFAULT (dari teks.js) ═══ */
var TEKS = window.TEKS || {};

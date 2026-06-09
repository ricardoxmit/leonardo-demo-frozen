/*
Copyright 2024 Adobe. All rights reserved.
This file is licensed to you under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License. You may obtain a copy
of the License at http://www.apache.org/licenses/LICENSE-2.0
Unless required by applicable law or agreed to in writing, software distributed under
the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
OF ANY KIND, either express or implied. See the License for the specific language
governing permissions and limitations under the License.
*/

import * as Leo from '@adobe/leonardo-contrast-colors';

const tempGray = new Leo.BackgroundColor({
  name: 'Gray',
  colorKeys: ['#000000'],
  colorSpace: 'RGB',
  ratios: [3.2, 4.5],
  output: 'HEX'
});

let _theme = new Leo.Theme({
  colors: [tempGray],
  backgroundColor: tempGray,
  lightness: 100,
  contrast: 1,
  saturation: 100,
  output: 'HEX'
});

window._theme = _theme;


// Stub state added for demo-stable: these were imported by getThemeData/colorDetailsPanel/createSVGuiKit
// but never defined in initialTheme.js. Empty array/object lets the build succeed; the dependent pages
// (theme/scales/tools details panel + SVG export) will need real implementations to work fully.
let _colorScales = [];
let _themeTypography = {};
window._colorScales = _colorScales;
window._themeTypography = _themeTypography;

export {tempGray, _theme, _colorScales, _themeTypography};

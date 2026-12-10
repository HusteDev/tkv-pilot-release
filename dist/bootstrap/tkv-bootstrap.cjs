#!/usr/bin/env node
/* tkv-trust-anchors: profile=dev keySetId=a89c889878ac2a5ac9ddf4c2bfa262552ea3b24683230b7898fec7c663704576 source=trust-anchors/dev.json */
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// <define:__TKV_TRUST_ANCHORS__>
var define_TKV_TRUST_ANCHORS_default;
var init_define_TKV_TRUST_ANCHORS = __esm({
  "<define:__TKV_TRUST_ANCHORS__>"() {
    define_TKV_TRUST_ANCHORS_default = { buildProfile: "dev", allowedGitHost: "github.com", allowedReleaseRepo: "HusteDev/tkv-pilot-release", allowedConfluenceHosts: ["confluence.corp.example.com"], signingPublicKeysEd25519: ["mATbhMJ8GmGk+pV2j+VzcW/ntMLqLgFX7k+TYX2iBRQ=", "G9adoqNRQpioGL5y94Smqm15aPT6m2QYQEU9aIhxywE="], sequenceFloor: { config: 1, manifest: { stable: 1, pilot: 1 } } };
  }
});

// ../../node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "../../node_modules/ajv/dist/runtime/ucs2length.js"(exports2) {
    "use strict";
    init_define_TKV_TRUST_ANCHORS();
    Object.defineProperty(exports2, "__esModule", { value: true });
    function ucs2length(str) {
      const len = str.length;
      let length = 0;
      let pos = 0;
      let value;
      while (pos < len) {
        length++;
        value = str.charCodeAt(pos++);
        if (value >= 55296 && value <= 56319 && pos < len) {
          value = str.charCodeAt(pos);
          if ((value & 64512) === 56320)
            pos++;
        }
      }
      return length;
    }
    exports2.default = ucs2length;
    ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
  }
});

// ../../node_modules/ajv-formats/dist/formats.js
var require_formats = __commonJS({
  "../../node_modules/ajv-formats/dist/formats.js"(exports2) {
    "use strict";
    init_define_TKV_TRUST_ANCHORS();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.formatNames = exports2.fastFormats = exports2.fullFormats = void 0;
    function fmtDef(validate2, compare) {
      return { validate: validate2, compare };
    }
    exports2.fullFormats = {
      // date: http://tools.ietf.org/html/rfc3339#section-5.6
      date: fmtDef(date, compareDate),
      // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
      time: fmtDef(getTime(true), compareTime),
      "date-time": fmtDef(getDateTime(true), compareDateTime),
      "iso-time": fmtDef(getTime(), compareIsoTime),
      "iso-date-time": fmtDef(getDateTime(), compareIsoDateTime),
      // duration: https://tools.ietf.org/html/rfc3339#appendix-A
      duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
      uri,
      "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
      // uri-template: https://tools.ietf.org/html/rfc6570
      "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
      // For the source: https://gist.github.com/dperini/729294
      // For test cases: https://mathiasbynens.be/demo/url-regex
      url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
      email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
      hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
      // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
      ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
      ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
      regex,
      // uuid: http://tools.ietf.org/html/rfc4122
      uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
      // JSON-pointer: https://tools.ietf.org/html/rfc6901
      // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
      "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
      "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
      // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
      "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
      // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
      // byte: https://github.com/miguelmota/is-base64
      byte,
      // signed 32 bit integer
      int32: { type: "number", validate: validateInt32 },
      // signed 64 bit integer
      int64: { type: "number", validate: validateInt64 },
      // C-type float
      float: { type: "number", validate: validateNumber },
      // C-type double
      double: { type: "number", validate: validateNumber },
      // hint to the UI to hide input strings
      password: true,
      // unchecked string payload
      binary: true
    };
    exports2.fastFormats = {
      ...exports2.fullFormats,
      date: fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, compareDate),
      time: fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareTime),
      "date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareDateTime),
      "iso-time": fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoTime),
      "iso-date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoDateTime),
      // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
      uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
      "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
      // email (sources from jsen validator):
      // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
      // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
      email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
    };
    exports2.formatNames = Object.keys(exports2.fullFormats);
    function isLeapYear(year) {
      return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }
    var DATE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
    var DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function date(str) {
      const matches = DATE.exec(str);
      if (!matches)
        return false;
      const year = +matches[1];
      const month = +matches[2];
      const day = +matches[3];
      return month >= 1 && month <= 12 && day >= 1 && day <= (month === 2 && isLeapYear(year) ? 29 : DAYS[month]);
    }
    function compareDate(d1, d2) {
      if (!(d1 && d2))
        return void 0;
      if (d1 > d2)
        return 1;
      if (d1 < d2)
        return -1;
      return 0;
    }
    var TIME = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
    function getTime(strictTimeZone) {
      return function time(str) {
        const matches = TIME.exec(str);
        if (!matches)
          return false;
        const hr = +matches[1];
        const min = +matches[2];
        const sec = +matches[3];
        const tz = matches[4];
        const tzSign = matches[5] === "-" ? -1 : 1;
        const tzH = +(matches[6] || 0);
        const tzM = +(matches[7] || 0);
        if (tzH > 23 || tzM > 59 || strictTimeZone && !tz)
          return false;
        if (hr <= 23 && min <= 59 && sec < 60)
          return true;
        const utcMin = min - tzM * tzSign;
        const utcHr = hr - tzH * tzSign - (utcMin < 0 ? 1 : 0);
        return (utcHr === 23 || utcHr === -1) && (utcMin === 59 || utcMin === -1) && sec < 61;
      };
    }
    function compareTime(s1, s2) {
      if (!(s1 && s2))
        return void 0;
      const t1 = (/* @__PURE__ */ new Date("2020-01-01T" + s1)).valueOf();
      const t2 = (/* @__PURE__ */ new Date("2020-01-01T" + s2)).valueOf();
      if (!(t1 && t2))
        return void 0;
      return t1 - t2;
    }
    function compareIsoTime(t1, t2) {
      if (!(t1 && t2))
        return void 0;
      const a1 = TIME.exec(t1);
      const a2 = TIME.exec(t2);
      if (!(a1 && a2))
        return void 0;
      t1 = a1[1] + a1[2] + a1[3];
      t2 = a2[1] + a2[2] + a2[3];
      if (t1 > t2)
        return 1;
      if (t1 < t2)
        return -1;
      return 0;
    }
    var DATE_TIME_SEPARATOR = /t|\s/i;
    function getDateTime(strictTimeZone) {
      const time = getTime(strictTimeZone);
      return function date_time(str) {
        const dateTime = str.split(DATE_TIME_SEPARATOR);
        return dateTime.length === 2 && date(dateTime[0]) && time(dateTime[1]);
      };
    }
    function compareDateTime(dt1, dt2) {
      if (!(dt1 && dt2))
        return void 0;
      const d1 = new Date(dt1).valueOf();
      const d2 = new Date(dt2).valueOf();
      if (!(d1 && d2))
        return void 0;
      return d1 - d2;
    }
    function compareIsoDateTime(dt1, dt2) {
      if (!(dt1 && dt2))
        return void 0;
      const [d1, t1] = dt1.split(DATE_TIME_SEPARATOR);
      const [d2, t2] = dt2.split(DATE_TIME_SEPARATOR);
      const res = compareDate(d1, d2);
      if (res === void 0)
        return void 0;
      return res || compareTime(t1, t2);
    }
    var NOT_URI_FRAGMENT = /\/|:/;
    var URI = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
    function uri(str) {
      return NOT_URI_FRAGMENT.test(str) && URI.test(str);
    }
    var BYTE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
    function byte(str) {
      BYTE.lastIndex = 0;
      return BYTE.test(str);
    }
    var MIN_INT32 = -(2 ** 31);
    var MAX_INT32 = 2 ** 31 - 1;
    function validateInt32(value) {
      return Number.isInteger(value) && value <= MAX_INT32 && value >= MIN_INT32;
    }
    function validateInt64(value) {
      return Number.isInteger(value);
    }
    function validateNumber() {
      return true;
    }
    var Z_ANCHOR = /[^\\]\\Z/;
    function regex(str) {
      if (Z_ANCHOR.test(str))
        return false;
      try {
        new RegExp(str);
        return true;
      } catch (e) {
        return false;
      }
    }
  }
});

// ../plugin/src/generated/validators.cjs
var require_validators = __commonJS({
  "../plugin/src/generated/validators.cjs"(exports2) {
    "use strict";
    init_define_TKV_TRUST_ANCHORS();
    exports2.validateVaultConfig = validate20;
    var schema31 = { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://internal.example.com/tkv/schemas/vault-config.v1.schema.json", "title": "Team Knowledge Vault Configuration", "description": "Note: JSON Schema 'default' keywords are documentation-only; runtime code materializes defaults via resolveConfigDefaults().", "type": "object", "required": ["schemaVersion", "sequence", "vaultId", "repository", "obsidianSettings", "sync", "updates", "publishing"], "additionalProperties": false, "properties": { "$schema": { "type": "string" }, "schemaVersion": { "const": 1 }, "sequence": { "type": "integer", "minimum": 1, "maximum": 9007199254740991, "description": "Strictly monotonic anti-replay counter signed inside config.json.sig (R-4)." }, "vaultId": { "type": "string", "pattern": "^[a-z0-9][a-z0-9-]{2,63}$" }, "repository": { "type": "object", "required": ["remoteName", "branch", "expectedHost", "expectedRepoPath", "gitCommitSigning"], "additionalProperties": false, "properties": { "remoteName": { "type": "string", "default": "origin" }, "branch": { "type": "string", "default": "main" }, "expectedHost": { "type": "string", "minLength": 1 }, "expectedRepoPath": { "type": "string", "pattern": "^[^/]+/[^/]+$" }, "gitCommitSigning": { "type": "string", "enum": ["disabled", "optional", "required"], "default": "disabled" } } }, "obsidianSettings": { "type": "object", "required": ["newLinkFormat", "useMarkdownLinks", "attachmentFolderPath", "alwaysUpdateLinks"], "additionalProperties": false, "properties": { "newLinkFormat": { "type": "string", "enum": ["relative", "shortest", "absolute"], "default": "relative" }, "useMarkdownLinks": { "type": "boolean", "default": true }, "attachmentFolderPath": { "type": "string", "minLength": 1, "default": "attachments" }, "alwaysUpdateLinks": { "type": "boolean", "default": true } } }, "sync": { "type": "object", "required": ["autoSyncEnabled", "idleCommitDebounceSeconds", "periodicSyncIntervalSeconds", "massChangeMaxFiles", "massChangeMaxPercent", "maxFileSizeBytes", "blockedPatterns", "localOnlyFolders"], "additionalProperties": false, "properties": { "autoSyncEnabled": { "type": "boolean", "default": true }, "idleCommitDebounceSeconds": { "type": "integer", "minimum": 15, "maximum": 300, "default": 45 }, "periodicSyncIntervalSeconds": { "type": "integer", "minimum": 60, "maximum": 3600, "default": 300 }, "maxPushRetries": { "type": "integer", "minimum": 1, "maximum": 5, "default": 3 }, "backoffInitialSeconds": { "type": "integer", "minimum": 10, "maximum": 300, "default": 30 }, "backoffMaxSeconds": { "type": "integer", "minimum": 60, "maximum": 3600, "default": 900 }, "massChangeMaxFiles": { "type": "integer", "minimum": 5, "maximum": 500, "default": 25 }, "massChangeMaxPercent": { "type": "integer", "minimum": 1, "maximum": 100, "default": 15 }, "maxFileSizeBytes": { "type": "integer", "minimum": 1048576, "maximum": 52428800, "default": 10485760 }, "repoSizeWarnMb": { "type": "integer", "minimum": 50, "maximum": 1e4, "default": 500 }, "repoSizeErrorMb": { "type": "integer", "minimum": 100, "maximum": 2e4, "default": 1500 }, "blockedPatterns": { "type": "array", "items": { "type": "string", "minLength": 2 }, "uniqueItems": true }, "localOnlyFolders": { "type": "array", "items": { "type": "string", "minLength": 1 }, "uniqueItems": true } } }, "updates": { "type": "object", "required": ["releaseRepo", "releaseRefPrefix", "checkIntervalHours"], "additionalProperties": false, "properties": { "releaseRepo": { "type": "string", "pattern": "^[^/]+/[^/]+$" }, "releaseRefPrefix": { "type": "string", "minLength": 1, "default": "refs/tags/release/" }, "checkIntervalHours": { "type": "integer", "minimum": 1, "maximum": 168, "default": 6 }, "allowAutoUpdateMinorPatch": { "type": "boolean", "default": true }, "requireConfirmationForMajor": { "type": "boolean", "default": true } } }, "publishing": { "type": "object", "required": ["confluence", "docx"], "additionalProperties": false, "properties": { "confluence": { "type": "object", "required": ["enabled", "baseUrl", "deploymentType", "allowedSpaces"], "additionalProperties": false, "properties": { "enabled": { "type": "boolean" }, "baseUrl": { "type": "string", "format": "uri", "pattern": "^https://" }, "deploymentType": { "type": "string", "enum": ["datacenter", "cloud"] }, "allowedSpaces": { "type": "array", "items": { "type": "string", "minLength": 1 }, "uniqueItems": true }, "requireTargetConfirmation": { "type": "boolean", "default": true }, "writeBackMetadata": { "type": "boolean", "default": true }, "prependOwnershipBanner": { "type": "boolean", "default": true }, "timeoutSeconds": { "type": "integer", "minimum": 10, "maximum": 300, "default": 60 } } }, "docx": { "type": "object", "required": ["enabled", "defaultTemplateId", "mandatoryClassificationFooter", "defaultClassification"], "additionalProperties": false, "properties": { "enabled": { "type": "boolean" }, "defaultTemplateId": { "type": "string", "minLength": 1 }, "mandatoryClassificationFooter": { "type": "boolean", "default": true }, "defaultClassification": { "type": "string", "minLength": 1, "default": "Internal" }, "timeoutSeconds": { "type": "integer", "minimum": 10, "maximum": 300, "default": 90 } } } } } } };
    var func1 = Object.prototype.hasOwnProperty;
    var func2 = require_ucs2length().default;
    var pattern4 = new RegExp("^[a-z0-9][a-z0-9-]{2,63}$", "u");
    var pattern5 = new RegExp("^[^/]+/[^/]+$", "u");
    var pattern7 = new RegExp("^https://", "u");
    var formats0 = require_formats().fullFormats.uri;
    function validate20(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
      ;
      let vErrors = null;
      let errors = 0;
      const evaluated0 = validate20.evaluated;
      if (evaluated0.dynamicProps) {
        evaluated0.props = void 0;
      }
      if (evaluated0.dynamicItems) {
        evaluated0.items = void 0;
      }
      if (errors === 0) {
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing0;
          if (data.schemaVersion === void 0 && (missing0 = "schemaVersion") || data.sequence === void 0 && (missing0 = "sequence") || data.vaultId === void 0 && (missing0 = "vaultId") || data.repository === void 0 && (missing0 = "repository") || data.obsidianSettings === void 0 && (missing0 = "obsidianSettings") || data.sync === void 0 && (missing0 = "sync") || data.updates === void 0 && (missing0 = "updates") || data.publishing === void 0 && (missing0 = "publishing")) {
            validate20.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
          } else {
            const _errs1 = errors;
            for (const key0 in data) {
              if (!func1.call(schema31.properties, key0)) {
                validate20.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                return false;
                break;
              }
            }
            if (_errs1 === errors) {
              if (data.$schema !== void 0) {
                const _errs2 = errors;
                if (typeof data.$schema !== "string") {
                  validate20.errors = [{ instancePath: instancePath + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
                var valid0 = _errs2 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.schemaVersion !== void 0) {
                  const _errs4 = errors;
                  if (1 !== data.schemaVersion) {
                    validate20.errors = [{ instancePath: instancePath + "/schemaVersion", schemaPath: "#/properties/schemaVersion/const", keyword: "const", params: { allowedValue: 1 }, message: "must be equal to constant" }];
                    return false;
                  }
                  var valid0 = _errs4 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.sequence !== void 0) {
                    let data2 = data.sequence;
                    const _errs5 = errors;
                    if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                      validate20.errors = [{ instancePath: instancePath + "/sequence", schemaPath: "#/properties/sequence/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs5) {
                      if (typeof data2 == "number" && isFinite(data2)) {
                        if (data2 > 9007199254740991 || isNaN(data2)) {
                          validate20.errors = [{ instancePath: instancePath + "/sequence", schemaPath: "#/properties/sequence/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                          return false;
                        } else {
                          if (data2 < 1 || isNaN(data2)) {
                            validate20.errors = [{ instancePath: instancePath + "/sequence", schemaPath: "#/properties/sequence/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                            return false;
                          }
                        }
                      }
                    }
                    var valid0 = _errs5 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.vaultId !== void 0) {
                      let data3 = data.vaultId;
                      const _errs7 = errors;
                      if (errors === _errs7) {
                        if (typeof data3 === "string") {
                          if (!pattern4.test(data3)) {
                            validate20.errors = [{ instancePath: instancePath + "/vaultId", schemaPath: "#/properties/vaultId/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9][a-z0-9-]{2,63}$" }, message: 'must match pattern "^[a-z0-9][a-z0-9-]{2,63}$"' }];
                            return false;
                          }
                        } else {
                          validate20.errors = [{ instancePath: instancePath + "/vaultId", schemaPath: "#/properties/vaultId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid0 = _errs7 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.repository !== void 0) {
                        let data4 = data.repository;
                        const _errs9 = errors;
                        if (errors === _errs9) {
                          if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                            let missing1;
                            if (data4.remoteName === void 0 && (missing1 = "remoteName") || data4.branch === void 0 && (missing1 = "branch") || data4.expectedHost === void 0 && (missing1 = "expectedHost") || data4.expectedRepoPath === void 0 && (missing1 = "expectedRepoPath") || data4.gitCommitSigning === void 0 && (missing1 = "gitCommitSigning")) {
                              validate20.errors = [{ instancePath: instancePath + "/repository", schemaPath: "#/properties/repository/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                              return false;
                            } else {
                              const _errs11 = errors;
                              for (const key1 in data4) {
                                if (!(key1 === "remoteName" || key1 === "branch" || key1 === "expectedHost" || key1 === "expectedRepoPath" || key1 === "gitCommitSigning")) {
                                  validate20.errors = [{ instancePath: instancePath + "/repository", schemaPath: "#/properties/repository/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                                  return false;
                                  break;
                                }
                              }
                              if (_errs11 === errors) {
                                if (data4.remoteName !== void 0) {
                                  const _errs12 = errors;
                                  if (typeof data4.remoteName !== "string") {
                                    validate20.errors = [{ instancePath: instancePath + "/repository/remoteName", schemaPath: "#/properties/repository/properties/remoteName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                  var valid1 = _errs12 === errors;
                                } else {
                                  var valid1 = true;
                                }
                                if (valid1) {
                                  if (data4.branch !== void 0) {
                                    const _errs14 = errors;
                                    if (typeof data4.branch !== "string") {
                                      validate20.errors = [{ instancePath: instancePath + "/repository/branch", schemaPath: "#/properties/repository/properties/branch/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    var valid1 = _errs14 === errors;
                                  } else {
                                    var valid1 = true;
                                  }
                                  if (valid1) {
                                    if (data4.expectedHost !== void 0) {
                                      let data7 = data4.expectedHost;
                                      const _errs16 = errors;
                                      if (errors === _errs16) {
                                        if (typeof data7 === "string") {
                                          if (func2(data7) < 1) {
                                            validate20.errors = [{ instancePath: instancePath + "/repository/expectedHost", schemaPath: "#/properties/repository/properties/expectedHost/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                            return false;
                                          }
                                        } else {
                                          validate20.errors = [{ instancePath: instancePath + "/repository/expectedHost", schemaPath: "#/properties/repository/properties/expectedHost/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid1 = _errs16 === errors;
                                    } else {
                                      var valid1 = true;
                                    }
                                    if (valid1) {
                                      if (data4.expectedRepoPath !== void 0) {
                                        let data8 = data4.expectedRepoPath;
                                        const _errs18 = errors;
                                        if (errors === _errs18) {
                                          if (typeof data8 === "string") {
                                            if (!pattern5.test(data8)) {
                                              validate20.errors = [{ instancePath: instancePath + "/repository/expectedRepoPath", schemaPath: "#/properties/repository/properties/expectedRepoPath/pattern", keyword: "pattern", params: { pattern: "^[^/]+/[^/]+$" }, message: 'must match pattern "^[^/]+/[^/]+$"' }];
                                              return false;
                                            }
                                          } else {
                                            validate20.errors = [{ instancePath: instancePath + "/repository/expectedRepoPath", schemaPath: "#/properties/repository/properties/expectedRepoPath/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid1 = _errs18 === errors;
                                      } else {
                                        var valid1 = true;
                                      }
                                      if (valid1) {
                                        if (data4.gitCommitSigning !== void 0) {
                                          let data9 = data4.gitCommitSigning;
                                          const _errs20 = errors;
                                          if (typeof data9 !== "string") {
                                            validate20.errors = [{ instancePath: instancePath + "/repository/gitCommitSigning", schemaPath: "#/properties/repository/properties/gitCommitSigning/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                          if (!(data9 === "disabled" || data9 === "optional" || data9 === "required")) {
                                            validate20.errors = [{ instancePath: instancePath + "/repository/gitCommitSigning", schemaPath: "#/properties/repository/properties/gitCommitSigning/enum", keyword: "enum", params: { allowedValues: schema31.properties.repository.properties.gitCommitSigning.enum }, message: "must be equal to one of the allowed values" }];
                                            return false;
                                          }
                                          var valid1 = _errs20 === errors;
                                        } else {
                                          var valid1 = true;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          } else {
                            validate20.errors = [{ instancePath: instancePath + "/repository", schemaPath: "#/properties/repository/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                            return false;
                          }
                        }
                        var valid0 = _errs9 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.obsidianSettings !== void 0) {
                          let data10 = data.obsidianSettings;
                          const _errs22 = errors;
                          if (errors === _errs22) {
                            if (data10 && typeof data10 == "object" && !Array.isArray(data10)) {
                              let missing2;
                              if (data10.newLinkFormat === void 0 && (missing2 = "newLinkFormat") || data10.useMarkdownLinks === void 0 && (missing2 = "useMarkdownLinks") || data10.attachmentFolderPath === void 0 && (missing2 = "attachmentFolderPath") || data10.alwaysUpdateLinks === void 0 && (missing2 = "alwaysUpdateLinks")) {
                                validate20.errors = [{ instancePath: instancePath + "/obsidianSettings", schemaPath: "#/properties/obsidianSettings/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                return false;
                              } else {
                                const _errs24 = errors;
                                for (const key2 in data10) {
                                  if (!(key2 === "newLinkFormat" || key2 === "useMarkdownLinks" || key2 === "attachmentFolderPath" || key2 === "alwaysUpdateLinks")) {
                                    validate20.errors = [{ instancePath: instancePath + "/obsidianSettings", schemaPath: "#/properties/obsidianSettings/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                    return false;
                                    break;
                                  }
                                }
                                if (_errs24 === errors) {
                                  if (data10.newLinkFormat !== void 0) {
                                    let data11 = data10.newLinkFormat;
                                    const _errs25 = errors;
                                    if (typeof data11 !== "string") {
                                      validate20.errors = [{ instancePath: instancePath + "/obsidianSettings/newLinkFormat", schemaPath: "#/properties/obsidianSettings/properties/newLinkFormat/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data11 === "relative" || data11 === "shortest" || data11 === "absolute")) {
                                      validate20.errors = [{ instancePath: instancePath + "/obsidianSettings/newLinkFormat", schemaPath: "#/properties/obsidianSettings/properties/newLinkFormat/enum", keyword: "enum", params: { allowedValues: schema31.properties.obsidianSettings.properties.newLinkFormat.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid2 = _errs25 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data10.useMarkdownLinks !== void 0) {
                                      const _errs27 = errors;
                                      if (typeof data10.useMarkdownLinks !== "boolean") {
                                        validate20.errors = [{ instancePath: instancePath + "/obsidianSettings/useMarkdownLinks", schemaPath: "#/properties/obsidianSettings/properties/useMarkdownLinks/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      var valid2 = _errs27 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data10.attachmentFolderPath !== void 0) {
                                        let data13 = data10.attachmentFolderPath;
                                        const _errs29 = errors;
                                        if (errors === _errs29) {
                                          if (typeof data13 === "string") {
                                            if (func2(data13) < 1) {
                                              validate20.errors = [{ instancePath: instancePath + "/obsidianSettings/attachmentFolderPath", schemaPath: "#/properties/obsidianSettings/properties/attachmentFolderPath/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                              return false;
                                            }
                                          } else {
                                            validate20.errors = [{ instancePath: instancePath + "/obsidianSettings/attachmentFolderPath", schemaPath: "#/properties/obsidianSettings/properties/attachmentFolderPath/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid2 = _errs29 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data10.alwaysUpdateLinks !== void 0) {
                                          const _errs31 = errors;
                                          if (typeof data10.alwaysUpdateLinks !== "boolean") {
                                            validate20.errors = [{ instancePath: instancePath + "/obsidianSettings/alwaysUpdateLinks", schemaPath: "#/properties/obsidianSettings/properties/alwaysUpdateLinks/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                            return false;
                                          }
                                          var valid2 = _errs31 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            } else {
                              validate20.errors = [{ instancePath: instancePath + "/obsidianSettings", schemaPath: "#/properties/obsidianSettings/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                              return false;
                            }
                          }
                          var valid0 = _errs22 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.sync !== void 0) {
                            let data15 = data.sync;
                            const _errs33 = errors;
                            if (errors === _errs33) {
                              if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
                                let missing3;
                                if (data15.autoSyncEnabled === void 0 && (missing3 = "autoSyncEnabled") || data15.idleCommitDebounceSeconds === void 0 && (missing3 = "idleCommitDebounceSeconds") || data15.periodicSyncIntervalSeconds === void 0 && (missing3 = "periodicSyncIntervalSeconds") || data15.massChangeMaxFiles === void 0 && (missing3 = "massChangeMaxFiles") || data15.massChangeMaxPercent === void 0 && (missing3 = "massChangeMaxPercent") || data15.maxFileSizeBytes === void 0 && (missing3 = "maxFileSizeBytes") || data15.blockedPatterns === void 0 && (missing3 = "blockedPatterns") || data15.localOnlyFolders === void 0 && (missing3 = "localOnlyFolders")) {
                                  validate20.errors = [{ instancePath: instancePath + "/sync", schemaPath: "#/properties/sync/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                  return false;
                                } else {
                                  const _errs35 = errors;
                                  for (const key3 in data15) {
                                    if (!func1.call(schema31.properties.sync.properties, key3)) {
                                      validate20.errors = [{ instancePath: instancePath + "/sync", schemaPath: "#/properties/sync/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                      return false;
                                      break;
                                    }
                                  }
                                  if (_errs35 === errors) {
                                    if (data15.autoSyncEnabled !== void 0) {
                                      const _errs36 = errors;
                                      if (typeof data15.autoSyncEnabled !== "boolean") {
                                        validate20.errors = [{ instancePath: instancePath + "/sync/autoSyncEnabled", schemaPath: "#/properties/sync/properties/autoSyncEnabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      var valid3 = _errs36 === errors;
                                    } else {
                                      var valid3 = true;
                                    }
                                    if (valid3) {
                                      if (data15.idleCommitDebounceSeconds !== void 0) {
                                        let data17 = data15.idleCommitDebounceSeconds;
                                        const _errs38 = errors;
                                        if (!(typeof data17 == "number" && (!(data17 % 1) && !isNaN(data17)) && isFinite(data17))) {
                                          validate20.errors = [{ instancePath: instancePath + "/sync/idleCommitDebounceSeconds", schemaPath: "#/properties/sync/properties/idleCommitDebounceSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs38) {
                                          if (typeof data17 == "number" && isFinite(data17)) {
                                            if (data17 > 300 || isNaN(data17)) {
                                              validate20.errors = [{ instancePath: instancePath + "/sync/idleCommitDebounceSeconds", schemaPath: "#/properties/sync/properties/idleCommitDebounceSeconds/maximum", keyword: "maximum", params: { comparison: "<=", limit: 300 }, message: "must be <= 300" }];
                                              return false;
                                            } else {
                                              if (data17 < 15 || isNaN(data17)) {
                                                validate20.errors = [{ instancePath: instancePath + "/sync/idleCommitDebounceSeconds", schemaPath: "#/properties/sync/properties/idleCommitDebounceSeconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 15 }, message: "must be >= 15" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid3 = _errs38 === errors;
                                      } else {
                                        var valid3 = true;
                                      }
                                      if (valid3) {
                                        if (data15.periodicSyncIntervalSeconds !== void 0) {
                                          let data18 = data15.periodicSyncIntervalSeconds;
                                          const _errs40 = errors;
                                          if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
                                            validate20.errors = [{ instancePath: instancePath + "/sync/periodicSyncIntervalSeconds", schemaPath: "#/properties/sync/properties/periodicSyncIntervalSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                            return false;
                                          }
                                          if (errors === _errs40) {
                                            if (typeof data18 == "number" && isFinite(data18)) {
                                              if (data18 > 3600 || isNaN(data18)) {
                                                validate20.errors = [{ instancePath: instancePath + "/sync/periodicSyncIntervalSeconds", schemaPath: "#/properties/sync/properties/periodicSyncIntervalSeconds/maximum", keyword: "maximum", params: { comparison: "<=", limit: 3600 }, message: "must be <= 3600" }];
                                                return false;
                                              } else {
                                                if (data18 < 60 || isNaN(data18)) {
                                                  validate20.errors = [{ instancePath: instancePath + "/sync/periodicSyncIntervalSeconds", schemaPath: "#/properties/sync/properties/periodicSyncIntervalSeconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 60 }, message: "must be >= 60" }];
                                                  return false;
                                                }
                                              }
                                            }
                                          }
                                          var valid3 = _errs40 === errors;
                                        } else {
                                          var valid3 = true;
                                        }
                                        if (valid3) {
                                          if (data15.maxPushRetries !== void 0) {
                                            let data19 = data15.maxPushRetries;
                                            const _errs42 = errors;
                                            if (!(typeof data19 == "number" && (!(data19 % 1) && !isNaN(data19)) && isFinite(data19))) {
                                              validate20.errors = [{ instancePath: instancePath + "/sync/maxPushRetries", schemaPath: "#/properties/sync/properties/maxPushRetries/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs42) {
                                              if (typeof data19 == "number" && isFinite(data19)) {
                                                if (data19 > 5 || isNaN(data19)) {
                                                  validate20.errors = [{ instancePath: instancePath + "/sync/maxPushRetries", schemaPath: "#/properties/sync/properties/maxPushRetries/maximum", keyword: "maximum", params: { comparison: "<=", limit: 5 }, message: "must be <= 5" }];
                                                  return false;
                                                } else {
                                                  if (data19 < 1 || isNaN(data19)) {
                                                    validate20.errors = [{ instancePath: instancePath + "/sync/maxPushRetries", schemaPath: "#/properties/sync/properties/maxPushRetries/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid3 = _errs42 === errors;
                                          } else {
                                            var valid3 = true;
                                          }
                                          if (valid3) {
                                            if (data15.backoffInitialSeconds !== void 0) {
                                              let data20 = data15.backoffInitialSeconds;
                                              const _errs44 = errors;
                                              if (!(typeof data20 == "number" && (!(data20 % 1) && !isNaN(data20)) && isFinite(data20))) {
                                                validate20.errors = [{ instancePath: instancePath + "/sync/backoffInitialSeconds", schemaPath: "#/properties/sync/properties/backoffInitialSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                return false;
                                              }
                                              if (errors === _errs44) {
                                                if (typeof data20 == "number" && isFinite(data20)) {
                                                  if (data20 > 300 || isNaN(data20)) {
                                                    validate20.errors = [{ instancePath: instancePath + "/sync/backoffInitialSeconds", schemaPath: "#/properties/sync/properties/backoffInitialSeconds/maximum", keyword: "maximum", params: { comparison: "<=", limit: 300 }, message: "must be <= 300" }];
                                                    return false;
                                                  } else {
                                                    if (data20 < 10 || isNaN(data20)) {
                                                      validate20.errors = [{ instancePath: instancePath + "/sync/backoffInitialSeconds", schemaPath: "#/properties/sync/properties/backoffInitialSeconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 10 }, message: "must be >= 10" }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              }
                                              var valid3 = _errs44 === errors;
                                            } else {
                                              var valid3 = true;
                                            }
                                            if (valid3) {
                                              if (data15.backoffMaxSeconds !== void 0) {
                                                let data21 = data15.backoffMaxSeconds;
                                                const _errs46 = errors;
                                                if (!(typeof data21 == "number" && (!(data21 % 1) && !isNaN(data21)) && isFinite(data21))) {
                                                  validate20.errors = [{ instancePath: instancePath + "/sync/backoffMaxSeconds", schemaPath: "#/properties/sync/properties/backoffMaxSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs46) {
                                                  if (typeof data21 == "number" && isFinite(data21)) {
                                                    if (data21 > 3600 || isNaN(data21)) {
                                                      validate20.errors = [{ instancePath: instancePath + "/sync/backoffMaxSeconds", schemaPath: "#/properties/sync/properties/backoffMaxSeconds/maximum", keyword: "maximum", params: { comparison: "<=", limit: 3600 }, message: "must be <= 3600" }];
                                                      return false;
                                                    } else {
                                                      if (data21 < 60 || isNaN(data21)) {
                                                        validate20.errors = [{ instancePath: instancePath + "/sync/backoffMaxSeconds", schemaPath: "#/properties/sync/properties/backoffMaxSeconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 60 }, message: "must be >= 60" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid3 = _errs46 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data15.massChangeMaxFiles !== void 0) {
                                                  let data22 = data15.massChangeMaxFiles;
                                                  const _errs48 = errors;
                                                  if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22))) {
                                                    validate20.errors = [{ instancePath: instancePath + "/sync/massChangeMaxFiles", schemaPath: "#/properties/sync/properties/massChangeMaxFiles/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs48) {
                                                    if (typeof data22 == "number" && isFinite(data22)) {
                                                      if (data22 > 500 || isNaN(data22)) {
                                                        validate20.errors = [{ instancePath: instancePath + "/sync/massChangeMaxFiles", schemaPath: "#/properties/sync/properties/massChangeMaxFiles/maximum", keyword: "maximum", params: { comparison: "<=", limit: 500 }, message: "must be <= 500" }];
                                                        return false;
                                                      } else {
                                                        if (data22 < 5 || isNaN(data22)) {
                                                          validate20.errors = [{ instancePath: instancePath + "/sync/massChangeMaxFiles", schemaPath: "#/properties/sync/properties/massChangeMaxFiles/minimum", keyword: "minimum", params: { comparison: ">=", limit: 5 }, message: "must be >= 5" }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid3 = _errs48 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data15.massChangeMaxPercent !== void 0) {
                                                    let data23 = data15.massChangeMaxPercent;
                                                    const _errs50 = errors;
                                                    if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23))) {
                                                      validate20.errors = [{ instancePath: instancePath + "/sync/massChangeMaxPercent", schemaPath: "#/properties/sync/properties/massChangeMaxPercent/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs50) {
                                                      if (typeof data23 == "number" && isFinite(data23)) {
                                                        if (data23 > 100 || isNaN(data23)) {
                                                          validate20.errors = [{ instancePath: instancePath + "/sync/massChangeMaxPercent", schemaPath: "#/properties/sync/properties/massChangeMaxPercent/maximum", keyword: "maximum", params: { comparison: "<=", limit: 100 }, message: "must be <= 100" }];
                                                          return false;
                                                        } else {
                                                          if (data23 < 1 || isNaN(data23)) {
                                                            validate20.errors = [{ instancePath: instancePath + "/sync/massChangeMaxPercent", schemaPath: "#/properties/sync/properties/massChangeMaxPercent/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid3 = _errs50 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                  if (valid3) {
                                                    if (data15.maxFileSizeBytes !== void 0) {
                                                      let data24 = data15.maxFileSizeBytes;
                                                      const _errs52 = errors;
                                                      if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24))) {
                                                        validate20.errors = [{ instancePath: instancePath + "/sync/maxFileSizeBytes", schemaPath: "#/properties/sync/properties/maxFileSizeBytes/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs52) {
                                                        if (typeof data24 == "number" && isFinite(data24)) {
                                                          if (data24 > 52428800 || isNaN(data24)) {
                                                            validate20.errors = [{ instancePath: instancePath + "/sync/maxFileSizeBytes", schemaPath: "#/properties/sync/properties/maxFileSizeBytes/maximum", keyword: "maximum", params: { comparison: "<=", limit: 52428800 }, message: "must be <= 52428800" }];
                                                            return false;
                                                          } else {
                                                            if (data24 < 1048576 || isNaN(data24)) {
                                                              validate20.errors = [{ instancePath: instancePath + "/sync/maxFileSizeBytes", schemaPath: "#/properties/sync/properties/maxFileSizeBytes/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1048576 }, message: "must be >= 1048576" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid3 = _errs52 === errors;
                                                    } else {
                                                      var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                      if (data15.repoSizeWarnMb !== void 0) {
                                                        let data25 = data15.repoSizeWarnMb;
                                                        const _errs54 = errors;
                                                        if (!(typeof data25 == "number" && (!(data25 % 1) && !isNaN(data25)) && isFinite(data25))) {
                                                          validate20.errors = [{ instancePath: instancePath + "/sync/repoSizeWarnMb", schemaPath: "#/properties/sync/properties/repoSizeWarnMb/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                          return false;
                                                        }
                                                        if (errors === _errs54) {
                                                          if (typeof data25 == "number" && isFinite(data25)) {
                                                            if (data25 > 1e4 || isNaN(data25)) {
                                                              validate20.errors = [{ instancePath: instancePath + "/sync/repoSizeWarnMb", schemaPath: "#/properties/sync/properties/repoSizeWarnMb/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e4 }, message: "must be <= 10000" }];
                                                              return false;
                                                            } else {
                                                              if (data25 < 50 || isNaN(data25)) {
                                                                validate20.errors = [{ instancePath: instancePath + "/sync/repoSizeWarnMb", schemaPath: "#/properties/sync/properties/repoSizeWarnMb/minimum", keyword: "minimum", params: { comparison: ">=", limit: 50 }, message: "must be >= 50" }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        }
                                                        var valid3 = _errs54 === errors;
                                                      } else {
                                                        var valid3 = true;
                                                      }
                                                      if (valid3) {
                                                        if (data15.repoSizeErrorMb !== void 0) {
                                                          let data26 = data15.repoSizeErrorMb;
                                                          const _errs56 = errors;
                                                          if (!(typeof data26 == "number" && (!(data26 % 1) && !isNaN(data26)) && isFinite(data26))) {
                                                            validate20.errors = [{ instancePath: instancePath + "/sync/repoSizeErrorMb", schemaPath: "#/properties/sync/properties/repoSizeErrorMb/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs56) {
                                                            if (typeof data26 == "number" && isFinite(data26)) {
                                                              if (data26 > 2e4 || isNaN(data26)) {
                                                                validate20.errors = [{ instancePath: instancePath + "/sync/repoSizeErrorMb", schemaPath: "#/properties/sync/properties/repoSizeErrorMb/maximum", keyword: "maximum", params: { comparison: "<=", limit: 2e4 }, message: "must be <= 20000" }];
                                                                return false;
                                                              } else {
                                                                if (data26 < 100 || isNaN(data26)) {
                                                                  validate20.errors = [{ instancePath: instancePath + "/sync/repoSizeErrorMb", schemaPath: "#/properties/sync/properties/repoSizeErrorMb/minimum", keyword: "minimum", params: { comparison: ">=", limit: 100 }, message: "must be >= 100" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid3 = _errs56 === errors;
                                                        } else {
                                                          var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                          if (data15.blockedPatterns !== void 0) {
                                                            let data27 = data15.blockedPatterns;
                                                            const _errs58 = errors;
                                                            if (errors === _errs58) {
                                                              if (Array.isArray(data27)) {
                                                                var valid4 = true;
                                                                const len0 = data27.length;
                                                                for (let i0 = 0; i0 < len0; i0++) {
                                                                  let data28 = data27[i0];
                                                                  const _errs60 = errors;
                                                                  if (errors === _errs60) {
                                                                    if (typeof data28 === "string") {
                                                                      if (func2(data28) < 2) {
                                                                        validate20.errors = [{ instancePath: instancePath + "/sync/blockedPatterns/" + i0, schemaPath: "#/properties/sync/properties/blockedPatterns/items/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                        return false;
                                                                      }
                                                                    } else {
                                                                      validate20.errors = [{ instancePath: instancePath + "/sync/blockedPatterns/" + i0, schemaPath: "#/properties/sync/properties/blockedPatterns/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid4 = _errs60 === errors;
                                                                  if (!valid4) {
                                                                    break;
                                                                  }
                                                                }
                                                                if (valid4) {
                                                                  let i1 = data27.length;
                                                                  let j0;
                                                                  if (i1 > 1) {
                                                                    const indices0 = {};
                                                                    for (; i1--; ) {
                                                                      let item0 = data27[i1];
                                                                      if (typeof item0 !== "string") {
                                                                        continue;
                                                                      }
                                                                      if (typeof indices0[item0] == "number") {
                                                                        j0 = indices0[item0];
                                                                        validate20.errors = [{ instancePath: instancePath + "/sync/blockedPatterns", schemaPath: "#/properties/sync/properties/blockedPatterns/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                                                        return false;
                                                                        break;
                                                                      }
                                                                      indices0[item0] = i1;
                                                                    }
                                                                  }
                                                                }
                                                              } else {
                                                                validate20.errors = [{ instancePath: instancePath + "/sync/blockedPatterns", schemaPath: "#/properties/sync/properties/blockedPatterns/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid3 = _errs58 === errors;
                                                          } else {
                                                            var valid3 = true;
                                                          }
                                                          if (valid3) {
                                                            if (data15.localOnlyFolders !== void 0) {
                                                              let data29 = data15.localOnlyFolders;
                                                              const _errs62 = errors;
                                                              if (errors === _errs62) {
                                                                if (Array.isArray(data29)) {
                                                                  var valid6 = true;
                                                                  const len1 = data29.length;
                                                                  for (let i2 = 0; i2 < len1; i2++) {
                                                                    let data30 = data29[i2];
                                                                    const _errs64 = errors;
                                                                    if (errors === _errs64) {
                                                                      if (typeof data30 === "string") {
                                                                        if (func2(data30) < 1) {
                                                                          validate20.errors = [{ instancePath: instancePath + "/sync/localOnlyFolders/" + i2, schemaPath: "#/properties/sync/properties/localOnlyFolders/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                          return false;
                                                                        }
                                                                      } else {
                                                                        validate20.errors = [{ instancePath: instancePath + "/sync/localOnlyFolders/" + i2, schemaPath: "#/properties/sync/properties/localOnlyFolders/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid6 = _errs64 === errors;
                                                                    if (!valid6) {
                                                                      break;
                                                                    }
                                                                  }
                                                                  if (valid6) {
                                                                    let i3 = data29.length;
                                                                    let j1;
                                                                    if (i3 > 1) {
                                                                      const indices1 = {};
                                                                      for (; i3--; ) {
                                                                        let item1 = data29[i3];
                                                                        if (typeof item1 !== "string") {
                                                                          continue;
                                                                        }
                                                                        if (typeof indices1[item1] == "number") {
                                                                          j1 = indices1[item1];
                                                                          validate20.errors = [{ instancePath: instancePath + "/sync/localOnlyFolders", schemaPath: "#/properties/sync/properties/localOnlyFolders/uniqueItems", keyword: "uniqueItems", params: { i: i3, j: j1 }, message: "must NOT have duplicate items (items ## " + j1 + " and " + i3 + " are identical)" }];
                                                                          return false;
                                                                          break;
                                                                        }
                                                                        indices1[item1] = i3;
                                                                      }
                                                                    }
                                                                  }
                                                                } else {
                                                                  validate20.errors = [{ instancePath: instancePath + "/sync/localOnlyFolders", schemaPath: "#/properties/sync/properties/localOnlyFolders/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid3 = _errs62 === errors;
                                                            } else {
                                                              var valid3 = true;
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              } else {
                                validate20.errors = [{ instancePath: instancePath + "/sync", schemaPath: "#/properties/sync/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                return false;
                              }
                            }
                            var valid0 = _errs33 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (data.updates !== void 0) {
                              let data31 = data.updates;
                              const _errs66 = errors;
                              if (errors === _errs66) {
                                if (data31 && typeof data31 == "object" && !Array.isArray(data31)) {
                                  let missing4;
                                  if (data31.releaseRepo === void 0 && (missing4 = "releaseRepo") || data31.releaseRefPrefix === void 0 && (missing4 = "releaseRefPrefix") || data31.checkIntervalHours === void 0 && (missing4 = "checkIntervalHours")) {
                                    validate20.errors = [{ instancePath: instancePath + "/updates", schemaPath: "#/properties/updates/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                    return false;
                                  } else {
                                    const _errs68 = errors;
                                    for (const key4 in data31) {
                                      if (!(key4 === "releaseRepo" || key4 === "releaseRefPrefix" || key4 === "checkIntervalHours" || key4 === "allowAutoUpdateMinorPatch" || key4 === "requireConfirmationForMajor")) {
                                        validate20.errors = [{ instancePath: instancePath + "/updates", schemaPath: "#/properties/updates/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                        return false;
                                        break;
                                      }
                                    }
                                    if (_errs68 === errors) {
                                      if (data31.releaseRepo !== void 0) {
                                        let data32 = data31.releaseRepo;
                                        const _errs69 = errors;
                                        if (errors === _errs69) {
                                          if (typeof data32 === "string") {
                                            if (!pattern5.test(data32)) {
                                              validate20.errors = [{ instancePath: instancePath + "/updates/releaseRepo", schemaPath: "#/properties/updates/properties/releaseRepo/pattern", keyword: "pattern", params: { pattern: "^[^/]+/[^/]+$" }, message: 'must match pattern "^[^/]+/[^/]+$"' }];
                                              return false;
                                            }
                                          } else {
                                            validate20.errors = [{ instancePath: instancePath + "/updates/releaseRepo", schemaPath: "#/properties/updates/properties/releaseRepo/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid8 = _errs69 === errors;
                                      } else {
                                        var valid8 = true;
                                      }
                                      if (valid8) {
                                        if (data31.releaseRefPrefix !== void 0) {
                                          let data33 = data31.releaseRefPrefix;
                                          const _errs71 = errors;
                                          if (errors === _errs71) {
                                            if (typeof data33 === "string") {
                                              if (func2(data33) < 1) {
                                                validate20.errors = [{ instancePath: instancePath + "/updates/releaseRefPrefix", schemaPath: "#/properties/updates/properties/releaseRefPrefix/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                return false;
                                              }
                                            } else {
                                              validate20.errors = [{ instancePath: instancePath + "/updates/releaseRefPrefix", schemaPath: "#/properties/updates/properties/releaseRefPrefix/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid8 = _errs71 === errors;
                                        } else {
                                          var valid8 = true;
                                        }
                                        if (valid8) {
                                          if (data31.checkIntervalHours !== void 0) {
                                            let data34 = data31.checkIntervalHours;
                                            const _errs73 = errors;
                                            if (!(typeof data34 == "number" && (!(data34 % 1) && !isNaN(data34)) && isFinite(data34))) {
                                              validate20.errors = [{ instancePath: instancePath + "/updates/checkIntervalHours", schemaPath: "#/properties/updates/properties/checkIntervalHours/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs73) {
                                              if (typeof data34 == "number" && isFinite(data34)) {
                                                if (data34 > 168 || isNaN(data34)) {
                                                  validate20.errors = [{ instancePath: instancePath + "/updates/checkIntervalHours", schemaPath: "#/properties/updates/properties/checkIntervalHours/maximum", keyword: "maximum", params: { comparison: "<=", limit: 168 }, message: "must be <= 168" }];
                                                  return false;
                                                } else {
                                                  if (data34 < 1 || isNaN(data34)) {
                                                    validate20.errors = [{ instancePath: instancePath + "/updates/checkIntervalHours", schemaPath: "#/properties/updates/properties/checkIntervalHours/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid8 = _errs73 === errors;
                                          } else {
                                            var valid8 = true;
                                          }
                                          if (valid8) {
                                            if (data31.allowAutoUpdateMinorPatch !== void 0) {
                                              const _errs75 = errors;
                                              if (typeof data31.allowAutoUpdateMinorPatch !== "boolean") {
                                                validate20.errors = [{ instancePath: instancePath + "/updates/allowAutoUpdateMinorPatch", schemaPath: "#/properties/updates/properties/allowAutoUpdateMinorPatch/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                return false;
                                              }
                                              var valid8 = _errs75 === errors;
                                            } else {
                                              var valid8 = true;
                                            }
                                            if (valid8) {
                                              if (data31.requireConfirmationForMajor !== void 0) {
                                                const _errs77 = errors;
                                                if (typeof data31.requireConfirmationForMajor !== "boolean") {
                                                  validate20.errors = [{ instancePath: instancePath + "/updates/requireConfirmationForMajor", schemaPath: "#/properties/updates/properties/requireConfirmationForMajor/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                  return false;
                                                }
                                                var valid8 = _errs77 === errors;
                                              } else {
                                                var valid8 = true;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                } else {
                                  validate20.errors = [{ instancePath: instancePath + "/updates", schemaPath: "#/properties/updates/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                  return false;
                                }
                              }
                              var valid0 = _errs66 === errors;
                            } else {
                              var valid0 = true;
                            }
                            if (valid0) {
                              if (data.publishing !== void 0) {
                                let data37 = data.publishing;
                                const _errs79 = errors;
                                if (errors === _errs79) {
                                  if (data37 && typeof data37 == "object" && !Array.isArray(data37)) {
                                    let missing5;
                                    if (data37.confluence === void 0 && (missing5 = "confluence") || data37.docx === void 0 && (missing5 = "docx")) {
                                      validate20.errors = [{ instancePath: instancePath + "/publishing", schemaPath: "#/properties/publishing/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                      return false;
                                    } else {
                                      const _errs81 = errors;
                                      for (const key5 in data37) {
                                        if (!(key5 === "confluence" || key5 === "docx")) {
                                          validate20.errors = [{ instancePath: instancePath + "/publishing", schemaPath: "#/properties/publishing/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                                          return false;
                                          break;
                                        }
                                      }
                                      if (_errs81 === errors) {
                                        if (data37.confluence !== void 0) {
                                          let data38 = data37.confluence;
                                          const _errs82 = errors;
                                          if (errors === _errs82) {
                                            if (data38 && typeof data38 == "object" && !Array.isArray(data38)) {
                                              let missing6;
                                              if (data38.enabled === void 0 && (missing6 = "enabled") || data38.baseUrl === void 0 && (missing6 = "baseUrl") || data38.deploymentType === void 0 && (missing6 = "deploymentType") || data38.allowedSpaces === void 0 && (missing6 = "allowedSpaces")) {
                                                validate20.errors = [{ instancePath: instancePath + "/publishing/confluence", schemaPath: "#/properties/publishing/properties/confluence/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" }];
                                                return false;
                                              } else {
                                                const _errs84 = errors;
                                                for (const key6 in data38) {
                                                  if (!(key6 === "enabled" || key6 === "baseUrl" || key6 === "deploymentType" || key6 === "allowedSpaces" || key6 === "requireTargetConfirmation" || key6 === "writeBackMetadata" || key6 === "prependOwnershipBanner" || key6 === "timeoutSeconds")) {
                                                    validate20.errors = [{ instancePath: instancePath + "/publishing/confluence", schemaPath: "#/properties/publishing/properties/confluence/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" }];
                                                    return false;
                                                    break;
                                                  }
                                                }
                                                if (_errs84 === errors) {
                                                  if (data38.enabled !== void 0) {
                                                    const _errs85 = errors;
                                                    if (typeof data38.enabled !== "boolean") {
                                                      validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/enabled", schemaPath: "#/properties/publishing/properties/confluence/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                      return false;
                                                    }
                                                    var valid10 = _errs85 === errors;
                                                  } else {
                                                    var valid10 = true;
                                                  }
                                                  if (valid10) {
                                                    if (data38.baseUrl !== void 0) {
                                                      let data40 = data38.baseUrl;
                                                      const _errs87 = errors;
                                                      if (errors === _errs87) {
                                                        if (errors === _errs87) {
                                                          if (typeof data40 === "string") {
                                                            if (!pattern7.test(data40)) {
                                                              validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/baseUrl", schemaPath: "#/properties/publishing/properties/confluence/properties/baseUrl/pattern", keyword: "pattern", params: { pattern: "^https://" }, message: 'must match pattern "^https://"' }];
                                                              return false;
                                                            } else {
                                                              if (!formats0(data40)) {
                                                                validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/baseUrl", schemaPath: "#/properties/publishing/properties/confluence/properties/baseUrl/format", keyword: "format", params: { format: "uri" }, message: 'must match format "uri"' }];
                                                                return false;
                                                              }
                                                            }
                                                          } else {
                                                            validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/baseUrl", schemaPath: "#/properties/publishing/properties/confluence/properties/baseUrl/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                      var valid10 = _errs87 === errors;
                                                    } else {
                                                      var valid10 = true;
                                                    }
                                                    if (valid10) {
                                                      if (data38.deploymentType !== void 0) {
                                                        let data41 = data38.deploymentType;
                                                        const _errs89 = errors;
                                                        if (typeof data41 !== "string") {
                                                          validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/deploymentType", schemaPath: "#/properties/publishing/properties/confluence/properties/deploymentType/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                        if (!(data41 === "datacenter" || data41 === "cloud")) {
                                                          validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/deploymentType", schemaPath: "#/properties/publishing/properties/confluence/properties/deploymentType/enum", keyword: "enum", params: { allowedValues: schema31.properties.publishing.properties.confluence.properties.deploymentType.enum }, message: "must be equal to one of the allowed values" }];
                                                          return false;
                                                        }
                                                        var valid10 = _errs89 === errors;
                                                      } else {
                                                        var valid10 = true;
                                                      }
                                                      if (valid10) {
                                                        if (data38.allowedSpaces !== void 0) {
                                                          let data42 = data38.allowedSpaces;
                                                          const _errs91 = errors;
                                                          if (errors === _errs91) {
                                                            if (Array.isArray(data42)) {
                                                              var valid11 = true;
                                                              const len2 = data42.length;
                                                              for (let i4 = 0; i4 < len2; i4++) {
                                                                let data43 = data42[i4];
                                                                const _errs93 = errors;
                                                                if (errors === _errs93) {
                                                                  if (typeof data43 === "string") {
                                                                    if (func2(data43) < 1) {
                                                                      validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/allowedSpaces/" + i4, schemaPath: "#/properties/publishing/properties/confluence/properties/allowedSpaces/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                      return false;
                                                                    }
                                                                  } else {
                                                                    validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/allowedSpaces/" + i4, schemaPath: "#/properties/publishing/properties/confluence/properties/allowedSpaces/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid11 = _errs93 === errors;
                                                                if (!valid11) {
                                                                  break;
                                                                }
                                                              }
                                                              if (valid11) {
                                                                let i5 = data42.length;
                                                                let j2;
                                                                if (i5 > 1) {
                                                                  const indices2 = {};
                                                                  for (; i5--; ) {
                                                                    let item2 = data42[i5];
                                                                    if (typeof item2 !== "string") {
                                                                      continue;
                                                                    }
                                                                    if (typeof indices2[item2] == "number") {
                                                                      j2 = indices2[item2];
                                                                      validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/allowedSpaces", schemaPath: "#/properties/publishing/properties/confluence/properties/allowedSpaces/uniqueItems", keyword: "uniqueItems", params: { i: i5, j: j2 }, message: "must NOT have duplicate items (items ## " + j2 + " and " + i5 + " are identical)" }];
                                                                      return false;
                                                                      break;
                                                                    }
                                                                    indices2[item2] = i5;
                                                                  }
                                                                }
                                                              }
                                                            } else {
                                                              validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/allowedSpaces", schemaPath: "#/properties/publishing/properties/confluence/properties/allowedSpaces/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid10 = _errs91 === errors;
                                                        } else {
                                                          var valid10 = true;
                                                        }
                                                        if (valid10) {
                                                          if (data38.requireTargetConfirmation !== void 0) {
                                                            const _errs95 = errors;
                                                            if (typeof data38.requireTargetConfirmation !== "boolean") {
                                                              validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/requireTargetConfirmation", schemaPath: "#/properties/publishing/properties/confluence/properties/requireTargetConfirmation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                              return false;
                                                            }
                                                            var valid10 = _errs95 === errors;
                                                          } else {
                                                            var valid10 = true;
                                                          }
                                                          if (valid10) {
                                                            if (data38.writeBackMetadata !== void 0) {
                                                              const _errs97 = errors;
                                                              if (typeof data38.writeBackMetadata !== "boolean") {
                                                                validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/writeBackMetadata", schemaPath: "#/properties/publishing/properties/confluence/properties/writeBackMetadata/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                return false;
                                                              }
                                                              var valid10 = _errs97 === errors;
                                                            } else {
                                                              var valid10 = true;
                                                            }
                                                            if (valid10) {
                                                              if (data38.prependOwnershipBanner !== void 0) {
                                                                const _errs99 = errors;
                                                                if (typeof data38.prependOwnershipBanner !== "boolean") {
                                                                  validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/prependOwnershipBanner", schemaPath: "#/properties/publishing/properties/confluence/properties/prependOwnershipBanner/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                  return false;
                                                                }
                                                                var valid10 = _errs99 === errors;
                                                              } else {
                                                                var valid10 = true;
                                                              }
                                                              if (valid10) {
                                                                if (data38.timeoutSeconds !== void 0) {
                                                                  let data47 = data38.timeoutSeconds;
                                                                  const _errs101 = errors;
                                                                  if (!(typeof data47 == "number" && (!(data47 % 1) && !isNaN(data47)) && isFinite(data47))) {
                                                                    validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/timeoutSeconds", schemaPath: "#/properties/publishing/properties/confluence/properties/timeoutSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                    return false;
                                                                  }
                                                                  if (errors === _errs101) {
                                                                    if (typeof data47 == "number" && isFinite(data47)) {
                                                                      if (data47 > 300 || isNaN(data47)) {
                                                                        validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/timeoutSeconds", schemaPath: "#/properties/publishing/properties/confluence/properties/timeoutSeconds/maximum", keyword: "maximum", params: { comparison: "<=", limit: 300 }, message: "must be <= 300" }];
                                                                        return false;
                                                                      } else {
                                                                        if (data47 < 10 || isNaN(data47)) {
                                                                          validate20.errors = [{ instancePath: instancePath + "/publishing/confluence/timeoutSeconds", schemaPath: "#/properties/publishing/properties/confluence/properties/timeoutSeconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 10 }, message: "must be >= 10" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                  var valid10 = _errs101 === errors;
                                                                } else {
                                                                  var valid10 = true;
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            } else {
                                              validate20.errors = [{ instancePath: instancePath + "/publishing/confluence", schemaPath: "#/properties/publishing/properties/confluence/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                              return false;
                                            }
                                          }
                                          var valid9 = _errs82 === errors;
                                        } else {
                                          var valid9 = true;
                                        }
                                        if (valid9) {
                                          if (data37.docx !== void 0) {
                                            let data48 = data37.docx;
                                            const _errs103 = errors;
                                            if (errors === _errs103) {
                                              if (data48 && typeof data48 == "object" && !Array.isArray(data48)) {
                                                let missing7;
                                                if (data48.enabled === void 0 && (missing7 = "enabled") || data48.defaultTemplateId === void 0 && (missing7 = "defaultTemplateId") || data48.mandatoryClassificationFooter === void 0 && (missing7 = "mandatoryClassificationFooter") || data48.defaultClassification === void 0 && (missing7 = "defaultClassification")) {
                                                  validate20.errors = [{ instancePath: instancePath + "/publishing/docx", schemaPath: "#/properties/publishing/properties/docx/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" }];
                                                  return false;
                                                } else {
                                                  const _errs105 = errors;
                                                  for (const key7 in data48) {
                                                    if (!(key7 === "enabled" || key7 === "defaultTemplateId" || key7 === "mandatoryClassificationFooter" || key7 === "defaultClassification" || key7 === "timeoutSeconds")) {
                                                      validate20.errors = [{ instancePath: instancePath + "/publishing/docx", schemaPath: "#/properties/publishing/properties/docx/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key7 }, message: "must NOT have additional properties" }];
                                                      return false;
                                                      break;
                                                    }
                                                  }
                                                  if (_errs105 === errors) {
                                                    if (data48.enabled !== void 0) {
                                                      const _errs106 = errors;
                                                      if (typeof data48.enabled !== "boolean") {
                                                        validate20.errors = [{ instancePath: instancePath + "/publishing/docx/enabled", schemaPath: "#/properties/publishing/properties/docx/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                        return false;
                                                      }
                                                      var valid13 = _errs106 === errors;
                                                    } else {
                                                      var valid13 = true;
                                                    }
                                                    if (valid13) {
                                                      if (data48.defaultTemplateId !== void 0) {
                                                        let data50 = data48.defaultTemplateId;
                                                        const _errs108 = errors;
                                                        if (errors === _errs108) {
                                                          if (typeof data50 === "string") {
                                                            if (func2(data50) < 1) {
                                                              validate20.errors = [{ instancePath: instancePath + "/publishing/docx/defaultTemplateId", schemaPath: "#/properties/publishing/properties/docx/properties/defaultTemplateId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                              return false;
                                                            }
                                                          } else {
                                                            validate20.errors = [{ instancePath: instancePath + "/publishing/docx/defaultTemplateId", schemaPath: "#/properties/publishing/properties/docx/properties/defaultTemplateId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid13 = _errs108 === errors;
                                                      } else {
                                                        var valid13 = true;
                                                      }
                                                      if (valid13) {
                                                        if (data48.mandatoryClassificationFooter !== void 0) {
                                                          const _errs110 = errors;
                                                          if (typeof data48.mandatoryClassificationFooter !== "boolean") {
                                                            validate20.errors = [{ instancePath: instancePath + "/publishing/docx/mandatoryClassificationFooter", schemaPath: "#/properties/publishing/properties/docx/properties/mandatoryClassificationFooter/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                            return false;
                                                          }
                                                          var valid13 = _errs110 === errors;
                                                        } else {
                                                          var valid13 = true;
                                                        }
                                                        if (valid13) {
                                                          if (data48.defaultClassification !== void 0) {
                                                            let data52 = data48.defaultClassification;
                                                            const _errs112 = errors;
                                                            if (errors === _errs112) {
                                                              if (typeof data52 === "string") {
                                                                if (func2(data52) < 1) {
                                                                  validate20.errors = [{ instancePath: instancePath + "/publishing/docx/defaultClassification", schemaPath: "#/properties/publishing/properties/docx/properties/defaultClassification/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                  return false;
                                                                }
                                                              } else {
                                                                validate20.errors = [{ instancePath: instancePath + "/publishing/docx/defaultClassification", schemaPath: "#/properties/publishing/properties/docx/properties/defaultClassification/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid13 = _errs112 === errors;
                                                          } else {
                                                            var valid13 = true;
                                                          }
                                                          if (valid13) {
                                                            if (data48.timeoutSeconds !== void 0) {
                                                              let data53 = data48.timeoutSeconds;
                                                              const _errs114 = errors;
                                                              if (!(typeof data53 == "number" && (!(data53 % 1) && !isNaN(data53)) && isFinite(data53))) {
                                                                validate20.errors = [{ instancePath: instancePath + "/publishing/docx/timeoutSeconds", schemaPath: "#/properties/publishing/properties/docx/properties/timeoutSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                return false;
                                                              }
                                                              if (errors === _errs114) {
                                                                if (typeof data53 == "number" && isFinite(data53)) {
                                                                  if (data53 > 300 || isNaN(data53)) {
                                                                    validate20.errors = [{ instancePath: instancePath + "/publishing/docx/timeoutSeconds", schemaPath: "#/properties/publishing/properties/docx/properties/timeoutSeconds/maximum", keyword: "maximum", params: { comparison: "<=", limit: 300 }, message: "must be <= 300" }];
                                                                    return false;
                                                                  } else {
                                                                    if (data53 < 10 || isNaN(data53)) {
                                                                      validate20.errors = [{ instancePath: instancePath + "/publishing/docx/timeoutSeconds", schemaPath: "#/properties/publishing/properties/docx/properties/timeoutSeconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 10 }, message: "must be >= 10" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                              var valid13 = _errs114 === errors;
                                                            } else {
                                                              var valid13 = true;
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              } else {
                                                validate20.errors = [{ instancePath: instancePath + "/publishing/docx", schemaPath: "#/properties/publishing/properties/docx/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                              }
                                            }
                                            var valid9 = _errs103 === errors;
                                          } else {
                                            var valid9 = true;
                                          }
                                        }
                                      }
                                    }
                                  } else {
                                    validate20.errors = [{ instancePath: instancePath + "/publishing", schemaPath: "#/properties/publishing/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                    return false;
                                  }
                                }
                                var valid0 = _errs79 === errors;
                              } else {
                                var valid0 = true;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        } else {
          validate20.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
          return false;
        }
      }
      validate20.errors = vErrors;
      return errors === 0;
    }
    validate20.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
    exports2.validatePluginManifest = validate21;
    var schema32 = { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://internal.example.com/tkv/schemas/plugin-manifest.v1.schema.json", "title": "Team Knowledge Vault Signed Per-Channel Plugin & Runtime Manifest", "type": "object", "required": ["schemaVersion", "channel", "sequence", "generatedAt", "minObsidianVersion", "managedPlugins", "runtimeBinaries"], "additionalProperties": false, "properties": { "schemaVersion": { "const": 1 }, "channel": { "type": "string", "enum": ["stable", "pilot"] }, "sequence": { "type": "integer", "minimum": 1, "maximum": 9007199254740991, "description": "Strictly monotonic anti-replay counter signed inside plugin-manifest.<channel>.json.sig (R-3)." }, "generatedAt": { "type": "string", "format": "date-time" }, "expiresAt": { "type": "string", "format": "date-time", "description": "Optional freshness bound after which clients reject this manifest." }, "minObsidianVersion": { "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+$" }, "managedPlugins": { "type": "array", "minItems": 1, "items": { "type": "object", "required": ["id", "name", "version", "releaseRef", "required", "assets"], "additionalProperties": false, "properties": { "id": { "type": "string", "pattern": "^[a-z0-9-]+$" }, "name": { "type": "string", "minLength": 1 }, "version": { "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$" }, "previousVersion": { "type": ["string", "null"] }, "releaseRef": { "type": "string", "pattern": "^refs/tags/release/.+$" }, "required": { "type": "boolean", "description": "True if auto-enabled in community-plugins.json; false if managed optional team plugin." }, "assets": { "type": "object", "required": ["main.js", "manifest.json"], "additionalProperties": { "$ref": "#/$defs/checksummedGitAsset" } } } } }, "runtimeBinaries": { "type": "object", "required": ["tkv-publisher"], "additionalProperties": false, "properties": { "tkv-publisher": { "type": "object", "required": ["version", "minPluginVersion", "supportedProtocolVersions", "releaseRef", "platforms"], "additionalProperties": false, "properties": { "version": { "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$" }, "previousVersion": { "type": ["string", "null"] }, "minPluginVersion": { "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$" }, "supportedProtocolVersions": { "type": "array", "minItems": 1, "items": { "type": "integer", "minimum": 1 }, "uniqueItems": true }, "releaseRef": { "type": "string", "pattern": "^refs/tags/release/.+$" }, "platforms": { "type": "object", "additionalProperties": false, "properties": { "win32-x64": { "$ref": "#/$defs/platformBinary" }, "darwin-arm64": { "$ref": "#/$defs/platformBinary" }, "darwin-x64": { "$ref": "#/$defs/platformBinary" } } } } } } } }, "$defs": { "checksummedGitAsset": { "type": "object", "required": ["repoPath", "sha256"], "additionalProperties": false, "properties": { "repoPath": { "type": "string", "minLength": 1, "pattern": "^(?!/)[^.\\\\].*$" }, "sha256": { "type": "string", "pattern": "^[a-f0-9]{64}$" } } }, "platformBinary": { "type": "object", "required": ["filename", "repoPath", "entrypoint", "sha256"], "additionalProperties": false, "properties": { "filename": { "type": "string", "minLength": 1 }, "repoPath": { "type": "string", "minLength": 1, "pattern": "^(?!/)[^.\\\\].*$" }, "entrypoint": { "type": "string", "minLength": 1 }, "sha256": { "type": "string", "pattern": "^[a-f0-9]{64}$" } } } } };
    var formats2 = require_formats().fullFormats["date-time"];
    var pattern8 = new RegExp("^\\d+\\.\\d+\\.\\d+$", "u");
    var pattern9 = new RegExp("^[a-z0-9-]+$", "u");
    var pattern10 = new RegExp("^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$", "u");
    var pattern11 = new RegExp("^refs/tags/release/.+$", "u");
    var pattern12 = new RegExp("^(?!/)[^.\\\\].*$", "u");
    var pattern13 = new RegExp("^[a-f0-9]{64}$", "u");
    function validate21(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
      ;
      let vErrors = null;
      let errors = 0;
      const evaluated0 = validate21.evaluated;
      if (evaluated0.dynamicProps) {
        evaluated0.props = void 0;
      }
      if (evaluated0.dynamicItems) {
        evaluated0.items = void 0;
      }
      if (errors === 0) {
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing0;
          if (data.schemaVersion === void 0 && (missing0 = "schemaVersion") || data.channel === void 0 && (missing0 = "channel") || data.sequence === void 0 && (missing0 = "sequence") || data.generatedAt === void 0 && (missing0 = "generatedAt") || data.minObsidianVersion === void 0 && (missing0 = "minObsidianVersion") || data.managedPlugins === void 0 && (missing0 = "managedPlugins") || data.runtimeBinaries === void 0 && (missing0 = "runtimeBinaries")) {
            validate21.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
          } else {
            const _errs1 = errors;
            for (const key0 in data) {
              if (!(key0 === "schemaVersion" || key0 === "channel" || key0 === "sequence" || key0 === "generatedAt" || key0 === "expiresAt" || key0 === "minObsidianVersion" || key0 === "managedPlugins" || key0 === "runtimeBinaries")) {
                validate21.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                return false;
                break;
              }
            }
            if (_errs1 === errors) {
              if (data.schemaVersion !== void 0) {
                const _errs2 = errors;
                if (1 !== data.schemaVersion) {
                  validate21.errors = [{ instancePath: instancePath + "/schemaVersion", schemaPath: "#/properties/schemaVersion/const", keyword: "const", params: { allowedValue: 1 }, message: "must be equal to constant" }];
                  return false;
                }
                var valid0 = _errs2 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.channel !== void 0) {
                  let data1 = data.channel;
                  const _errs3 = errors;
                  if (typeof data1 !== "string") {
                    validate21.errors = [{ instancePath: instancePath + "/channel", schemaPath: "#/properties/channel/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (!(data1 === "stable" || data1 === "pilot")) {
                    validate21.errors = [{ instancePath: instancePath + "/channel", schemaPath: "#/properties/channel/enum", keyword: "enum", params: { allowedValues: schema32.properties.channel.enum }, message: "must be equal to one of the allowed values" }];
                    return false;
                  }
                  var valid0 = _errs3 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.sequence !== void 0) {
                    let data2 = data.sequence;
                    const _errs5 = errors;
                    if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                      validate21.errors = [{ instancePath: instancePath + "/sequence", schemaPath: "#/properties/sequence/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs5) {
                      if (typeof data2 == "number" && isFinite(data2)) {
                        if (data2 > 9007199254740991 || isNaN(data2)) {
                          validate21.errors = [{ instancePath: instancePath + "/sequence", schemaPath: "#/properties/sequence/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                          return false;
                        } else {
                          if (data2 < 1 || isNaN(data2)) {
                            validate21.errors = [{ instancePath: instancePath + "/sequence", schemaPath: "#/properties/sequence/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                            return false;
                          }
                        }
                      }
                    }
                    var valid0 = _errs5 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.generatedAt !== void 0) {
                      let data3 = data.generatedAt;
                      const _errs7 = errors;
                      if (errors === _errs7) {
                        if (errors === _errs7) {
                          if (typeof data3 === "string") {
                            if (!formats2.validate(data3)) {
                              validate21.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' }];
                              return false;
                            }
                          } else {
                            validate21.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                        }
                      }
                      var valid0 = _errs7 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.expiresAt !== void 0) {
                        let data4 = data.expiresAt;
                        const _errs9 = errors;
                        if (errors === _errs9) {
                          if (errors === _errs9) {
                            if (typeof data4 === "string") {
                              if (!formats2.validate(data4)) {
                                validate21.errors = [{ instancePath: instancePath + "/expiresAt", schemaPath: "#/properties/expiresAt/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' }];
                                return false;
                              }
                            } else {
                              validate21.errors = [{ instancePath: instancePath + "/expiresAt", schemaPath: "#/properties/expiresAt/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                              return false;
                            }
                          }
                        }
                        var valid0 = _errs9 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.minObsidianVersion !== void 0) {
                          let data5 = data.minObsidianVersion;
                          const _errs11 = errors;
                          if (errors === _errs11) {
                            if (typeof data5 === "string") {
                              if (!pattern8.test(data5)) {
                                validate21.errors = [{ instancePath: instancePath + "/minObsidianVersion", schemaPath: "#/properties/minObsidianVersion/pattern", keyword: "pattern", params: { pattern: "^\\d+\\.\\d+\\.\\d+$" }, message: 'must match pattern "^\\d+\\.\\d+\\.\\d+$"' }];
                                return false;
                              }
                            } else {
                              validate21.errors = [{ instancePath: instancePath + "/minObsidianVersion", schemaPath: "#/properties/minObsidianVersion/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                              return false;
                            }
                          }
                          var valid0 = _errs11 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.managedPlugins !== void 0) {
                            let data6 = data.managedPlugins;
                            const _errs13 = errors;
                            if (errors === _errs13) {
                              if (Array.isArray(data6)) {
                                if (data6.length < 1) {
                                  validate21.errors = [{ instancePath: instancePath + "/managedPlugins", schemaPath: "#/properties/managedPlugins/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }];
                                  return false;
                                } else {
                                  var valid1 = true;
                                  const len0 = data6.length;
                                  for (let i0 = 0; i0 < len0; i0++) {
                                    let data7 = data6[i0];
                                    const _errs15 = errors;
                                    if (errors === _errs15) {
                                      if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
                                        let missing1;
                                        if (data7.id === void 0 && (missing1 = "id") || data7.name === void 0 && (missing1 = "name") || data7.version === void 0 && (missing1 = "version") || data7.releaseRef === void 0 && (missing1 = "releaseRef") || data7.required === void 0 && (missing1 = "required") || data7.assets === void 0 && (missing1 = "assets")) {
                                          validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0, schemaPath: "#/properties/managedPlugins/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                          return false;
                                        } else {
                                          const _errs17 = errors;
                                          for (const key1 in data7) {
                                            if (!(key1 === "id" || key1 === "name" || key1 === "version" || key1 === "previousVersion" || key1 === "releaseRef" || key1 === "required" || key1 === "assets")) {
                                              validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0, schemaPath: "#/properties/managedPlugins/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                                              return false;
                                              break;
                                            }
                                          }
                                          if (_errs17 === errors) {
                                            if (data7.id !== void 0) {
                                              let data8 = data7.id;
                                              const _errs18 = errors;
                                              if (errors === _errs18) {
                                                if (typeof data8 === "string") {
                                                  if (!pattern9.test(data8)) {
                                                    validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/id", schemaPath: "#/properties/managedPlugins/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9-]+$" }, message: 'must match pattern "^[a-z0-9-]+$"' }];
                                                    return false;
                                                  }
                                                } else {
                                                  validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/id", schemaPath: "#/properties/managedPlugins/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid2 = _errs18 === errors;
                                            } else {
                                              var valid2 = true;
                                            }
                                            if (valid2) {
                                              if (data7.name !== void 0) {
                                                let data9 = data7.name;
                                                const _errs20 = errors;
                                                if (errors === _errs20) {
                                                  if (typeof data9 === "string") {
                                                    if (func2(data9) < 1) {
                                                      validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/name", schemaPath: "#/properties/managedPlugins/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                      return false;
                                                    }
                                                  } else {
                                                    validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/name", schemaPath: "#/properties/managedPlugins/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid2 = _errs20 === errors;
                                              } else {
                                                var valid2 = true;
                                              }
                                              if (valid2) {
                                                if (data7.version !== void 0) {
                                                  let data10 = data7.version;
                                                  const _errs22 = errors;
                                                  if (errors === _errs22) {
                                                    if (typeof data10 === "string") {
                                                      if (!pattern10.test(data10)) {
                                                        validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/version", schemaPath: "#/properties/managedPlugins/items/properties/version/pattern", keyword: "pattern", params: { pattern: "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$" }, message: 'must match pattern "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$"' }];
                                                        return false;
                                                      }
                                                    } else {
                                                      validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/version", schemaPath: "#/properties/managedPlugins/items/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid2 = _errs22 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                                if (valid2) {
                                                  if (data7.previousVersion !== void 0) {
                                                    let data11 = data7.previousVersion;
                                                    const _errs24 = errors;
                                                    if (typeof data11 !== "string" && data11 !== null) {
                                                      validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/previousVersion", schemaPath: "#/properties/managedPlugins/items/properties/previousVersion/type", keyword: "type", params: { type: schema32.properties.managedPlugins.items.properties.previousVersion.type }, message: "must be string,null" }];
                                                      return false;
                                                    }
                                                    var valid2 = _errs24 === errors;
                                                  } else {
                                                    var valid2 = true;
                                                  }
                                                  if (valid2) {
                                                    if (data7.releaseRef !== void 0) {
                                                      let data12 = data7.releaseRef;
                                                      const _errs26 = errors;
                                                      if (errors === _errs26) {
                                                        if (typeof data12 === "string") {
                                                          if (!pattern11.test(data12)) {
                                                            validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/releaseRef", schemaPath: "#/properties/managedPlugins/items/properties/releaseRef/pattern", keyword: "pattern", params: { pattern: "^refs/tags/release/.+$" }, message: 'must match pattern "^refs/tags/release/.+$"' }];
                                                            return false;
                                                          }
                                                        } else {
                                                          validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/releaseRef", schemaPath: "#/properties/managedPlugins/items/properties/releaseRef/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid2 = _errs26 === errors;
                                                    } else {
                                                      var valid2 = true;
                                                    }
                                                    if (valid2) {
                                                      if (data7.required !== void 0) {
                                                        const _errs28 = errors;
                                                        if (typeof data7.required !== "boolean") {
                                                          validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/required", schemaPath: "#/properties/managedPlugins/items/properties/required/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                          return false;
                                                        }
                                                        var valid2 = _errs28 === errors;
                                                      } else {
                                                        var valid2 = true;
                                                      }
                                                      if (valid2) {
                                                        if (data7.assets !== void 0) {
                                                          let data14 = data7.assets;
                                                          const _errs30 = errors;
                                                          if (errors === _errs30) {
                                                            if (data14 && typeof data14 == "object" && !Array.isArray(data14)) {
                                                              let missing2;
                                                              if (data14["main.js"] === void 0 && (missing2 = "main.js") || data14["manifest.json"] === void 0 && (missing2 = "manifest.json")) {
                                                                validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets", schemaPath: "#/properties/managedPlugins/items/properties/assets/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                                                return false;
                                                              } else {
                                                                for (const key2 in data14) {
                                                                  let data15 = data14[key2];
                                                                  const _errs33 = errors;
                                                                  const _errs34 = errors;
                                                                  if (errors === _errs34) {
                                                                    if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
                                                                      let missing3;
                                                                      if (data15.repoPath === void 0 && (missing3 = "repoPath") || data15.sha256 === void 0 && (missing3 = "sha256")) {
                                                                        validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/checksummedGitAsset/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                                                        return false;
                                                                      } else {
                                                                        const _errs36 = errors;
                                                                        for (const key3 in data15) {
                                                                          if (!(key3 === "repoPath" || key3 === "sha256")) {
                                                                            validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/checksummedGitAsset/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                                                            return false;
                                                                            break;
                                                                          }
                                                                        }
                                                                        if (_errs36 === errors) {
                                                                          if (data15.repoPath !== void 0) {
                                                                            let data16 = data15.repoPath;
                                                                            const _errs37 = errors;
                                                                            if (errors === _errs37) {
                                                                              if (typeof data16 === "string") {
                                                                                if (func2(data16) < 1) {
                                                                                  validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/repoPath", schemaPath: "#/$defs/checksummedGitAsset/properties/repoPath/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                  return false;
                                                                                } else {
                                                                                  if (!pattern12.test(data16)) {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/repoPath", schemaPath: "#/$defs/checksummedGitAsset/properties/repoPath/pattern", keyword: "pattern", params: { pattern: "^(?!/)[^.\\\\].*$" }, message: 'must match pattern "^(?!/)[^.\\\\].*$"' }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                              } else {
                                                                                validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/repoPath", schemaPath: "#/$defs/checksummedGitAsset/properties/repoPath/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                              }
                                                                            }
                                                                            var valid5 = _errs37 === errors;
                                                                          } else {
                                                                            var valid5 = true;
                                                                          }
                                                                          if (valid5) {
                                                                            if (data15.sha256 !== void 0) {
                                                                              let data17 = data15.sha256;
                                                                              const _errs39 = errors;
                                                                              if (errors === _errs39) {
                                                                                if (typeof data17 === "string") {
                                                                                  if (!pattern13.test(data17)) {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/sha256", schemaPath: "#/$defs/checksummedGitAsset/properties/sha256/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                                                                                    return false;
                                                                                  }
                                                                                } else {
                                                                                  validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/sha256", schemaPath: "#/$defs/checksummedGitAsset/properties/sha256/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                  return false;
                                                                                }
                                                                              }
                                                                              var valid5 = _errs39 === errors;
                                                                            } else {
                                                                              var valid5 = true;
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/checksummedGitAsset/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid3 = _errs33 === errors;
                                                                  if (!valid3) {
                                                                    break;
                                                                  }
                                                                }
                                                              }
                                                            } else {
                                                              validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0 + "/assets", schemaPath: "#/properties/managedPlugins/items/properties/assets/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid2 = _errs30 === errors;
                                                        } else {
                                                          var valid2 = true;
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      } else {
                                        validate21.errors = [{ instancePath: instancePath + "/managedPlugins/" + i0, schemaPath: "#/properties/managedPlugins/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                      }
                                    }
                                    var valid1 = _errs15 === errors;
                                    if (!valid1) {
                                      break;
                                    }
                                  }
                                }
                              } else {
                                validate21.errors = [{ instancePath: instancePath + "/managedPlugins", schemaPath: "#/properties/managedPlugins/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                return false;
                              }
                            }
                            var valid0 = _errs13 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (data.runtimeBinaries !== void 0) {
                              let data18 = data.runtimeBinaries;
                              const _errs41 = errors;
                              if (errors === _errs41) {
                                if (data18 && typeof data18 == "object" && !Array.isArray(data18)) {
                                  let missing4;
                                  if (data18["tkv-publisher"] === void 0 && (missing4 = "tkv-publisher")) {
                                    validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries", schemaPath: "#/properties/runtimeBinaries/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                    return false;
                                  } else {
                                    const _errs43 = errors;
                                    for (const key4 in data18) {
                                      if (!(key4 === "tkv-publisher")) {
                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries", schemaPath: "#/properties/runtimeBinaries/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                        return false;
                                        break;
                                      }
                                    }
                                    if (_errs43 === errors) {
                                      if (data18["tkv-publisher"] !== void 0) {
                                        let data19 = data18["tkv-publisher"];
                                        const _errs44 = errors;
                                        if (errors === _errs44) {
                                          if (data19 && typeof data19 == "object" && !Array.isArray(data19)) {
                                            let missing5;
                                            if (data19.version === void 0 && (missing5 = "version") || data19.minPluginVersion === void 0 && (missing5 = "minPluginVersion") || data19.supportedProtocolVersions === void 0 && (missing5 = "supportedProtocolVersions") || data19.releaseRef === void 0 && (missing5 = "releaseRef") || data19.platforms === void 0 && (missing5 = "platforms")) {
                                              validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                              return false;
                                            } else {
                                              const _errs46 = errors;
                                              for (const key5 in data19) {
                                                if (!(key5 === "version" || key5 === "previousVersion" || key5 === "minPluginVersion" || key5 === "supportedProtocolVersions" || key5 === "releaseRef" || key5 === "platforms")) {
                                                  validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                                                  return false;
                                                  break;
                                                }
                                              }
                                              if (_errs46 === errors) {
                                                if (data19.version !== void 0) {
                                                  let data20 = data19.version;
                                                  const _errs47 = errors;
                                                  if (errors === _errs47) {
                                                    if (typeof data20 === "string") {
                                                      if (!pattern10.test(data20)) {
                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/version", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/version/pattern", keyword: "pattern", params: { pattern: "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$" }, message: 'must match pattern "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$"' }];
                                                        return false;
                                                      }
                                                    } else {
                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/version", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid7 = _errs47 === errors;
                                                } else {
                                                  var valid7 = true;
                                                }
                                                if (valid7) {
                                                  if (data19.previousVersion !== void 0) {
                                                    let data21 = data19.previousVersion;
                                                    const _errs49 = errors;
                                                    if (typeof data21 !== "string" && data21 !== null) {
                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/previousVersion", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/previousVersion/type", keyword: "type", params: { type: schema32.properties.runtimeBinaries.properties["tkv-publisher"].properties.previousVersion.type }, message: "must be string,null" }];
                                                      return false;
                                                    }
                                                    var valid7 = _errs49 === errors;
                                                  } else {
                                                    var valid7 = true;
                                                  }
                                                  if (valid7) {
                                                    if (data19.minPluginVersion !== void 0) {
                                                      let data22 = data19.minPluginVersion;
                                                      const _errs51 = errors;
                                                      if (errors === _errs51) {
                                                        if (typeof data22 === "string") {
                                                          if (!pattern10.test(data22)) {
                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/minPluginVersion", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/minPluginVersion/pattern", keyword: "pattern", params: { pattern: "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$" }, message: 'must match pattern "^\\d+\\.\\d+\\.\\d+([-.][a-zA-Z0-9.]+)?$"' }];
                                                            return false;
                                                          }
                                                        } else {
                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/minPluginVersion", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/minPluginVersion/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid7 = _errs51 === errors;
                                                    } else {
                                                      var valid7 = true;
                                                    }
                                                    if (valid7) {
                                                      if (data19.supportedProtocolVersions !== void 0) {
                                                        let data23 = data19.supportedProtocolVersions;
                                                        const _errs53 = errors;
                                                        if (errors === _errs53) {
                                                          if (Array.isArray(data23)) {
                                                            if (data23.length < 1) {
                                                              validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/supportedProtocolVersions", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/supportedProtocolVersions/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }];
                                                              return false;
                                                            } else {
                                                              var valid8 = true;
                                                              const len1 = data23.length;
                                                              for (let i1 = 0; i1 < len1; i1++) {
                                                                let data24 = data23[i1];
                                                                const _errs55 = errors;
                                                                if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24))) {
                                                                  validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/supportedProtocolVersions/" + i1, schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/supportedProtocolVersions/items/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                  return false;
                                                                }
                                                                if (errors === _errs55) {
                                                                  if (typeof data24 == "number" && isFinite(data24)) {
                                                                    if (data24 < 1 || isNaN(data24)) {
                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/supportedProtocolVersions/" + i1, schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/supportedProtocolVersions/items/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                }
                                                                var valid8 = _errs55 === errors;
                                                                if (!valid8) {
                                                                  break;
                                                                }
                                                              }
                                                              if (valid8) {
                                                                let i2 = data23.length;
                                                                let j0;
                                                                if (i2 > 1) {
                                                                  const indices0 = {};
                                                                  for (; i2--; ) {
                                                                    let item0 = data23[i2];
                                                                    if (!(typeof item0 == "number" && (!(item0 % 1) && !isNaN(item0)) && isFinite(item0))) {
                                                                      continue;
                                                                    }
                                                                    if (typeof indices0[item0] == "number") {
                                                                      j0 = indices0[item0];
                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/supportedProtocolVersions", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/supportedProtocolVersions/uniqueItems", keyword: "uniqueItems", params: { i: i2, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i2 + " are identical)" }];
                                                                      return false;
                                                                      break;
                                                                    }
                                                                    indices0[item0] = i2;
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          } else {
                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/supportedProtocolVersions", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/supportedProtocolVersions/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid7 = _errs53 === errors;
                                                      } else {
                                                        var valid7 = true;
                                                      }
                                                      if (valid7) {
                                                        if (data19.releaseRef !== void 0) {
                                                          let data25 = data19.releaseRef;
                                                          const _errs57 = errors;
                                                          if (errors === _errs57) {
                                                            if (typeof data25 === "string") {
                                                              if (!pattern11.test(data25)) {
                                                                validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/releaseRef", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/releaseRef/pattern", keyword: "pattern", params: { pattern: "^refs/tags/release/.+$" }, message: 'must match pattern "^refs/tags/release/.+$"' }];
                                                                return false;
                                                              }
                                                            } else {
                                                              validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/releaseRef", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/releaseRef/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid7 = _errs57 === errors;
                                                        } else {
                                                          var valid7 = true;
                                                        }
                                                        if (valid7) {
                                                          if (data19.platforms !== void 0) {
                                                            let data26 = data19.platforms;
                                                            const _errs59 = errors;
                                                            if (errors === _errs59) {
                                                              if (data26 && typeof data26 == "object" && !Array.isArray(data26)) {
                                                                const _errs61 = errors;
                                                                for (const key6 in data26) {
                                                                  if (!(key6 === "win32-x64" || key6 === "darwin-arm64" || key6 === "darwin-x64")) {
                                                                    validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/platforms/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" }];
                                                                    return false;
                                                                    break;
                                                                  }
                                                                }
                                                                if (_errs61 === errors) {
                                                                  if (data26["win32-x64"] !== void 0) {
                                                                    let data27 = data26["win32-x64"];
                                                                    const _errs62 = errors;
                                                                    const _errs63 = errors;
                                                                    if (errors === _errs63) {
                                                                      if (data27 && typeof data27 == "object" && !Array.isArray(data27)) {
                                                                        let missing6;
                                                                        if (data27.filename === void 0 && (missing6 = "filename") || data27.repoPath === void 0 && (missing6 = "repoPath") || data27.entrypoint === void 0 && (missing6 = "entrypoint") || data27.sha256 === void 0 && (missing6 = "sha256")) {
                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64", schemaPath: "#/$defs/platformBinary/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" }];
                                                                          return false;
                                                                        } else {
                                                                          const _errs65 = errors;
                                                                          for (const key7 in data27) {
                                                                            if (!(key7 === "filename" || key7 === "repoPath" || key7 === "entrypoint" || key7 === "sha256")) {
                                                                              validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64", schemaPath: "#/$defs/platformBinary/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key7 }, message: "must NOT have additional properties" }];
                                                                              return false;
                                                                              break;
                                                                            }
                                                                          }
                                                                          if (_errs65 === errors) {
                                                                            if (data27.filename !== void 0) {
                                                                              let data28 = data27.filename;
                                                                              const _errs66 = errors;
                                                                              if (errors === _errs66) {
                                                                                if (typeof data28 === "string") {
                                                                                  if (func2(data28) < 1) {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/filename", schemaPath: "#/$defs/platformBinary/properties/filename/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                    return false;
                                                                                  }
                                                                                } else {
                                                                                  validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/filename", schemaPath: "#/$defs/platformBinary/properties/filename/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                  return false;
                                                                                }
                                                                              }
                                                                              var valid12 = _errs66 === errors;
                                                                            } else {
                                                                              var valid12 = true;
                                                                            }
                                                                            if (valid12) {
                                                                              if (data27.repoPath !== void 0) {
                                                                                let data29 = data27.repoPath;
                                                                                const _errs68 = errors;
                                                                                if (errors === _errs68) {
                                                                                  if (typeof data29 === "string") {
                                                                                    if (func2(data29) < 1) {
                                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                      return false;
                                                                                    } else {
                                                                                      if (!pattern12.test(data29)) {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/pattern", keyword: "pattern", params: { pattern: "^(?!/)[^.\\\\].*$" }, message: 'must match pattern "^(?!/)[^.\\\\].*$"' }];
                                                                                        return false;
                                                                                      }
                                                                                    }
                                                                                  } else {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                                var valid12 = _errs68 === errors;
                                                                              } else {
                                                                                var valid12 = true;
                                                                              }
                                                                              if (valid12) {
                                                                                if (data27.entrypoint !== void 0) {
                                                                                  let data30 = data27.entrypoint;
                                                                                  const _errs70 = errors;
                                                                                  if (errors === _errs70) {
                                                                                    if (typeof data30 === "string") {
                                                                                      if (func2(data30) < 1) {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/entrypoint", schemaPath: "#/$defs/platformBinary/properties/entrypoint/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                        return false;
                                                                                      }
                                                                                    } else {
                                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/entrypoint", schemaPath: "#/$defs/platformBinary/properties/entrypoint/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                      return false;
                                                                                    }
                                                                                  }
                                                                                  var valid12 = _errs70 === errors;
                                                                                } else {
                                                                                  var valid12 = true;
                                                                                }
                                                                                if (valid12) {
                                                                                  if (data27.sha256 !== void 0) {
                                                                                    let data31 = data27.sha256;
                                                                                    const _errs72 = errors;
                                                                                    if (errors === _errs72) {
                                                                                      if (typeof data31 === "string") {
                                                                                        if (!pattern13.test(data31)) {
                                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/sha256", schemaPath: "#/$defs/platformBinary/properties/sha256/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                                                                                          return false;
                                                                                        }
                                                                                      } else {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64/sha256", schemaPath: "#/$defs/platformBinary/properties/sha256/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                        return false;
                                                                                      }
                                                                                    }
                                                                                    var valid12 = _errs72 === errors;
                                                                                  } else {
                                                                                    var valid12 = true;
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      } else {
                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/win32-x64", schemaPath: "#/$defs/platformBinary/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid10 = _errs62 === errors;
                                                                  } else {
                                                                    var valid10 = true;
                                                                  }
                                                                  if (valid10) {
                                                                    if (data26["darwin-arm64"] !== void 0) {
                                                                      let data32 = data26["darwin-arm64"];
                                                                      const _errs74 = errors;
                                                                      const _errs75 = errors;
                                                                      if (errors === _errs75) {
                                                                        if (data32 && typeof data32 == "object" && !Array.isArray(data32)) {
                                                                          let missing7;
                                                                          if (data32.filename === void 0 && (missing7 = "filename") || data32.repoPath === void 0 && (missing7 = "repoPath") || data32.entrypoint === void 0 && (missing7 = "entrypoint") || data32.sha256 === void 0 && (missing7 = "sha256")) {
                                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64", schemaPath: "#/$defs/platformBinary/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" }];
                                                                            return false;
                                                                          } else {
                                                                            const _errs77 = errors;
                                                                            for (const key8 in data32) {
                                                                              if (!(key8 === "filename" || key8 === "repoPath" || key8 === "entrypoint" || key8 === "sha256")) {
                                                                                validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64", schemaPath: "#/$defs/platformBinary/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key8 }, message: "must NOT have additional properties" }];
                                                                                return false;
                                                                                break;
                                                                              }
                                                                            }
                                                                            if (_errs77 === errors) {
                                                                              if (data32.filename !== void 0) {
                                                                                let data33 = data32.filename;
                                                                                const _errs78 = errors;
                                                                                if (errors === _errs78) {
                                                                                  if (typeof data33 === "string") {
                                                                                    if (func2(data33) < 1) {
                                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/filename", schemaPath: "#/$defs/platformBinary/properties/filename/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                      return false;
                                                                                    }
                                                                                  } else {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/filename", schemaPath: "#/$defs/platformBinary/properties/filename/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                                var valid14 = _errs78 === errors;
                                                                              } else {
                                                                                var valid14 = true;
                                                                              }
                                                                              if (valid14) {
                                                                                if (data32.repoPath !== void 0) {
                                                                                  let data34 = data32.repoPath;
                                                                                  const _errs80 = errors;
                                                                                  if (errors === _errs80) {
                                                                                    if (typeof data34 === "string") {
                                                                                      if (func2(data34) < 1) {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                        return false;
                                                                                      } else {
                                                                                        if (!pattern12.test(data34)) {
                                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/pattern", keyword: "pattern", params: { pattern: "^(?!/)[^.\\\\].*$" }, message: 'must match pattern "^(?!/)[^.\\\\].*$"' }];
                                                                                          return false;
                                                                                        }
                                                                                      }
                                                                                    } else {
                                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                      return false;
                                                                                    }
                                                                                  }
                                                                                  var valid14 = _errs80 === errors;
                                                                                } else {
                                                                                  var valid14 = true;
                                                                                }
                                                                                if (valid14) {
                                                                                  if (data32.entrypoint !== void 0) {
                                                                                    let data35 = data32.entrypoint;
                                                                                    const _errs82 = errors;
                                                                                    if (errors === _errs82) {
                                                                                      if (typeof data35 === "string") {
                                                                                        if (func2(data35) < 1) {
                                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/entrypoint", schemaPath: "#/$defs/platformBinary/properties/entrypoint/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                          return false;
                                                                                        }
                                                                                      } else {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/entrypoint", schemaPath: "#/$defs/platformBinary/properties/entrypoint/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                        return false;
                                                                                      }
                                                                                    }
                                                                                    var valid14 = _errs82 === errors;
                                                                                  } else {
                                                                                    var valid14 = true;
                                                                                  }
                                                                                  if (valid14) {
                                                                                    if (data32.sha256 !== void 0) {
                                                                                      let data36 = data32.sha256;
                                                                                      const _errs84 = errors;
                                                                                      if (errors === _errs84) {
                                                                                        if (typeof data36 === "string") {
                                                                                          if (!pattern13.test(data36)) {
                                                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/sha256", schemaPath: "#/$defs/platformBinary/properties/sha256/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                                                                                            return false;
                                                                                          }
                                                                                        } else {
                                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64/sha256", schemaPath: "#/$defs/platformBinary/properties/sha256/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                          return false;
                                                                                        }
                                                                                      }
                                                                                      var valid14 = _errs84 === errors;
                                                                                    } else {
                                                                                      var valid14 = true;
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        } else {
                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-arm64", schemaPath: "#/$defs/platformBinary/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                      var valid10 = _errs74 === errors;
                                                                    } else {
                                                                      var valid10 = true;
                                                                    }
                                                                    if (valid10) {
                                                                      if (data26["darwin-x64"] !== void 0) {
                                                                        let data37 = data26["darwin-x64"];
                                                                        const _errs86 = errors;
                                                                        const _errs87 = errors;
                                                                        if (errors === _errs87) {
                                                                          if (data37 && typeof data37 == "object" && !Array.isArray(data37)) {
                                                                            let missing8;
                                                                            if (data37.filename === void 0 && (missing8 = "filename") || data37.repoPath === void 0 && (missing8 = "repoPath") || data37.entrypoint === void 0 && (missing8 = "entrypoint") || data37.sha256 === void 0 && (missing8 = "sha256")) {
                                                                              validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64", schemaPath: "#/$defs/platformBinary/required", keyword: "required", params: { missingProperty: missing8 }, message: "must have required property '" + missing8 + "'" }];
                                                                              return false;
                                                                            } else {
                                                                              const _errs89 = errors;
                                                                              for (const key9 in data37) {
                                                                                if (!(key9 === "filename" || key9 === "repoPath" || key9 === "entrypoint" || key9 === "sha256")) {
                                                                                  validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64", schemaPath: "#/$defs/platformBinary/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key9 }, message: "must NOT have additional properties" }];
                                                                                  return false;
                                                                                  break;
                                                                                }
                                                                              }
                                                                              if (_errs89 === errors) {
                                                                                if (data37.filename !== void 0) {
                                                                                  let data38 = data37.filename;
                                                                                  const _errs90 = errors;
                                                                                  if (errors === _errs90) {
                                                                                    if (typeof data38 === "string") {
                                                                                      if (func2(data38) < 1) {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/filename", schemaPath: "#/$defs/platformBinary/properties/filename/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                        return false;
                                                                                      }
                                                                                    } else {
                                                                                      validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/filename", schemaPath: "#/$defs/platformBinary/properties/filename/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                      return false;
                                                                                    }
                                                                                  }
                                                                                  var valid16 = _errs90 === errors;
                                                                                } else {
                                                                                  var valid16 = true;
                                                                                }
                                                                                if (valid16) {
                                                                                  if (data37.repoPath !== void 0) {
                                                                                    let data39 = data37.repoPath;
                                                                                    const _errs92 = errors;
                                                                                    if (errors === _errs92) {
                                                                                      if (typeof data39 === "string") {
                                                                                        if (func2(data39) < 1) {
                                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                          return false;
                                                                                        } else {
                                                                                          if (!pattern12.test(data39)) {
                                                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/pattern", keyword: "pattern", params: { pattern: "^(?!/)[^.\\\\].*$" }, message: 'must match pattern "^(?!/)[^.\\\\].*$"' }];
                                                                                            return false;
                                                                                          }
                                                                                        }
                                                                                      } else {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/repoPath", schemaPath: "#/$defs/platformBinary/properties/repoPath/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                        return false;
                                                                                      }
                                                                                    }
                                                                                    var valid16 = _errs92 === errors;
                                                                                  } else {
                                                                                    var valid16 = true;
                                                                                  }
                                                                                  if (valid16) {
                                                                                    if (data37.entrypoint !== void 0) {
                                                                                      let data40 = data37.entrypoint;
                                                                                      const _errs94 = errors;
                                                                                      if (errors === _errs94) {
                                                                                        if (typeof data40 === "string") {
                                                                                          if (func2(data40) < 1) {
                                                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/entrypoint", schemaPath: "#/$defs/platformBinary/properties/entrypoint/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                            return false;
                                                                                          }
                                                                                        } else {
                                                                                          validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/entrypoint", schemaPath: "#/$defs/platformBinary/properties/entrypoint/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                          return false;
                                                                                        }
                                                                                      }
                                                                                      var valid16 = _errs94 === errors;
                                                                                    } else {
                                                                                      var valid16 = true;
                                                                                    }
                                                                                    if (valid16) {
                                                                                      if (data37.sha256 !== void 0) {
                                                                                        let data41 = data37.sha256;
                                                                                        const _errs96 = errors;
                                                                                        if (errors === _errs96) {
                                                                                          if (typeof data41 === "string") {
                                                                                            if (!pattern13.test(data41)) {
                                                                                              validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/sha256", schemaPath: "#/$defs/platformBinary/properties/sha256/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                                                                                              return false;
                                                                                            }
                                                                                          } else {
                                                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64/sha256", schemaPath: "#/$defs/platformBinary/properties/sha256/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                            return false;
                                                                                          }
                                                                                        }
                                                                                        var valid16 = _errs96 === errors;
                                                                                      } else {
                                                                                        var valid16 = true;
                                                                                      }
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          } else {
                                                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms/darwin-x64", schemaPath: "#/$defs/platformBinary/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                            return false;
                                                                          }
                                                                        }
                                                                        var valid10 = _errs86 === errors;
                                                                      } else {
                                                                        var valid10 = true;
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              } else {
                                                                validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher/platforms", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/properties/platforms/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid7 = _errs59 === errors;
                                                          } else {
                                                            var valid7 = true;
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          } else {
                                            validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries/tkv-publisher", schemaPath: "#/properties/runtimeBinaries/properties/tkv-publisher/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                          }
                                        }
                                      }
                                    }
                                  }
                                } else {
                                  validate21.errors = [{ instancePath: instancePath + "/runtimeBinaries", schemaPath: "#/properties/runtimeBinaries/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                  return false;
                                }
                              }
                              var valid0 = _errs41 === errors;
                            } else {
                              var valid0 = true;
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        } else {
          validate21.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
          return false;
        }
      }
      validate21.errors = vErrors;
      return errors === 0;
    }
    validate21.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  }
});

// src/cli.ts
var cli_exports = {};
__export(cli_exports, {
  main: () => main
});
module.exports = __toCommonJS(cli_exports);
init_define_TKV_TRUST_ANCHORS();
var import_node_path13 = require("node:path");

// src/args.ts
init_define_TKV_TRUST_ANCHORS();
var UsageError = class extends Error {
};
var USAGE = `Usage:
  tkv-bootstrap install --repo <owner>/<vault-repo> [--vault <path>] [--channel stable|pilot]
                        [--git-name <name> --git-email <email>] [--allow-cloud-sync-path]
  tkv-bootstrap repair --vault <path> [--rollback] [--allow-pinned]
  tkv-bootstrap --help | --version

Quit Obsidian before running either command.
Exit codes: 0 ok, 2 usage, 10 prerequisite, 11 clone, 12 signature/config, 13 release,
            14 Obsidian running, 15 update journal, 16 tkv-publisher health.`;
function takeValue(argv, i, flag) {
  const v = argv[i + 1];
  if (v === void 0 || v.startsWith("--")) throw new UsageError(`${flag} requires a value`);
  return v;
}
var INSTALL_ONLY = /* @__PURE__ */ new Set(["--channel", "--repo", "--git-name", "--git-email", "--allow-cloud-sync-path"]);
function parseArgs(argv) {
  const args = [...argv];
  const first = args[0];
  if (first === void 0 || first === "--help" || first === "-h" || first === "help") return { mode: "help" };
  if (first === "--version" || first === "-v") return { mode: "version" };
  if (first !== "install" && first !== "repair") throw new UsageError(`Unknown command: ${first}`);
  const rest = args.slice(1);
  let vault = null;
  let channel = "stable";
  let rollback = false;
  let allowPinned = false;
  let repo = null;
  let gitName = null;
  let gitEmail = null;
  let allowCloudSyncPath = false;
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (INSTALL_ONLY.has(a) && first !== "install") throw new UsageError(`${a} is only valid for install`);
    switch (a) {
      case "--vault":
        vault = takeValue(rest, i, a);
        i++;
        break;
      case "--channel": {
        const c = takeValue(rest, i, a);
        if (c !== "stable" && c !== "pilot") throw new UsageError(`--channel must be stable or pilot, got ${c}`);
        channel = c;
        i++;
        break;
      }
      case "--repo":
        repo = takeValue(rest, i, a);
        i++;
        break;
      case "--git-name":
        gitName = takeValue(rest, i, a);
        i++;
        break;
      case "--git-email":
        gitEmail = takeValue(rest, i, a);
        i++;
        break;
      case "--allow-cloud-sync-path":
        allowCloudSyncPath = true;
        break;
      case "--rollback":
        if (first !== "repair") throw new UsageError("--rollback is only valid for repair");
        rollback = true;
        break;
      case "--allow-pinned":
        if (first !== "repair") throw new UsageError("--allow-pinned is only valid for repair");
        allowPinned = true;
        break;
      default:
        throw new UsageError(`Unknown argument: ${a}`);
    }
  }
  if (first === "install") {
    if (repo === null) throw new UsageError("install requires --repo <owner>/<vault-repo>");
    return { mode: "install", vault, repo, channel, gitName, gitEmail, allowCloudSyncPath };
  }
  if (vault === null) throw new UsageError("repair requires --vault <path>");
  return { mode: "repair", vault, rollback, allowPinned };
}

// src/common.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs5 = require("node:fs");
var import_node_path4 = require("node:path");

// ../plugin/src/git/classifier.ts
init_define_TKV_TRUST_ANCHORS();

// ../plugin/src/git/runner.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_child_process = require("node:child_process");
var import_node_fs = require("node:fs");
var import_promises = require("node:fs/promises");
var MIN_GIT_VERSION = { major: 2, minor: 38, patch: 0 };
var LOCAL_GIT_TIMEOUT_MS = 3e4;
var NETWORK_GIT_TIMEOUT_MS = 6e4;
var RECONNECT_GIT_TIMEOUT_MS = 12e4;
var DEFAULT_MAX_BUFFER_BYTES = 64 * 1024 * 1024;
var KILL_GRACE_MS = 2e3;
function isAbsoluteExecutablePath(candidate, platform = process.platform) {
  const trimmed = candidate.trim();
  if (trimmed === "" || trimmed.includes("\0")) {
    return false;
  }
  if (trimmed.startsWith("\\\\") || trimmed.startsWith("//")) {
    return false;
  }
  if (platform === "win32") {
    return /^[A-Za-z]:[\\/]/.test(trimmed);
  }
  return trimmed.startsWith("/");
}
function normalizePathForCompare(p, platform) {
  const unified = platform === "win32" ? p.replace(/\//g, "\\").replace(/\\+$/, "") : p.replace(/\/+$/, "");
  return platform === "win32" || platform === "darwin" ? unified.toLowerCase() : unified;
}
function isPathInsideDir(filePath, dirPath, platform = process.platform) {
  const sep2 = platform === "win32" ? "\\" : "/";
  const normFile = normalizePathForCompare(filePath, platform);
  const normDir = normalizePathForCompare(dirPath, platform);
  if (normDir === "") return false;
  return normFile === normDir || normFile.startsWith(`${normDir}${sep2}`);
}
function collectSafePathGitCandidates(env, platform, excludedDirs = []) {
  const rawPath = platform === "win32" ? env["PATH"] ?? env["Path"] ?? "" : env["PATH"] ?? "";
  const delimiter = platform === "win32" ? ";" : ":";
  const sep2 = platform === "win32" ? "\\" : "/";
  const exeName = platform === "win32" ? "git.exe" : "git";
  const candidates = [];
  for (const rawEntry of rawPath.split(delimiter)) {
    const entry = rawEntry.trim().replace(/^"(.*)"$/, "$1");
    if (entry === "" || entry === "." || entry === "..") {
      continue;
    }
    if (!isAbsoluteExecutablePath(entry, platform)) {
      continue;
    }
    const cleanDir = platform === "win32" ? entry.replace(/\//g, "\\").replace(/\\+$/, "") : entry.replace(/\/+$/, "");
    const candidate = `${cleanDir}${sep2}${exeName}`;
    if (excludedDirs.some((dir) => dir.trim() !== "" && isPathInsideDir(candidate, dir, platform))) {
      continue;
    }
    candidates.push(candidate);
  }
  return candidates;
}
function buildBaseGitConfigArgs(mode) {
  if (mode === "interactive") {
    return [
      "-c",
      "gc.auto=0",
      "-c",
      "merge.renames=true",
      "-c",
      "merge.renameLimit=2000"
    ];
  }
  return [
    "-c",
    "gc.auto=0",
    "-c",
    "core.askpass=",
    "-c",
    "credential.interactive=never",
    "-c",
    "merge.renames=true",
    "-c",
    "merge.renameLimit=2000"
  ];
}
function buildGitEnv(mode, extraEnv, baseEnv = process.env) {
  if (mode === "interactive") {
    return {
      ...baseEnv,
      GIT_TERMINAL_PROMPT: "0",
      GCM_INTERACTIVE: "always",
      GCM_GUI_PROMPT: "true",
      ...extraEnv
    };
  }
  return {
    ...baseEnv,
    GIT_TERMINAL_PROMPT: "0",
    GCM_INTERACTIVE: "never",
    GCM_GUI_PROMPT: "false",
    LC_ALL: "C",
    ...extraEnv
  };
}
function isGitVersionSupported(major, minor) {
  return major > MIN_GIT_VERSION.major || major === MIN_GIT_VERSION.major && minor >= MIN_GIT_VERSION.minor;
}
function parseGitVersion(rawOutput) {
  const trimmed = rawOutput.trim();
  const match = /\bgit version\s+(\d+)\.(\d+)(?:\.(\d+))?/i.exec(trimmed);
  if (!match || match[1] === void 0 || match[2] === void 0) {
    throw new GitVersionError(
      "GIT_VERSION_UNSUPPORTED",
      `Unable to parse Git version from output: ${trimmed || "(empty)"}`
    );
  }
  const major = Number.parseInt(match[1], 10);
  const minor = Number.parseInt(match[2], 10);
  const patch = match[3] !== void 0 ? Number.parseInt(match[3], 10) : 0;
  return {
    raw: trimmed,
    major,
    minor,
    patch,
    supported: isGitVersionSupported(major, minor)
  };
}
var GitVersionError = class extends Error {
  code;
  versionInfo;
  constructor(code, message, versionInfo) {
    super(message);
    this.name = "GitVersionError";
    this.code = code;
    if (versionInfo !== void 0) {
      this.versionInfo = versionInfo;
    }
  }
};
var GitMaxBufferError = class extends Error {
  stream;
  maxBufferBytes;
  constructor(stream, maxBufferBytes) {
    super(`Git ${stream} exceeded maxBufferBytes (${maxBufferBytes})`);
    this.name = "GitMaxBufferError";
    this.stream = stream;
    this.maxBufferBytes = maxBufferBytes;
  }
};
var GitRunner = class {
  gitBinaryPath;
  baseEnv;
  constructor(gitBinaryPath, baseEnv = process.env, platform = process.platform) {
    if (!isAbsoluteExecutablePath(gitBinaryPath, platform)) {
      throw new GitVersionError(
        "GIT_NOT_FOUND",
        `gitBinaryPath must be an absolute path (refusing bare or relative command "${gitBinaryPath}").`
      );
    }
    this.gitBinaryPath = gitBinaryPath;
    this.baseEnv = baseEnv;
  }
  async exec(args, options) {
    const mode = options.mode ?? "background";
    const includeBaseConfig = options.includeBaseConfig ?? true;
    const timeoutMs = options.timeoutMs ?? LOCAL_GIT_TIMEOUT_MS;
    const maxBufferBytes = options.maxBufferBytes ?? DEFAULT_MAX_BUFFER_BYTES;
    const fullArgs = includeBaseConfig ? [...buildBaseGitConfigArgs(mode), ...args] : [...args];
    const env = buildGitEnv(mode, options.env, this.baseEnv);
    const startedAt = Date.now();
    return new Promise((resolve6, reject) => {
      let settled = false;
      let timedOut = false;
      let killTimer;
      let timeoutTimer;
      const stdoutChunks = [];
      const stderrChunks = [];
      let stdoutLen = 0;
      let stderrLen = 0;
      const child = (0, import_node_child_process.spawn)(this.gitBinaryPath, fullArgs, {
        cwd: options.cwd,
        shell: false,
        env,
        windowsHide: true,
        stdio: ["pipe", "pipe", "pipe"]
      });
      const cleanupTimers = () => {
        if (timeoutTimer !== void 0) {
          clearTimeout(timeoutTimer);
          timeoutTimer = void 0;
        }
        if (killTimer !== void 0) {
          clearTimeout(killTimer);
          killTimer = void 0;
        }
        if (options.signal !== void 0) {
          options.signal.removeEventListener("abort", onAbort);
        }
      };
      const terminateChild = () => {
        if (child.exitCode === null && child.signalCode === null) {
          child.kill("SIGTERM");
          killTimer = setTimeout(() => {
            if (child.exitCode === null && child.signalCode === null) {
              child.kill("SIGKILL");
            }
          }, KILL_GRACE_MS);
          killTimer.unref();
        }
      };
      const onAbort = () => {
        timedOut = true;
        terminateChild();
      };
      if (options.signal !== void 0) {
        if (options.signal.aborted) {
          onAbort();
        } else {
          options.signal.addEventListener("abort", onAbort, { once: true });
        }
      }
      if (timeoutMs > 0 && Number.isFinite(timeoutMs)) {
        timeoutTimer = setTimeout(() => {
          timedOut = true;
          terminateChild();
        }, timeoutMs);
        timeoutTimer.unref();
      }
      child.stdout.on("data", (chunk) => {
        stdoutLen += chunk.length;
        if (stdoutLen > maxBufferBytes) {
          if (!settled) {
            settled = true;
            cleanupTimers();
            terminateChild();
            reject(new GitMaxBufferError("stdout", maxBufferBytes));
          }
          return;
        }
        stdoutChunks.push(chunk);
      });
      child.stderr.on("data", (chunk) => {
        stderrLen += chunk.length;
        if (stderrLen > maxBufferBytes) {
          if (!settled) {
            settled = true;
            cleanupTimers();
            terminateChild();
            reject(new GitMaxBufferError("stderr", maxBufferBytes));
          }
          return;
        }
        stderrChunks.push(chunk);
      });
      child.on("error", (err) => {
        if (settled) return;
        settled = true;
        cleanupTimers();
        reject(err);
      });
      child.on("close", (exitCode, signal) => {
        if (settled) return;
        settled = true;
        cleanupTimers();
        const stdoutBuffer = Buffer.concat(stdoutChunks, stdoutLen);
        const stderrBuffer = Buffer.concat(stderrChunks, stderrLen);
        resolve6({
          stdout: stdoutBuffer.toString("utf8"),
          stderr: stderrBuffer.toString("utf8"),
          stdoutBuffer,
          exitCode,
          signal,
          timedOut,
          durationMs: Date.now() - startedAt
        });
      });
      child.stdin.on("error", (err) => {
        if (err.code !== "EPIPE" && err.code !== "ERR_STREAM_DESTROYED") {
          if (!settled) {
            settled = true;
            cleanupTimers();
            terminateChild();
            reject(err);
          }
        }
      });
      if (options.stdin !== void 0) {
        child.stdin.end(options.stdin);
      } else {
        child.stdin.end();
      }
    });
  }
  /**
   * Verifies system Git exists and satisfies the hard `>= 2.38.0` requirement (P0-3).
   */
  async verifyVersion(cwd = process.cwd()) {
    let result;
    try {
      result = await this.exec(["--version"], {
        cwd,
        includeBaseConfig: false,
        timeoutMs: LOCAL_GIT_TIMEOUT_MS
      });
    } catch (err) {
      const errno = err;
      if (errno.code === "ENOENT") {
        throw new GitVersionError(
          "GIT_NOT_FOUND",
          `Git executable not found at "${this.gitBinaryPath}".`
        );
      }
      throw err;
    }
    if (result.exitCode !== 0) {
      throw new GitVersionError(
        "GIT_NOT_FOUND",
        `Git executable "${this.gitBinaryPath}" failed --version (exit ${String(result.exitCode)}): ${result.stderr.trim()}`
      );
    }
    const info = parseGitVersion(result.stdout);
    if (!info.supported) {
      throw new GitVersionError(
        "GIT_VERSION_UNSUPPORTED",
        `Git ${info.major}.${info.minor}.${info.patch} is unsupported; Git >= ${MIN_GIT_VERSION.major}.${MIN_GIT_VERSION.minor}.${MIN_GIT_VERSION.patch} is required for object-store merges.`,
        info
      );
    }
    return info;
  }
  /**
   * Runs `git maintenance run --auto` while idle (`S-9`, `02` §3.1).
   * Callers should hold the vault advisory lock before invoking.
   */
  async runAutoMaintenance(cwd) {
    return this.exec(["maintenance", "run", "--auto"], {
      cwd,
      mode: "background",
      timeoutMs: NETWORK_GIT_TIMEOUT_MS
    });
  }
};
async function defaultIsExecutable(filePath) {
  try {
    await (0, import_promises.access)(filePath, import_node_fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}
async function defaultHasXcodeClt() {
  return new Promise((resolve6) => {
    const child = (0, import_node_child_process.spawn)("/usr/bin/xcode-select", ["-p"], {
      shell: false,
      windowsHide: true,
      stdio: "ignore"
    });
    child.on("error", () => resolve6(false));
    child.on("close", (code) => resolve6(code === 0));
  });
}
async function resolveGitBinary(options = {}) {
  const platform = options.platform ?? process.platform;
  const env = options.env ?? process.env;
  const cwd = options.cwd ?? process.cwd();
  const isExecutable = options.isExecutable ?? defaultIsExecutable;
  const hasXcodeClt = options.hasXcodeClt ?? defaultHasXcodeClt;
  const verifyCandidate = options.verifyCandidate ?? ((binaryPath) => new GitRunner(binaryPath, env, platform).verifyVersion(cwd));
  const excludedDirs = [];
  if (options.vaultRoot !== void 0 && options.vaultRoot.trim() !== "") {
    excludedDirs.push(options.vaultRoot);
  }
  if (options.cwd !== void 0 && options.cwd.trim() !== "") {
    excludedDirs.push(options.cwd);
  }
  if (options.configuredPath !== void 0 && options.configuredPath.trim() !== "") {
    const configured = options.configuredPath.trim();
    if (!isAbsoluteExecutablePath(configured, platform)) {
      throw new GitVersionError(
        "GIT_NOT_FOUND",
        `Configured gitBinaryPath "${configured}" must be an absolute path.`
      );
    }
    if (excludedDirs.some((dir) => isPathInsideDir(configured, dir, platform))) {
      throw new GitVersionError(
        "GIT_NOT_FOUND",
        `Configured gitBinaryPath "${configured}" cannot reside inside the vault working tree.`
      );
    }
    const version = await verifyCandidate(configured);
    return { gitBinaryPath: configured, version };
  }
  const rawCandidates = [];
  const pathCandidates = collectSafePathGitCandidates(env, platform, excludedDirs);
  if (platform === "darwin") {
    rawCandidates.push("/opt/homebrew/bin/git", "/usr/local/bin/git");
    for (const p of pathCandidates) {
      if (p !== "/usr/bin/git") {
        rawCandidates.push(p);
      }
    }
    if (await hasXcodeClt()) {
      rawCandidates.push("/usr/bin/git");
    }
  } else if (platform === "win32") {
    const programFiles = env["ProgramFiles"] ?? "C:\\Program Files";
    const localAppData = env["LOCALAPPDATA"];
    rawCandidates.push(`${programFiles}\\Git\\cmd\\git.exe`);
    if (localAppData !== void 0 && localAppData !== "") {
      rawCandidates.push(`${localAppData}\\Programs\\Git\\cmd\\git.exe`);
    }
    rawCandidates.push(...pathCandidates);
  } else {
    rawCandidates.push("/usr/bin/git", "/usr/local/bin/git", ...pathCandidates);
  }
  const seen = /* @__PURE__ */ new Set();
  const candidates = [];
  for (const candidate of rawCandidates) {
    if (!isAbsoluteExecutablePath(candidate, platform)) continue;
    if (excludedDirs.some((dir) => isPathInsideDir(candidate, dir, platform))) continue;
    const key = normalizePathForCompare(candidate, platform);
    if (!seen.has(key)) {
      seen.add(key);
      candidates.push(candidate);
    }
  }
  let unsupportedError;
  for (const candidate of candidates) {
    if (!await isExecutable(candidate)) {
      continue;
    }
    try {
      const version = await verifyCandidate(candidate);
      return { gitBinaryPath: candidate, version };
    } catch (err) {
      if (err instanceof GitVersionError && err.code === "GIT_VERSION_UNSUPPORTED") {
        unsupportedError ??= err;
      }
    }
  }
  if (unsupportedError !== void 0) {
    throw unsupportedError;
  }
  throw new GitVersionError(
    "GIT_NOT_FOUND",
    `Could not locate a supported Git >= ${MIN_GIT_VERSION.major}.${MIN_GIT_VERSION.minor}.${MIN_GIT_VERSION.patch} binary on ${platform}.`
  );
}
var WINDOWS_LOCK_STDERR_PATTERN = /unable to unlink|unlink of file .* failed|EBUSY|EACCES/i;
function isTransientWindowsFileLockStderr(stderr) {
  if (WINDOWS_LOCK_STDERR_PATTERN.test(stderr)) {
    return true;
  }
  if (/\bPermission denied\b/i.test(stderr) && !/Permission to .+ denied|publickey/i.test(stderr)) {
    return true;
  }
  return false;
}

// ../plugin/src/git/classifier.ts
function sanitizeGitOutput(raw) {
  return raw.replace(
    /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g,
    "<redacted-private-key>"
  ).replace(/(https?:\/\/)([^\s/@:]+(?::[^\s/@]*)?)@/gi, "$1<redacted>@").replace(
    /((?:Proxy-)?Authorization\s*:\s*(?:Bearer|Basic|Token)\s+)[^\r\n\s]+/gi,
    "$1<redacted>"
  ).replace(/\b(?:gh[pousr]_[A-Za-z0-9_]{10,}|github_pat_[A-Za-z0-9_]{10,})\b/g, "<redacted-token>").trim();
}
function extractHttpStatus(stderr) {
  const patterns = [
    /returned error:\s*(\d{3})\b/i,
    /Received HTTP code\s+(\d{3})\b/i,
    /\bHTTP(?:\/\d(?:\.\d)?)?\s+(\d{3})\b/i,
    /\bstatus(?:\s+code)?[:\s]+(\d{3})\b/i
  ];
  for (const pattern of patterns) {
    const match = pattern.exec(stderr);
    if (match && match[1] !== void 0) {
      const code = Number.parseInt(match[1], 10);
      if (code >= 100 && code <= 599) {
        return code;
      }
    }
  }
  return void 0;
}
function extractLockedPath(stderr) {
  const patterns = [
    /unable to unlink old\s+'([^']+)'/i,
    /Unlink of file\s+'([^']+)'\s+failed/i,
    /(?:cannot|could not|failed to)\s+(?:open|unlink|rename|stat)\s+'([^']+)'/i,
    /(?:EBUSY|EACCES)[^']*,\s*(?:unlink|open|rename)\s+'([^']+)'/i,
    /'([^']+)':\s*Permission denied/i
  ];
  for (const pattern of patterns) {
    const match = pattern.exec(stderr);
    if (match && match[1] !== void 0 && match[1].trim() !== "") {
      return match[1].trim();
    }
  }
  return void 0;
}
function makeError(code, targetState, retryable, summary, remediation, detailsRedacted, exitCode, occurredAt, extra) {
  return {
    code,
    targetState,
    retryable,
    summary,
    remediation,
    occurredAt,
    detailsRedacted,
    exitCode,
    ...extra?.httpStatus !== void 0 ? { httpStatus: extra.httpStatus } : {},
    ...extra?.lockedPath !== void 0 ? { lockedPath: extra.lockedPath } : {}
  };
}
var PROXY_PATTERN = /CONNECT tunnel failed|Proxy CONNECT aborted|Received HTTP code 407|Received HTTP code 403 from proxy|Could not resolve proxy|proxy authentication required/i;
var TLS_PATTERN = /SSL certificate problem|unable to get local issuer certificate|self[- ]signed certificate|certificate verify failed|no alternative certificate subject name matches|SEC_E_UNTRUSTED_ROOT|CRYPT_E_NO_REVOCATION_CHECK|schannel: next InitializeSecurityContext failed|server certificate verification failed/i;
var NETWORK_PATTERN = /Could not resolve host|Failed to connect|Connection timed out|Operation timed out|Network is unreachable|Connection reset by peer|Recv failure: Connection was reset|Temporary failure in name resolution|ENOTFOUND|ECONNREFUSED|EHOSTUNREACH|ETIMEDOUT|Couldn't connect to server/i;
var PUSH_POLICY_PATTERN = /\bGH013\b|\bGH006\b|secret scanning|push declined due to repository rule|protected branch hook declined/i;
var PUSH_NON_FF_PATTERN = /\bnon-fast-forward\b|\bfetch first\b|updates were rejected because the remote contains work/i;
var AUTH_REQUIRED_PATTERN = /terminal prompts disabled|could not read Username|could not read Password|Authentication failed for|Invalid username or token|Logon failed|interactive authentication is disabled|User cancelled dialog/i;
var AUTHZ_DENIED_PATTERN = /Permission to .+ denied|Write access to repository not granted|You are not allowed to push|requested URL returned error:\s*403\b/i;
var NOT_FOUND_404_PATTERN = /requested URL returned error:\s*404\b|Repository not found/i;
var REMOTE_5XX_PATTERN = /remote end hung up unexpectedly|Internal Server Error|Bad Gateway|Service Unavailable|Gateway Timeout/i;
var NETWORK_OPERATIONS = /* @__PURE__ */ new Set([
  "fetch",
  "push",
  "ls-remote"
]);
function classifyGitStderr(result, options = {}) {
  const occurredAt = (options.now ?? (() => /* @__PURE__ */ new Date()))().toISOString();
  const combined = `${result.stderr}
${result.stdout}`.trim();
  const redacted = sanitizeGitOutput(combined);
  const httpStatus = extractHttpStatus(combined);
  const operation = options.operation ?? "other";
  if (result.timedOut) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "GIT_TIMEOUT",
        "ERROR_RETRYABLE",
        true,
        "Git operation timed out before completing.",
        "Check network/VPN connectivity or disk load; Team Vault will retry automatically.",
        redacted || "Git process exceeded operation timeout.",
        result.exitCode,
        occurredAt
      )
    };
  }
  if (operation === "merge-tree" && result.exitCode !== 0 && result.exitCode !== 1) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "GIT_MERGE_TREE_FAILED",
        "ERROR_TERMINAL",
        false,
        `Object-store merge-tree exited unexpectedly (code ${String(result.exitCode)}).`,
        "Inspect Team Vault Diagnostics and verify repository integrity before retrying Sync Now.",
        redacted,
        result.exitCode,
        occurredAt
      )
    };
  }
  if (PUSH_POLICY_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "PUSH_REJECTED_POLICY",
        "ERROR_TERMINAL",
        false,
        "Remote repository rejected the push due to a security or branch policy rule.",
        "Review blocked content or secret-scanning findings and follow the Content Purge Runbook before pushing again.",
        redacted,
        result.exitCode,
        occurredAt,
        httpStatus !== void 0 ? { httpStatus } : void 0
      )
    };
  }
  if (PUSH_NON_FF_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "PUSH_NON_FAST_FORWARD",
        "SYNCHRONIZING",
        true,
        "Remote main advanced before push completed.",
        "Automatically fetching and integrating remote updates before retrying push.",
        redacted,
        result.exitCode,
        occurredAt
      )
    };
  }
  if (!NETWORK_OPERATIONS.has(operation) && isTransientWindowsFileLockStderr(combined)) {
    const lockedPath = extractLockedPath(combined);
    const pathHint = lockedPath !== void 0 ? ` (${lockedPath})` : "";
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "WINDOWS_FILE_LOCK",
        "ERROR_RETRYABLE",
        true,
        `A file in the vault is temporarily locked by another program${pathHint}.`,
        "Close applications holding the file (e.g., Word or security scanner) or wait for the automatic retry.",
        redacted,
        result.exitCode,
        occurredAt,
        lockedPath !== void 0 ? { lockedPath } : void 0
      )
    };
  }
  if (httpStatus === 407 || PROXY_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "PROXY_ERROR",
        "OFFLINE",
        true,
        "Network proxy blocked or requires authentication (likely off-VPN or captive Wi-Fi).",
        "Local edits remain safely committed. Connect to corporate VPN to resume syncing.",
        redacted,
        result.exitCode,
        occurredAt,
        httpStatus !== void 0 ? { httpStatus } : void 0
      )
    };
  }
  if (TLS_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: true,
      needs404Disambiguation: false,
      error: makeError(
        "TLS_CERT_ERROR",
        "ERROR_TERMINAL",
        false,
        "TLS certificate verification failed when connecting to GitHub Enterprise.",
        "Verify corporate Root CA trust (on Windows ensure `git config --global http.sslBackend schannel`).",
        redacted,
        result.exitCode,
        occurredAt,
        httpStatus !== void 0 ? { httpStatus } : void 0
      )
    };
  }
  if (NETWORK_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "NETWORK_UNREACHABLE",
        "OFFLINE",
        true,
        "Unable to reach GitHub Enterprise over the network.",
        "Local edits are saved safely on this device and will sync automatically once back online.",
        redacted,
        result.exitCode,
        occurredAt
      )
    };
  }
  if (httpStatus !== void 0 && httpStatus >= 500 && httpStatus <= 599 || REMOTE_5XX_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "REMOTE_SERVER_ERROR",
        "ERROR_RETRYABLE",
        true,
        "GitHub Enterprise returned a transient server error.",
        "Team Vault will retry automatically with exponential backoff.",
        redacted,
        result.exitCode,
        occurredAt,
        httpStatus !== void 0 ? { httpStatus } : void 0
      )
    };
  }
  if (httpStatus === 401 || AUTH_REQUIRED_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "AUTH_REQUIRED",
        "AUTH_REQUIRED",
        false,
        "GitHub Enterprise authentication expired or is not cached.",
        'Click "Reconnect" (or run "Team Vault: Reconnect to GitHub Enterprise") to complete SSO/MFA sign-in.',
        redacted,
        result.exitCode,
        occurredAt,
        httpStatus !== void 0 ? { httpStatus } : void 0
      )
    };
  }
  if (httpStatus === 403 || AUTHZ_DENIED_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: false,
      error: makeError(
        "AUTHZ_DENIED",
        "AUTHZ_DENIED",
        true,
        "Your GitHub Enterprise account does not have permission for this vault repository.",
        'Request write access from the Vault Content Owner, or use "Reconnect" if signed into the wrong account.',
        redacted,
        result.exitCode,
        occurredAt,
        httpStatus !== void 0 ? { httpStatus } : void 0
      )
    };
  }
  if (httpStatus === 404 || NOT_FOUND_404_PATTERN.test(combined)) {
    return {
      needsTlsPreProbe: false,
      needs404Disambiguation: true,
      error: makeError(
        "AUTH_REQUIRED",
        "AUTH_REQUIRED",
        false,
        "Repository returned 404 (authentication required or repository access denied).",
        'Click "Reconnect" to refresh your corporate SSO session, or verify vault repository access.',
        redacted,
        result.exitCode,
        occurredAt,
        { httpStatus: httpStatus ?? 404 }
      )
    };
  }
  return {
    needsTlsPreProbe: false,
    needs404Disambiguation: false,
    error: makeError(
      "GIT_UNKNOWN_ERROR",
      "ERROR_TERMINAL",
      false,
      `Git command failed with exit code ${String(result.exitCode)}.`,
      "Open Team Vault Diagnostics to inspect redacted logs and retry via Sync Now.",
      redacted,
      result.exitCode,
      occurredAt,
      httpStatus !== void 0 ? { httpStatus } : void 0
    )
  };
}

// ../plugin/src/release/fsutil.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs2 = require("node:fs");
var import_node_path = require("node:path");
async function exists(path4) {
  try {
    await import_node_fs2.promises.lstat(path4);
    return true;
  } catch (e) {
    if (e.code === "ENOENT") return false;
    throw e;
  }
}
async function rmrf(path4) {
  await import_node_fs2.promises.rm(path4, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
}
async function writeFileAtomic(path4, data, mode = 384) {
  await import_node_fs2.promises.mkdir((0, import_node_path.dirname)(path4), { recursive: true });
  const tmp = `${path4}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  const fh = await import_node_fs2.promises.open(tmp, "w", mode);
  try {
    await fh.writeFile(data);
    await fh.sync();
  } finally {
    await fh.close();
  }
  await import_node_fs2.promises.rename(tmp, path4);
}
async function move(from, to) {
  await import_node_fs2.promises.mkdir((0, import_node_path.dirname)(to), { recursive: true });
  await import_node_fs2.promises.rename(from, to);
}
async function copyTree(src, dest, exclude = () => false, root = src) {
  await import_node_fs2.promises.mkdir(dest, { recursive: true });
  for (const ent of await import_node_fs2.promises.readdir(src, { withFileTypes: true })) {
    if (exclude(ent.name)) continue;
    const s = `${src}${import_node_path.sep}${ent.name}`;
    const d = `${dest}${import_node_path.sep}${ent.name}`;
    if (ent.isDirectory()) await copyTree(s, d, () => false, root);
    else if (ent.isFile()) await import_node_fs2.promises.copyFile(s, d);
    else if (ent.isSymbolicLink()) {
      const target = await import_node_fs2.promises.readlink(s);
      if ((0, import_node_path.isAbsolute)(target) || !isInside(root, (0, import_node_path.resolve)(src, target))) {
        throw new Error(`refusing to copy symlink escaping its tree: ${ent.name}`);
      }
      await import_node_fs2.promises.symlink(target, d);
    }
  }
}
function isInside(parent, child) {
  const rel = (0, import_node_path.relative)(parent, child);
  return rel === "" || !rel.startsWith("..") && !(0, import_node_path.isAbsolute)(rel);
}

// ../plugin/src/release/journal.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_crypto5 = require("node:crypto");
var import_node_fs4 = require("node:fs");
var import_node_path3 = require("node:path");

// ../plugin/src/release/errors.ts
init_define_TKV_TRUST_ANCHORS();
var ReleaseError = class extends Error {
  constructor(code, detail) {
    super(`${code}: ${detail}`);
    this.code = code;
    this.detail = detail;
    this.name = "ReleaseError";
  }
  code;
  detail;
};
function asReleaseError(e, fallback) {
  if (e instanceof ReleaseError) return e;
  return new ReleaseError(fallback, e instanceof Error ? e.message : String(e));
}

// ../plugin/src/release/bundle-verify.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_crypto3 = require("node:crypto");

// ../plugin/src/trust/anchors.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_crypto = require("node:crypto");
var ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");
var RAW_KEY_B64 = /^[A-Za-z0-9+/]{43}=$/;
function isPositiveSafeInt(n) {
  return typeof n === "number" && Number.isSafeInteger(n) && n >= 1;
}
function fail(msg) {
  throw new Error(`Invalid trust anchors: ${msg}`);
}
function validateTrustAnchors(raw, requireKeys = true) {
  if (typeof raw !== "object" || raw === null) fail("not an object");
  const a = raw;
  if (a.buildProfile !== "dev" && a.buildProfile !== "enterprise") fail("buildProfile");
  for (const k of ["allowedGitHost", "allowedReleaseRepo"]) {
    if (typeof a[k] !== "string" || a[k].length === 0) fail(k);
  }
  const hosts = a.allowedConfluenceHosts;
  if (!Array.isArray(hosts) || !hosts.every((h) => typeof h === "string" && h.length > 0)) fail("allowedConfluenceHosts");
  const keys = a.signingPublicKeysEd25519;
  if (!Array.isArray(keys) || !keys.every((k) => typeof k === "string" && RAW_KEY_B64.test(k))) {
    fail("signingPublicKeysEd25519 must be base64 raw 32-byte keys");
  }
  if (requireKeys && keys.length === 0) fail("signingPublicKeysEd25519 is empty");
  if (new Set(keys).size !== keys.length) fail("duplicate signing key");
  for (const k of keys) {
    if (Buffer.from(k, "base64").length !== 32) fail("signing key is not 32 bytes");
  }
  const f = a.sequenceFloor;
  const m = f?.manifest;
  if (!f || !m || !isPositiveSafeInt(f.config) || !isPositiveSafeInt(m.stable) || !isPositiveSafeInt(m.pilot)) {
    fail("sequenceFloor must hold positive safe integers");
  }
  return Object.freeze({
    buildProfile: a.buildProfile,
    allowedGitHost: a.allowedGitHost,
    allowedReleaseRepo: a.allowedReleaseRepo,
    allowedConfluenceHosts: Object.freeze([...hosts]),
    signingPublicKeysEd25519: Object.freeze([...keys]),
    sequenceFloor: Object.freeze({
      config: f.config,
      manifest: Object.freeze({ stable: m.stable, pilot: m.pilot })
    })
  });
}
function keySetId(anchors) {
  const sorted = [...anchors.signingPublicKeysEd25519].sort();
  return (0, import_node_crypto.createHash)("sha256").update(sorted.join("\n"), "utf8").digest("hex");
}
function publicKeyObjects(anchors) {
  return anchors.signingPublicKeysEd25519.map(
    (k) => (0, import_node_crypto.createPublicKey)({ key: Buffer.concat([ED25519_SPKI_PREFIX, Buffer.from(k, "base64")]), format: "der", type: "spki" })
  );
}
function compiledTrustAnchors() {
  if (typeof define_TKV_TRUST_ANCHORS_default === "undefined") throw new Error("Trust anchors were not compiled into this build");
  return validateTrustAnchors(define_TKV_TRUST_ANCHORS_default);
}

// ../plugin/src/release/signing.ts
init_define_TKV_TRUST_ANCHORS();
var import_validators3 = __toESM(require_validators(), 1);

// ../plugin/src/trust/anti-replay.ts
init_define_TKV_TRUST_ANCHORS();
function markFor(marks, s) {
  if (!marks) return 0;
  return s.kind === "config" ? marks.config : marks.manifest[s.channel];
}
function effectiveFloor(state, anchors, s) {
  const floor = s.kind === "config" ? anchors.sequenceFloor.config : anchors.sequenceFloor.manifest[s.channel];
  return Math.max(markFor(state[keySetId(anchors)], s), floor);
}
function isReplay(state, anchors, s, sequence) {
  return !Number.isSafeInteger(sequence) || sequence < effectiveFloor(state, anchors, s);
}
function recordSequence(state, anchors, s, sequence) {
  const id = keySetId(anchors);
  const prev = state[id] ?? { config: 0, manifest: { stable: 0, pilot: 0 } };
  const next = { config: prev.config, manifest: { ...prev.manifest } };
  if (s.kind === "config") next.config = Math.max(prev.config, sequence);
  else next.manifest[s.channel] = Math.max(prev.manifest[s.channel], sequence);
  return { ...state, [id]: next };
}
function mergeAntiReplay(a, b) {
  const out = {};
  for (const id of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[id];
    const y = b[id];
    if (!x || !y) {
      const only = x ?? y;
      out[id] = { config: only.config, manifest: { ...only.manifest } };
      continue;
    }
    out[id] = {
      config: Math.max(x.config, y.config),
      manifest: {
        stable: Math.max(x.manifest.stable, y.manifest.stable),
        pilot: Math.max(x.manifest.pilot, y.manifest.pilot)
      }
    };
  }
  return out;
}
function parseAntiReplayState(raw) {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return {};
  const out = {};
  const ok = (n) => typeof n === "number" && Number.isSafeInteger(n) && n >= 0;
  for (const [id, v] of Object.entries(raw)) {
    if (!/^[0-9a-f]{64}$/.test(id) || typeof v !== "object" || v === null) continue;
    const m = v;
    if (ok(m.config) && ok(m.manifest?.stable) && ok(m.manifest?.pilot)) {
      out[id] = { config: m.config, manifest: { stable: m.manifest.stable, pilot: m.manifest.pilot } };
    }
  }
  return out;
}

// ../plugin/src/trust/config-loader.ts
init_define_TKV_TRUST_ANCHORS();

// ../plugin/src/trust/signature.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_crypto2 = require("node:crypto");
var SIG_B64 = /^[A-Za-z0-9+/]{86}==$/;
function verifyDetachedSignature(fileBytes, sigText, anchors) {
  if (sigText === null) return false;
  const trimmed = sigText.trim();
  if (!SIG_B64.test(trimmed)) return false;
  const sig = Buffer.from(trimmed, "base64");
  if (sig.length !== 64) return false;
  for (const key of publicKeyObjects(anchors)) {
    try {
      if ((0, import_node_crypto2.verify)(null, fileBytes, key, sig)) return true;
    } catch {
    }
  }
  return false;
}

// ../plugin/src/trust/vault-config.ts
init_define_TKV_TRUST_ANCHORS();
function resolveConfigDefaults(c) {
  return {
    ...c,
    repository: { ...c.repository },
    obsidianSettings: { ...c.obsidianSettings },
    sync: {
      ...c.sync,
      maxPushRetries: c.sync.maxPushRetries ?? 3,
      backoffInitialSeconds: c.sync.backoffInitialSeconds ?? 30,
      backoffMaxSeconds: c.sync.backoffMaxSeconds ?? 900,
      repoSizeWarnMb: c.sync.repoSizeWarnMb ?? 500,
      repoSizeErrorMb: c.sync.repoSizeErrorMb ?? 1500,
      blockedPatterns: [...c.sync.blockedPatterns],
      localOnlyFolders: [...c.sync.localOnlyFolders]
    },
    updates: {
      ...c.updates,
      allowAutoUpdateMinorPatch: c.updates.allowAutoUpdateMinorPatch ?? true,
      requireConfirmationForMajor: c.updates.requireConfirmationForMajor ?? true
    },
    publishing: {
      confluence: {
        ...c.publishing.confluence,
        allowedSpaces: [...c.publishing.confluence.allowedSpaces],
        requireTargetConfirmation: c.publishing.confluence.requireTargetConfirmation ?? true,
        writeBackMetadata: c.publishing.confluence.writeBackMetadata ?? true,
        prependOwnershipBanner: c.publishing.confluence.prependOwnershipBanner ?? true,
        timeoutSeconds: c.publishing.confluence.timeoutSeconds ?? 60
      },
      docx: { ...c.publishing.docx, timeoutSeconds: c.publishing.docx.timeoutSeconds ?? 90 }
    }
  };
}

// ../plugin/src/trust/config-loader.ts
var import_validators = __toESM(require_validators(), 1);
var invalid = (reason, detail) => ({
  ok: false,
  alert: detail === void 0 ? { code: "CONFIG_INVALID", reason } : { code: "CONFIG_INVALID", reason, detail }
});
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}
function checkSignedConfig(file, anchors) {
  if (file.sigText === null) return invalid("SIGNATURE_MISSING");
  if (!verifyDetachedSignature(file.bytes, file.sigText, anchors)) return invalid("SIGNATURE_INVALID");
  let parsed;
  try {
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(file.bytes));
  } catch {
    return invalid("MALFORMED_JSON");
  }
  if (!(0, import_validators.validateVaultConfig)(parsed)) {
    const e = import_validators.validateVaultConfig.errors?.[0];
    return invalid("SCHEMA_INVALID", e ? `${e.instancePath} ${e.message ?? ""}`.trim() : void 0);
  }
  const c = parsed;
  if (c.repository.expectedHost.toLowerCase() !== anchors.allowedGitHost.toLowerCase()) {
    return invalid("HOST_NOT_ALLOWED", c.repository.expectedHost);
  }
  if (c.updates.releaseRepo !== anchors.allowedReleaseRepo) {
    return invalid("RELEASE_REPO_NOT_ALLOWED", c.updates.releaseRepo);
  }
  const host = hostOf(c.publishing.confluence.baseUrl);
  const allowed = anchors.allowedConfluenceHosts.map((h) => h.toLowerCase());
  if (host === null || !allowed.includes(host)) {
    return invalid("CONFLUENCE_HOST_NOT_ALLOWED", c.publishing.confluence.baseUrl);
  }
  return { ok: true, config: c };
}
function loadVaultConfig(input) {
  const { anchors } = input;
  const subject = { kind: "config" };
  let alert;
  if (input.pulled === null) {
    alert = { code: "CONFIG_INVALID", reason: "CONFIG_MISSING" };
  } else {
    const r = checkSignedConfig(input.pulled, anchors);
    if (r.ok && isReplay(input.state, anchors, subject, r.config.sequence)) {
      alert = { code: "CONFIG_REPLAY_DETECTED", reason: "REPLAYED_SEQUENCE", detail: String(r.config.sequence) };
    } else if (r.ok) {
      return {
        config: resolveConfigDefaults(r.config),
        source: "pulled",
        usingLkgConfig: false,
        alert: null,
        state: recordSequence(input.state, anchors, subject, r.config.sequence),
        newLkg: input.pulled,
        discardLkg: false
      };
    } else {
      alert = r.alert;
    }
  }
  if (input.lkg !== null) {
    const l = checkSignedConfig(input.lkg, anchors);
    if (l.ok && l.config.sequence >= anchors.sequenceFloor.config) {
      return {
        config: resolveConfigDefaults(l.config),
        source: "lkg",
        usingLkgConfig: true,
        alert,
        state: input.state,
        newLkg: null,
        discardLkg: false
      };
    }
  }
  return {
    config: null,
    source: "none",
    usingLkgConfig: false,
    alert,
    state: input.state,
    newLkg: null,
    discardLkg: input.lkg !== null
  };
}

// ../plugin/src/trust/manifest-verifier.ts
init_define_TKV_TRUST_ANCHORS();
var import_validators2 = __toESM(require_validators(), 1);
function verifyPluginManifest(input) {
  const { file, channel, anchors, state } = input;
  if (!verifyDetachedSignature(file.bytes, file.sigText, anchors)) return { ok: false, code: "MANIFEST_SIGNATURE_INVALID" };
  let parsed;
  try {
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(file.bytes));
  } catch {
    return { ok: false, code: "MANIFEST_INVALID", detail: "malformed JSON" };
  }
  if (!(0, import_validators2.validatePluginManifest)(parsed)) {
    const e = import_validators2.validatePluginManifest.errors?.[0];
    return { ok: false, code: "MANIFEST_INVALID", detail: e ? `${e.instancePath} ${e.message ?? ""}`.trim() : "schema" };
  }
  const m = parsed;
  if (m.channel !== channel) return { ok: false, code: "MANIFEST_CHANNEL_MISMATCH", detail: m.channel };
  const subject = { kind: "manifest", channel };
  if (isReplay(state, anchors, subject, m.sequence)) {
    return { ok: false, code: "MANIFEST_REPLAY_DETECTED", detail: String(m.sequence) };
  }
  if (m.expiresAt !== void 0) {
    const exp = Date.parse(m.expiresAt);
    if (Number.isNaN(exp) || input.now.getTime() > exp) return { ok: false, code: "MANIFEST_EXPIRED", detail: m.expiresAt };
  }
  return { ok: true, manifest: m, state: recordSequence(state, anchors, subject, m.sequence) };
}

// ../plugin/src/release/banner.ts
init_define_TKV_TRUST_ANCHORS();

// ../plugin/src/release/bundle-verify.ts
function sha256Hex(bytes) {
  return (0, import_node_crypto3.createHash)("sha256").update(bytes).digest("hex");
}

// ../plugin/src/release/stage.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_child_process2 = require("node:child_process");
var import_node_crypto4 = require("node:crypto");
var import_node_fs3 = require("node:fs");
var import_node_path2 = require("node:path");

// ../plugin/src/release/plan.ts
init_define_TKV_TRUST_ANCHORS();

// ../plugin/src/release/version.ts
init_define_TKV_TRUST_ANCHORS();
var VERSION = /^(\d+)\.(\d+)\.(\d+)(?:[-.]([a-zA-Z0-9.]+))?$/;
function parseVersion(v) {
  const m = VERSION.exec(v);
  if (!m) return null;
  const nums = [m[1], m[2], m[3]].map(Number);
  if (nums.some((n) => !Number.isSafeInteger(n))) return null;
  return { major: nums[0], minor: nums[1], patch: nums[2], pre: m[4] ? m[4].split(".") : [] };
}
function cmpIdent(a, b) {
  const an = /^\d+$/.test(a);
  const bn = /^\d+$/.test(b);
  if (an && bn) return Math.sign(Number(a) - Number(b));
  if (an) return -1;
  if (bn) return 1;
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareVersions(a, b) {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  if (!pa || !pb) throw new Error(`unparsable version: ${!pa ? a : b}`);
  for (const k of ["major", "minor", "patch"]) {
    if (pa[k] !== pb[k]) return Math.sign(pa[k] - pb[k]);
  }
  if (pa.pre.length === 0 || pb.pre.length === 0) return Math.sign(pb.pre.length - pa.pre.length);
  for (let i = 0; i < Math.min(pa.pre.length, pb.pre.length); i++) {
    const c = cmpIdent(pa.pre[i], pb.pre[i]);
    if (c !== 0) return c;
  }
  return Math.sign(pa.pre.length - pb.pre.length);
}
function majorOf(v) {
  return parseVersion(v)?.major ?? null;
}

// ../plugin/src/release/plan.ts
var PUBLISHER_PROTOCOL_VERSION = 1;
function platformKey(platform, arch) {
  if (platform === "win32" && arch === "x64") return "win32-x64";
  if (platform === "darwin" && arch === "arm64") return "darwin-arm64";
  if (platform === "darwin" && arch === "x64") return "darwin-x64";
  return null;
}
var REF = /^refs\/tags\/release\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*$/;
var ASSET_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
var PATH_SEGMENT = /^[A-Za-z0-9_+@-][A-Za-z0-9._+@ -]*$/;
var RESERVED_ASSET_NAMES = /* @__PURE__ */ new Set(["data.json"]);
function isSafeRef(ref) {
  return REF.test(ref) && !ref.includes("..") && !ref.endsWith(".lock") && !ref.endsWith(".");
}
function isSafeRelPath(p) {
  if (p.length === 0 || p.length > 512) return false;
  return p.split("/").every((seg) => PATH_SEGMENT.test(seg) && !seg.endsWith(".") && !seg.endsWith(" "));
}
function isSafeAssetName(name) {
  return ASSET_NAME.test(name) && !RESERVED_ASSET_NAMES.has(name.toLowerCase()) && !name.toLowerCase().startsWith(".tkv");
}
function planReconcile(input) {
  const { manifest, pluginId, installed } = input;
  const plugin = manifest.managedPlugins.find((p) => p.id === pluginId);
  if (!plugin) return { ok: false, code: "RELEASE_PLUGIN_NOT_IN_MANIFEST", detail: pluginId };
  const pub = manifest.runtimeBinaries["tkv-publisher"];
  if (!pub.supportedProtocolVersions.includes(PUBLISHER_PROTOCOL_VERSION)) {
    return { ok: false, code: "RELEASE_INCOMPATIBLE", detail: `tkv-publisher does not support protocol ${PUBLISHER_PROTOCOL_VERSION}` };
  }
  if (!parseVersion(plugin.version) || !parseVersion(pub.version) || !parseVersion(pub.minPluginVersion)) {
    return { ok: false, code: "RELEASE_MANIFEST_UNSAFE", detail: "unparsable version" };
  }
  if (compareVersions(plugin.version, pub.minPluginVersion) < 0) {
    return { ok: false, code: "RELEASE_INCOMPATIBLE", detail: `plugin ${plugin.version} < tkv-publisher minPluginVersion ${pub.minPluginVersion}` };
  }
  if (input.platform === null) return { ok: false, code: "RELEASE_PLATFORM_UNSUPPORTED", detail: "unsupported OS/arch" };
  const bin = pub.platforms[input.platform];
  if (!bin) return { ok: false, code: "RELEASE_PLATFORM_UNSUPPORTED", detail: input.platform };
  if (!isSafeRef(plugin.releaseRef) || !isSafeRef(pub.releaseRef)) {
    return { ok: false, code: "RELEASE_MANIFEST_UNSAFE", detail: "releaseRef" };
  }
  for (const [name, a] of Object.entries(plugin.assets)) {
    if (!isSafeAssetName(name)) return { ok: false, code: "RELEASE_MANIFEST_UNSAFE", detail: `asset name ${name}` };
    if (!isSafeRelPath(a.repoPath)) return { ok: false, code: "RELEASE_MANIFEST_UNSAFE", detail: `repoPath ${a.repoPath}` };
  }
  if (!isSafeRelPath(bin.repoPath) || !isSafeRelPath(bin.entrypoint) || !ASSET_NAME.test(bin.filename)) {
    return { ok: false, code: "RELEASE_MANIFEST_UNSAFE", detail: "publisher binary paths" };
  }
  if (!/\.(zip|tar\.gz|tgz)$/i.test(bin.filename)) {
    return { ok: false, code: "RELEASE_MANIFEST_UNSAFE", detail: `archive type ${bin.filename}` };
  }
  const target = {
    channel: manifest.channel,
    manifestSequence: manifest.sequence,
    pluginId,
    pluginVersion: plugin.version,
    pluginReleaseRef: plugin.releaseRef,
    pluginAssets: plugin.assets,
    pluginRequired: plugin.required,
    publisherVersion: pub.version,
    publisherReleaseRef: pub.releaseRef,
    publisherBinary: bin
  };
  if (installed.plugin === target.pluginVersion && installed.publisher === target.publisherVersion) {
    return { ok: true, action: "none", target };
  }
  const pin = input.pin;
  if (pin && pin.channel === target.channel && pin.pluginVersion === target.pluginVersion && pin.publisherVersion === target.publisherVersion && target.manifestSequence <= pin.manifestSequence) {
    return { ok: true, action: "ignored", pin };
  }
  const direction = directionOf(installed, target);
  const major = isMajorChange(installed.plugin, target.pluginVersion) || isMajorChange(installed.publisher, target.publisherVersion);
  const allowMinor = input.policy.allowAutoUpdateMinorPatch ?? true;
  const confirmMajor = input.policy.requireConfirmationForMajor ?? true;
  const autoApply = direction === "install" ? true : major ? !confirmMajor : allowMinor;
  return { ok: true, action: "reconcile", target, installed, direction, major, autoApply };
}
function isMajorChange(from, to) {
  if (from === null) return false;
  const a = majorOf(from);
  return a === null || a !== majorOf(to);
}
function directionOf(installed, t) {
  if (installed.plugin === null || installed.publisher === null) return "install";
  const pairs = [
    [installed.plugin, t.pluginVersion],
    [installed.publisher, t.publisherVersion]
  ];
  for (const [from, to] of pairs) {
    if (!parseVersion(from)) return "reinstall";
    const c = compareVersions(to, from);
    if (c > 0) return "upgrade";
    if (c < 0) return "downgrade";
  }
  return "reinstall";
}

// ../plugin/src/release/stage.ts
var RUNTIME_MARKER = ".tkv-runtime.json";
function publisherArchivePath(appData, a) {
  return (0, import_node_path2.join)(appData, "rollback", "tkv-publisher", `${a.version}-${a.sha256.slice(0, 12)}`, a.filename);
}
var MAX_PUBLISHER_ARCHIVES = 3;
async function keepPublisherArchive(appData, archive, ref) {
  const dest = publisherArchivePath(appData, ref);
  const dir = (0, import_node_path2.dirname)(dest);
  if (!await import_node_fs3.promises.stat(dest).then(() => true, () => false)) {
    const tmp = `${dir}.tmp-${(0, import_node_crypto4.randomUUID)().slice(0, 8)}`;
    await import_node_fs3.promises.mkdir(tmp, { recursive: true });
    await import_node_fs3.promises.copyFile(archive, (0, import_node_path2.join)(tmp, ref.filename));
    await rmrf(dir);
    await import_node_fs3.promises.rename(tmp, dir);
  } else {
    const now = /* @__PURE__ */ new Date();
    await import_node_fs3.promises.utimes(dir, now, now);
  }
  const root = (0, import_node_path2.dirname)(dir);
  const names = await import_node_fs3.promises.readdir(root).catch(() => []);
  const dirs = await Promise.all(names.map(async (n) => ({ p: (0, import_node_path2.join)(root, n), n, t: (await import_node_fs3.promises.stat((0, import_node_path2.join)(root, n))).mtimeMs })));
  dirs.sort((a, b) => b.t - a.t);
  let kept = 0;
  for (const d of dirs) {
    if (d.n.includes(".tmp-") && d.p !== dir) await rmrf(d.p);
    else if (d.p === dir || kept < MAX_PUBLISHER_ARCHIVES - 1) {
      if (d.p !== dir) kept++;
    } else await rmrf(d.p);
  }
}
async function verifiedPublisherArchive(appData, ref) {
  const p = publisherArchivePath(appData, ref);
  const bytes = await import_node_fs3.promises.readFile(p).catch(() => null);
  if (bytes === null) return { ok: false, detail: `archive ${p} is missing` };
  if (sha256Hex(bytes) !== ref.sha256) return { ok: false, detail: `archive ${p} differs from signed ${ref.version}` };
  return { ok: true, path: p };
}
function stagingDirFor(appData, target) {
  return (0, import_node_path2.join)(appData, "staging", `${target.pluginVersion}+${target.publisherVersion}-${(0, import_node_crypto4.randomUUID)().slice(0, 8)}`);
}
async function stageRelease(input) {
  const { cache, target } = input;
  const dir = stagingDirFor(input.appData, target);
  const staged = { target, dir, pluginDir: (0, import_node_path2.join)(dir, "plugin"), publisherDir: (0, import_node_path2.join)(dir, "publisher") };
  try {
    await import_node_fs3.promises.mkdir(staged.pluginDir, { recursive: true });
    const commits = /* @__PURE__ */ new Map();
    const commitFor = async (ref) => {
      let c = commits.get(ref);
      if (!c) {
        c = await cache.fetch(ref, input.signal);
        commits.set(ref, c);
      }
      return c;
    };
    const pluginCommit = await commitFor(target.pluginReleaseRef);
    for (const [name, asset] of Object.entries(target.pluginAssets)) {
      const bytes = await readVerified(cache, pluginCommit, asset.repoPath, asset.sha256);
      await import_node_fs3.promises.writeFile((0, import_node_path2.join)(staged.pluginDir, name), bytes, { mode: 420 });
    }
    await checkPluginManifest(staged.pluginDir, target);
    const bin = target.publisherBinary;
    const archiveBytes = await readVerified(cache, await commitFor(target.publisherReleaseRef), bin.repoPath, bin.sha256);
    const archiveDir = (0, import_node_path2.join)(dir, "archive");
    await import_node_fs3.promises.mkdir(archiveDir, { recursive: true });
    const archive = (0, import_node_path2.join)(archiveDir, bin.filename);
    await import_node_fs3.promises.writeFile(archive, archiveBytes, { mode: 384 });
    await import_node_fs3.promises.mkdir(staged.publisherDir, { recursive: true });
    try {
      await input.extractArchive(archive, staged.publisherDir, input.signal);
    } catch (e) {
      throw new ReleaseError("RELEASE_ARCHIVE_INVALID", e instanceof Error ? e.message : String(e));
    }
    await assertTreeContained(staged.publisherDir);
    const entry = await resolveEntrypoint(staged.publisherDir, bin.entrypoint);
    let health;
    try {
      health = await input.healthCheck(entry, input.signal);
    } catch (e) {
      throw new ReleaseError("RELEASE_HEALTH_FAILED", e instanceof Error ? e.message : String(e));
    }
    if (health.adapterVersion !== target.publisherVersion) {
      throw new ReleaseError("RELEASE_HEALTH_FAILED", `adapter_version ${health.adapterVersion} != ${target.publisherVersion}`);
    }
    await keepPublisherArchive(input.appData, archive, { version: target.publisherVersion, filename: bin.filename, sha256: bin.sha256, entrypoint: bin.entrypoint });
    await rmrf(archiveDir);
    const marker = { schemaVersion: 1, version: target.publisherVersion, entrypoint: bin.entrypoint, archiveSha256: bin.sha256 };
    await import_node_fs3.promises.writeFile((0, import_node_path2.join)(staged.publisherDir, RUNTIME_MARKER), `${JSON.stringify(marker, null, 2)}
`, { mode: 420 });
    return staged;
  } catch (e) {
    await rmrf(dir);
    throw asReleaseError(e, "RELEASE_FETCH_FAILED");
  }
}
async function readVerified(cache, commit, repoPath, sha256) {
  let bytes;
  try {
    bytes = await cache.readBlob(commit, repoPath);
  } catch (e) {
    throw asReleaseError(e, "RELEASE_ASSET_MISSING");
  }
  const actual = sha256Hex(bytes);
  if (actual !== sha256) throw new ReleaseError("RELEASE_HASH_MISMATCH", `${repoPath}: ${actual}`);
  return bytes;
}
async function checkPluginManifest(pluginDir, target) {
  let m;
  try {
    m = JSON.parse(await import_node_fs3.promises.readFile((0, import_node_path2.join)(pluginDir, "manifest.json"), "utf8"));
  } catch {
    throw new ReleaseError("RELEASE_ARCHIVE_INVALID", "plugin manifest.json is not JSON");
  }
  if (m.id !== target.pluginId || m.version !== target.pluginVersion) {
    throw new ReleaseError("RELEASE_ARCHIVE_INVALID", `plugin manifest.json is ${String(m.id)}@${String(m.version)}`);
  }
}
async function assertTreeContained(root) {
  const realRoot = await import_node_fs3.promises.realpath(root);
  const walk = async (d) => {
    for (const ent of await import_node_fs3.promises.readdir(d, { withFileTypes: true })) {
      const p = (0, import_node_path2.join)(d, ent.name);
      if (ent.isSymbolicLink()) {
        let real;
        try {
          real = await import_node_fs3.promises.realpath(p);
        } catch {
          throw new ReleaseError("RELEASE_ARCHIVE_INVALID", `dangling symlink ${ent.name}`);
        }
        if (!isInside(realRoot, real)) throw new ReleaseError("RELEASE_ARCHIVE_INVALID", `symlink escapes archive: ${ent.name}`);
      } else if (ent.isDirectory()) await walk(p);
      else if (!ent.isFile()) throw new ReleaseError("RELEASE_ARCHIVE_INVALID", `special file ${ent.name}`);
    }
  };
  await walk(root);
}
async function resolveEntrypoint(publisherDir, entrypoint) {
  const p = (0, import_node_path2.resolve)(publisherDir, ...entrypoint.split("/"));
  let real;
  try {
    real = await import_node_fs3.promises.realpath(p);
  } catch {
    throw new ReleaseError("RELEASE_ARCHIVE_INVALID", `entrypoint missing: ${entrypoint}`);
  }
  if (!isInside(await import_node_fs3.promises.realpath(publisherDir), real)) throw new ReleaseError("RELEASE_ARCHIVE_INVALID", "entrypoint escapes archive");
  const st = await import_node_fs3.promises.stat(real);
  if (!st.isFile()) throw new ReleaseError("RELEASE_ARCHIVE_INVALID", "entrypoint is not a file");
  if (process.platform !== "win32" && (st.mode & 73) === 0) {
    throw new ReleaseError("RELEASE_ARCHIVE_INVALID", "entrypoint is not executable");
  }
  return real;
}
function run(file, args, opts) {
  return new Promise((resolveRun, reject) => {
    const child = (0, import_node_child_process2.spawn)(file, args, { shell: false, windowsHide: true, stdio: ["pipe", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    const kill = () => {
      child.kill("SIGTERM");
      setTimeout(() => child.kill("SIGKILL"), 3e3).unref();
    };
    const timer = setTimeout(() => {
      timedOut = true;
      kill();
    }, opts.timeoutMs);
    opts.signal?.addEventListener("abort", kill, { once: true });
    child.stdout.setEncoding("utf8").on("data", (d) => {
      if (stdout.length < 1e6) stdout += d;
    });
    child.stderr.setEncoding("utf8").on("data", (d) => {
      if (stderr.length < 64e3) stderr += d;
    });
    child.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolveRun({ code, stdout, stderr, timedOut });
    });
    child.stdin.on("error", () => void 0);
    child.stdin.end(opts.stdin ?? "");
  });
}
var systemTarExtractor = async (archive, dest, signal) => {
  const tar = process.platform === "win32" ? (0, import_node_path2.join)(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe") : "/usr/bin/tar";
  const r = await run(tar, ["-xf", archive, "-C", dest], { timeoutMs: 12e4, ...signal ? { signal } : {} });
  if (r.code !== 0) throw new Error(`tar exited ${String(r.code)}${r.timedOut ? " (timeout)" : ""}`);
};
var spawnHealthCheck = async (entrypoint, signal) => {
  const requestId = (0, import_node_crypto4.randomUUID)();
  const req = { protocol_version: PUBLISHER_PROTOCOL_VERSION, request_id: requestId, operation: "health" };
  const r = await run(entrypoint, ["--protocol-version", String(PUBLISHER_PROTOCOL_VERSION), "health"], {
    stdin: JSON.stringify(req),
    timeoutMs: 1e4,
    ...signal ? { signal } : {}
  });
  if (r.timedOut) throw new Error("health timed out");
  let env;
  try {
    env = JSON.parse(r.stdout);
  } catch {
    throw new Error(`health exited ${String(r.code)} without a JSON envelope`);
  }
  if (r.code !== 0 || env.success !== true || env.request_id !== requestId || env.protocol_version !== PUBLISHER_PROTOCOL_VERSION) {
    throw new Error(`health failed (exit ${String(r.code)})`);
  }
  const v = env.result?.adapter_version;
  if (typeof v !== "string") throw new Error("health result has no adapter_version");
  return { adapterVersion: v };
};

// ../plugin/src/release/journal.ts
var PHASES = ["STAGED", "SWAPPING_PUBLISHER", "SWAPPING_PLUGIN", "COMPLETE", "ROLLING_BACK", "ROLLED_BACK"];
var FORWARD = ["STAGED", "SWAPPING_PUBLISHER", "SWAPPING_PLUGIN", "COMPLETE"];
var PLUGIN_INCOMING = ".tkv-incoming";
var PLUGIN_RESTORE = ".tkv-restore";
var PRESERVED = /* @__PURE__ */ new Set(["data.json"]);
var MAX_ROLLBACKS_PER_PLUGIN = 2;
function swapPaths(appData) {
  const bin = (0, import_node_path3.join)(appData, "bin", "tkv-publisher");
  return {
    appData,
    journal: (0, import_node_path3.join)(appData, "state", "update-journal.json"),
    publisherCurrent: (0, import_node_path3.join)(bin, "current"),
    publisherPrevious: (0, import_node_path3.join)(bin, "previous")
  };
}
var stagedPublisher = (j) => (0, import_node_path3.join)(j.stagingDir, "publisher");
var stagedPlugin = (j) => (0, import_node_path3.join)(j.stagingDir, "plugin");
var evictedPublisher = (j) => (0, import_node_path3.join)(j.stagingDir, "publisher-evicted");
function isTerminal(phase) {
  return phase === "COMPLETE" || phase === "ROLLED_BACK";
}
async function readJournal(appData) {
  const p = swapPaths(appData).journal;
  let raw;
  try {
    raw = await import_node_fs4.promises.readFile(p, "utf8");
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
  let j;
  try {
    j = JSON.parse(raw);
  } catch {
    throw new ReleaseError("UPDATE_JOURNAL_CORRUPT", "update-journal.json is not JSON");
  }
  validateJournal(j, appData);
  return j;
}
function validateJournal(j, appData) {
  const bad = (why) => {
    throw new ReleaseError("UPDATE_JOURNAL_CORRUPT", why);
  };
  if (j === null || typeof j !== "object" || j.schemaVersion !== 1) bad("schemaVersion");
  if (!PHASES.includes(j.phase)) bad("phase");
  if (typeof j.pluginId !== "string" || !/^[a-z0-9-]+$/.test(j.pluginId)) bad("pluginId");
  if (typeof j.pluginDir !== "string" || (0, import_node_path3.basename)(j.pluginDir) !== j.pluginId || (0, import_node_path3.basename)((0, import_node_path3.dirname)(j.pluginDir)) !== "plugins") bad("pluginDir");
  if (typeof j.stagingDir !== "string" || !isInside((0, import_node_path3.join)(appData, "staging"), j.stagingDir) || j.stagingDir === (0, import_node_path3.join)(appData, "staging")) bad("stagingDir");
  if (typeof j.rollbackDir !== "string" || !isInside((0, import_node_path3.join)(appData, "rollback", j.pluginId), j.rollbackDir)) bad("rollbackDir");
  if (j.rollbackFrom !== void 0 && !FORWARD.includes(j.rollbackFrom)) bad("rollbackFrom");
  if (typeof j.pluginAssets !== "object" || j.pluginAssets === null) bad("pluginAssets");
  for (const k of ["publisherArchive", "previousPublisherArchive"]) {
    const a = j[k];
    if (a === void 0) continue;
    if (a === null || typeof a !== "object" || typeof a.version !== "string" || typeof a.entrypoint !== "string" || typeof a.filename !== "string" || !/^[A-Za-z0-9._+-]+$/.test(a.filename) || a.filename.startsWith(".") || typeof a.sha256 !== "string" || !/^[0-9a-f]{64}$/.test(a.sha256)) {
      bad(k);
    }
  }
  if (j.previousPluginAssets !== void 0 && (typeof j.previousPluginAssets !== "object" || j.previousPluginAssets === null)) bad("previousPluginAssets");
}
async function save(paths, j, phase, now) {
  j.phase = phase;
  j.updatedAt = now().toISOString();
  await writeFileAtomic(paths.journal, `${JSON.stringify(j, null, 2)}
`);
}
function pinFromJournal(j) {
  if (!j || j.phase !== "ROLLED_BACK" || j.pinTarget === false) return null;
  return { channel: j.channel, pluginVersion: j.targetVersion.plugin, publisherVersion: j.targetVersion.publisher, manifestSequence: j.manifestSequence };
}
var SimulatedCrash = class extends Error {
  constructor(label) {
    super(`simulated crash at ${label}`);
    this.label = label;
    this.name = "SimulatedCrash";
  }
  label;
};
async function backupPlugin(j, c) {
  const tmp = `${j.rollbackDir}.tmp-${j.id}`;
  await rmrf(tmp);
  await import_node_fs4.promises.mkdir(tmp, { recursive: true });
  if (await exists(j.pluginDir)) {
    await copyTree(j.pluginDir, tmp, (n) => PRESERVED.has(n) || n.startsWith(".tkv-"));
  }
  await c.crash("backup-copied");
  await rmrf(j.rollbackDir);
  await move(tmp, j.rollbackDir);
}
async function replacePluginEntries(j, source, scratch, c, label, only) {
  const work = (0, import_node_path3.join)(j.pluginDir, scratch);
  if (!await exists(work)) {
    const tmp = `${work}-tmp`;
    await rmrf(tmp);
    await copyTree(source, tmp, (n) => PRESERVED.has(n) || n.startsWith(".tkv-") || only !== void 0 && !only.has(n));
    await import_node_fs4.promises.rename(tmp, work);
  }
  const wanted = only ?? new Set(await import_node_fs4.promises.readdir(source));
  for (const name of await import_node_fs4.promises.readdir(work)) {
    const dest = (0, import_node_path3.join)(j.pluginDir, name);
    const st = await import_node_fs4.promises.lstat((0, import_node_path3.join)(work, name));
    const cur = await import_node_fs4.promises.lstat(dest).catch(() => null);
    if (st.isDirectory() || cur?.isDirectory()) await rmrf(dest);
    await import_node_fs4.promises.rename((0, import_node_path3.join)(work, name), dest);
    await c.crash(`${label}:${name}`);
  }
  for (const name of await import_node_fs4.promises.readdir(j.pluginDir)) {
    if (PRESERVED.has(name) || name.startsWith(".tkv-") || wanted.has(name)) continue;
    await rmrf((0, import_node_path3.join)(j.pluginDir, name));
  }
  await rmrf(work);
}
async function verifyStagedPlugin(j) {
  const dir = stagedPlugin(j);
  for (const [name, sha] of Object.entries(j.pluginAssets)) {
    let bytes;
    try {
      bytes = await import_node_fs4.promises.readFile((0, import_node_path3.join)(dir, name));
    } catch {
      throw new ReleaseError("RELEASE_SWAP_FAILED", `staged asset missing: ${name}`);
    }
    if (sha256Hex(bytes) !== sha) throw new ReleaseError("RELEASE_HASH_MISMATCH", `staged asset changed: ${name}`);
  }
}
async function swapPluginForward(j, c) {
  await verifyStagedPlugin(j);
  await import_node_fs4.promises.mkdir(j.pluginDir, { recursive: true });
  await rmrf((0, import_node_path3.join)(j.pluginDir, PLUGIN_RESTORE));
  await replacePluginEntries(j, stagedPlugin(j), PLUGIN_INCOMING, c, "plugin");
}
async function restorePlugin(j, c) {
  if (!await exists(j.rollbackDir)) throw new ReleaseError("RELEASE_SWAP_FAILED", "plugin backup missing");
  await import_node_fs4.promises.mkdir(j.pluginDir, { recursive: true });
  await rmrf((0, import_node_path3.join)(j.pluginDir, PLUGIN_INCOMING));
  await replacePluginEntries(j, j.rollbackDir, PLUGIN_RESTORE, c, "restore");
}
async function restoreRolledBackPlugin(o) {
  const j = await readJournal(o.appData);
  if (!j || j.phase !== "ROLLED_BACK") return { status: "not-applicable", reason: "no rolled-back update" };
  if ((0, import_node_path3.resolve)(j.pluginDir) !== (0, import_node_path3.resolve)(o.expectedPluginDir)) return { status: "not-applicable", reason: "journal names another plugin folder" };
  const version = j.previousVersion.plugin;
  const assets = j.previousPluginAssets;
  if (version === null || !assets || Object.keys(assets).length === 0) return { status: "backup-invalid", detail: "no signed hashes recorded for the rolled-back version" };
  if (!await exists(j.rollbackDir)) return { status: "backup-invalid", detail: `backup ${j.rollbackDir} is missing` };
  for (const [name, sha] of Object.entries(assets)) {
    if (name.includes("/") || name.includes("\\") || name === ".." || name === "." || PRESERVED.has(name) || name.startsWith(".tkv-")) {
      return { status: "backup-invalid", detail: `unsafe asset name ${name}` };
    }
    const bytes = await import_node_fs4.promises.readFile((0, import_node_path3.join)(j.rollbackDir, name)).catch(() => null);
    if (bytes === null) return { status: "backup-invalid", detail: `backup lacks ${name}` };
    if (sha256Hex(bytes) !== sha) return { status: "backup-invalid", detail: `backup ${name} differs from signed ${version}` };
  }
  const c = { paths: swapPaths(o.appData), now: () => /* @__PURE__ */ new Date(), crash: o.crash ?? (() => void 0) };
  await import_node_fs4.promises.mkdir(j.pluginDir, { recursive: true });
  await rmrf((0, import_node_path3.join)(j.pluginDir, PLUGIN_INCOMING));
  await rmrf((0, import_node_path3.join)(j.pluginDir, PLUGIN_RESTORE));
  await replacePluginEntries(j, j.rollbackDir, PLUGIN_RESTORE, c, "repair-restore", new Set(Object.keys(assets)));
  return { status: "restored", version };
}
async function restoreRolledBackPublisher(o) {
  const j = await readJournal(o.appData);
  if (!j || j.phase !== "ROLLED_BACK") return { status: "not-applicable", reason: "no rolled-back update" };
  const ref = j.previousPublisherArchive;
  if (!j.hadPublisher || j.previousVersion.publisher === null) return { status: "not-applicable", reason: "no previous publisher" };
  if (!ref || ref.version !== j.previousVersion.publisher) return { status: "backup-invalid", detail: "no signed archive recorded for the rolled-back publisher" };
  const archive = await verifiedPublisherArchive(o.appData, ref);
  if (!archive.ok) return { status: "backup-invalid", detail: archive.detail };
  const paths = swapPaths(o.appData);
  const work = (0, import_node_path3.join)(o.appData, "staging", `repair-publisher-${(0, import_node_crypto5.randomUUID)().slice(0, 8)}`);
  const fresh = (0, import_node_path3.join)(work, "publisher");
  try {
    await import_node_fs4.promises.mkdir(fresh, { recursive: true });
    try {
      await o.extractArchive(archive.path, fresh);
      await assertTreeContained(fresh);
      const entry = await resolveEntrypoint(fresh, ref.entrypoint);
      const h = await o.healthCheck(entry);
      if (h.adapterVersion !== ref.version) return { status: "backup-invalid", detail: `restored health reports ${h.adapterVersion}, expected ${ref.version}` };
    } catch (e) {
      return { status: "backup-invalid", detail: `archive ${ref.filename} unusable: ${e instanceof Error ? e.message : String(e)}` };
    }
    const marker = { schemaVersion: 1, version: ref.version, entrypoint: ref.entrypoint, archiveSha256: ref.sha256 };
    await import_node_fs4.promises.writeFile((0, import_node_path3.join)(fresh, RUNTIME_MARKER), `${JSON.stringify(marker, null, 2)}
`, { mode: 420 });
    if (await exists(paths.publisherCurrent)) await move(paths.publisherCurrent, (0, import_node_path3.join)(work, "evicted"));
    await move(fresh, paths.publisherCurrent);
    return { status: "restored", version: ref.version };
  } finally {
    await rmrf(work);
  }
}
async function swapPublisherForward(j, c) {
  const { publisherCurrent: cur, publisherPrevious: prev } = c.paths;
  const stage = stagedPublisher(j);
  if (!await exists(stage)) {
    if (await exists(cur)) return;
    throw new ReleaseError("RELEASE_SWAP_FAILED", "staged publisher missing");
  }
  if (j.hadPublisher && await exists(cur) && await exists(prev)) {
    await move(prev, evictedPublisher(j));
    await c.crash("publisher:evict");
  }
  if (j.hadPublisher && await exists(cur) && !await exists(prev)) {
    await move(cur, prev);
    await c.crash("publisher:backup");
  }
  if (!await exists(cur)) {
    await move(stage, cur);
    await c.crash("publisher:activate");
  } else {
    throw new ReleaseError("RELEASE_SWAP_FAILED", "publisher current/ still present");
  }
}
async function restorePublisher(j, c) {
  const { publisherCurrent: cur, publisherPrevious: prev } = c.paths;
  const stage = stagedPublisher(j);
  if (!await exists(stage) && await exists(cur)) {
    await move(cur, stage);
    await c.crash("restore:deactivate");
  }
  if (j.hadPublisher && !await exists(cur) && await exists(prev)) {
    await move(prev, cur);
    await c.crash("restore:reactivate");
  }
  const evicted = evictedPublisher(j);
  if (await exists(evicted) && !await exists(prev)) {
    await move(evicted, prev);
  }
}
async function pruneRollbacks(j) {
  const root = (0, import_node_path3.dirname)(j.rollbackDir);
  let names;
  try {
    names = await import_node_fs4.promises.readdir(root);
  } catch {
    return;
  }
  const dirs = await Promise.all(
    names.map(async (n) => ({ n, p: (0, import_node_path3.join)(root, n), t: (await import_node_fs4.promises.stat((0, import_node_path3.join)(root, n))).mtimeMs }))
  );
  dirs.sort((a, b) => b.t - a.t);
  let kept = 0;
  for (const d of dirs) {
    if (d.n.includes(".tmp-")) {
      await rmrf(d.p);
      continue;
    }
    if (d.p === j.rollbackDir || kept < MAX_ROLLBACKS_PER_PLUGIN - 1) {
      if (d.p !== j.rollbackDir) kept++;
      continue;
    }
    await rmrf(d.p);
  }
}
async function runForward(j, c) {
  if (j.phase === "STAGED") {
    await backupPlugin(j, c);
    await save(c.paths, j, "SWAPPING_PUBLISHER", c.now);
    await c.crash("journal:SWAPPING_PUBLISHER");
  }
  if (j.phase === "SWAPPING_PUBLISHER") {
    await swapPublisherForward(j, c);
    await save(c.paths, j, "SWAPPING_PLUGIN", c.now);
    await c.crash("journal:SWAPPING_PLUGIN");
  }
  if (j.phase === "SWAPPING_PLUGIN") {
    await swapPluginForward(j, c);
    await save(c.paths, j, "COMPLETE", c.now);
    await c.crash("journal:COMPLETE");
  }
  if (j.phase === "COMPLETE") {
    await rmrf(j.stagingDir);
    await pruneRollbacks(j);
  }
}
async function runRollback(j, c, reason, pinTarget = true) {
  if (j.phase !== "ROLLING_BACK") {
    j.rollbackFrom = j.phase;
    j.failure = reason;
    j.pinTarget = pinTarget;
    await save(c.paths, j, "ROLLING_BACK", c.now);
    await c.crash("journal:ROLLING_BACK");
  }
  const from = j.rollbackFrom ?? "STAGED";
  if (from === "SWAPPING_PLUGIN" || from === "COMPLETE") await restorePlugin(j, c);
  if (from !== "STAGED") await restorePublisher(j, c);
  await rmrf(j.stagingDir);
  await rmrf(`${j.rollbackDir}.tmp-${j.id}`);
  await save(c.paths, j, "ROLLED_BACK", c.now);
}
function rollbackName(v) {
  if (v === null) return "none";
  return parseVersion(v) ? v : "unknown";
}
function pluginDirFor(vaultDir, pluginId) {
  return (0, import_node_path3.join)(vaultDir, ".obsidian", "plugins", pluginId);
}
function signedAssetsOfInstalled(j, pluginDir, installed) {
  if (!j || installed === null || (0, import_node_path3.resolve)(j.pluginDir) !== (0, import_node_path3.resolve)(pluginDir)) return {};
  if (j.phase === "COMPLETE" && j.targetVersion.plugin === installed) return { previousPluginAssets: j.pluginAssets };
  if (j.phase === "ROLLED_BACK" && j.previousVersion.plugin === installed && j.previousPluginAssets) return { previousPluginAssets: j.previousPluginAssets };
  return {};
}
function signedArchiveOfInstalled(j, installed) {
  if (!j || installed === null) return {};
  if (j.phase === "COMPLETE" && j.publisherArchive?.version === installed) return { previousPublisherArchive: j.publisherArchive };
  if (j.phase === "ROLLED_BACK" && j.previousPublisherArchive?.version === installed) return { previousPublisherArchive: j.previousPublisherArchive };
  return {};
}
async function applyStagedRelease(staged, o) {
  const c = { paths: swapPaths(o.appData), now: o.now ?? (() => /* @__PURE__ */ new Date()), crash: o.crash ?? (() => void 0) };
  const existing = await readJournal(o.appData);
  if (existing && !isTerminal(existing.phase)) {
    throw new ReleaseError("RELEASE_SWAP_FAILED", `unfinished update journal in phase ${existing.phase}`);
  }
  const t = staged.target;
  const ts = c.now().toISOString();
  const pluginAssets = {};
  for (const [name, a] of Object.entries(t.pluginAssets)) pluginAssets[name] = a.sha256;
  const j = {
    schemaVersion: 1,
    id: (0, import_node_crypto5.randomUUID)(),
    phase: "STAGED",
    channel: o.channel,
    manifestSequence: o.manifestSequence,
    pluginId: t.pluginId,
    pluginDir: pluginDirFor(o.vaultDir, t.pluginId),
    targetVersion: { plugin: t.pluginVersion, publisher: t.publisherVersion },
    previousVersion: o.previousVersion,
    hadPublisher: await exists(c.paths.publisherCurrent),
    pluginAssets,
    ...signedAssetsOfInstalled(existing, pluginDirFor(o.vaultDir, t.pluginId), o.previousVersion.plugin),
    publisherArchive: { version: t.publisherVersion, filename: t.publisherBinary.filename, sha256: t.publisherBinary.sha256, entrypoint: t.publisherBinary.entrypoint },
    ...signedArchiveOfInstalled(existing, o.previousVersion.publisher),
    stagingDir: staged.dir,
    rollbackDir: (0, import_node_path3.join)(o.appData, "rollback", t.pluginId, rollbackName(o.previousVersion.plugin)),
    startedAt: ts,
    updatedAt: ts
  };
  validateJournal(j, o.appData);
  await save(c.paths, j, "STAGED", c.now);
  await c.crash("journal:STAGED");
  try {
    await runForward(j, c);
  } catch (e) {
    if (e instanceof SimulatedCrash) throw e;
    const reason = e instanceof Error ? e.message : String(e);
    try {
      await runRollback(j, c, reason);
    } catch (e2) {
      throw new ReleaseError("RELEASE_SWAP_FAILED", `${reason}; rollback failed: ${e2 instanceof Error ? e2.message : String(e2)}`);
    }
    throw new ReleaseError("RELEASE_SWAP_FAILED", `${reason} (rolled back)`);
  }
  return j;
}
async function recoverUpdateJournal(o) {
  const c = { paths: swapPaths(o.appData), now: o.now ?? (() => /* @__PURE__ */ new Date()), crash: o.crash ?? (() => void 0) };
  const j = await readJournal(o.appData);
  if (j && (0, import_node_path3.resolve)(j.pluginDir) !== (0, import_node_path3.resolve)(o.expectedPluginDir)) {
    throw new ReleaseError("UPDATE_JOURNAL_CORRUPT", "journal names another plugin folder");
  }
  if (!j || j.phase === "ROLLED_BACK") return { action: "none", journal: j };
  const firstInstall = !j.hadPublisher || j.previousVersion.plugin === null;
  if (j.phase === "COMPLETE" && (o.mode === "auto" || firstInstall)) {
    await runForward(j, c);
    return { action: "none", journal: j };
  }
  if (j.phase === "ROLLING_BACK") {
    await runRollback(j, c, j.failure ?? "resumed");
    return { action: "rolled-back", journal: j, reason: j.failure ?? "resumed" };
  }
  if (o.mode === "auto" && j.phase === "SWAPPING_PLUGIN") {
    try {
      await runForward(j, c);
      return { action: "completed", journal: j };
    } catch (e) {
      if (e instanceof SimulatedCrash) throw e;
      const reason2 = `resume failed: ${e instanceof Error ? e.message : String(e)}`;
      await runRollback(j, c, reason2);
      return { action: "rolled-back", journal: j, reason: reason2 };
    }
  }
  const reason = o.mode === "rollback" ? "user-requested rollback" : `interrupted in ${j.phase}`;
  await runRollback(j, c, reason, o.mode === "rollback");
  return { action: "rolled-back", journal: j, reason };
}

// src/common.ts
var PLUGIN_ID = "team-knowledge-vault";
var VAULT_ID = /^[a-z0-9][a-z0-9-]{2,63}$/;
var EXIT = {
  OK: 0,
  USAGE: 2,
  PREREQ: 10,
  CLONE: 11,
  TRUST: 12,
  RELEASE: 13,
  OBSIDIAN_RUNNING: 14,
  JOURNAL: 15,
  HEALTH: 16
};
var BootstrapError = class extends Error {
  constructor(exitCode, code, message) {
    super(message);
    this.exitCode = exitCode;
    this.code = code;
    this.name = "BootstrapError";
  }
  exitCode;
  code;
};
async function readSignedFile(path4) {
  try {
    const [bytes, sigText] = await Promise.all([import_node_fs5.promises.readFile(path4), import_node_fs5.promises.readFile(`${path4}.sig`, "utf8")]);
    return { bytes, sigText };
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
}
function peekVaultId(file) {
  if (!file) return null;
  try {
    const v = JSON.parse(Buffer.from(file.bytes).toString("utf8")).vaultId;
    return typeof v === "string" && VAULT_ID.test(v) ? v : null;
  } catch {
    return null;
  }
}
var configPath = (vault) => (0, import_node_path4.join)(vault, ".team-vault", "config.json");
var manifestPath = (vault, ch) => (0, import_node_path4.join)(vault, ".team-vault", `plugin-manifest.${ch}.json`);
var dataJsonPath = (vault) => (0, import_node_path4.join)(pluginDirFor(vault, PLUGIN_ID), "data.json");
async function readDataJson(vault) {
  try {
    const v = JSON.parse(await import_node_fs5.promises.readFile(dataJsonPath(vault), "utf8"));
    return v !== null && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
async function mergeDataJson(vault, patch) {
  const cur = await readDataJson(vault);
  await writeFileAtomic(dataJsonPath(vault), `${JSON.stringify({ ...cur, ...patch }, null, 2)}
`, 420);
}
async function requireObsidianClosed(sys) {
  if (await sys.isProcessRunning("Obsidian")) {
    throw new BootstrapError(EXIT.OBSIDIAN_RUNNING, "OBSIDIAN_RUNNING", "Obsidian is running. Quit Obsidian completely and run this command again.");
  }
}
function gitFailure(r, operation) {
  const e = classifyGitStderr(r, { operation }).error;
  return { code: e.code, summary: e.summary, remediation: e.remediation };
}
function vaultRepoUrl(sys, repo) {
  if (sys.vaultRepoUrlOverride) return sys.vaultRepoUrlOverride;
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo) || repo.split("/").some((s) => s === "." || s === "..")) {
    throw new BootstrapError(EXIT.USAGE, "BAD_REPO", `--repo must be <owner>/<name>, got ${repo}`);
  }
  return `https://${sys.anchors.allowedGitHost}/${repo.replace(/\.git$/, "")}.git`;
}

// src/install.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs11 = require("node:fs");
var import_node_path9 = require("node:path");

// ../plugin/src/release/fetch.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs6 = require("node:fs");
var import_node_path5 = require("node:path");
var HOST = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*(?::\d{1,5})?$/i;
var REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
var MAX_RELEASE_BLOB_BYTES = 512 * 1024 * 1024;
function releaseRepoUrl(anchors) {
  const host = anchors.allowedGitHost;
  const repo = anchors.allowedReleaseRepo.replace(/\.git$/, "");
  if (!HOST.test(host) || !REPO.test(repo) || repo.split("/").some((s) => s === "." || s === "..")) {
    throw new ReleaseError("RELEASE_MANIFEST_UNSAFE", "compiled release repo is not a plain host/owner/name");
  }
  return `https://${host}/${repo}.git`;
}
function gitFailure2(code, what, r) {
  const hint = classifyGitStderr(r, { operation: code === "RELEASE_FETCH_FAILED" ? "fetch" : "other" });
  return new ReleaseError(code, `${what}: ${hint.error.code} ${hint.error.detailsRedacted}`.trim());
}
var ReleaseCache = class _ReleaseCache {
  constructor(git, dir, url) {
    this.git = git;
    this.dir = dir;
    this.url = url;
  }
  git;
  dir;
  url;
  static forAppData(git, appData, anchors) {
    return new _ReleaseCache(git, (0, import_node_path5.join)(appData, "release-cache"), releaseRepoUrl(anchors));
  }
  async ensureRepo() {
    if (await exists((0, import_node_path5.join)(this.dir, "HEAD"))) return;
    await import_node_fs6.promises.mkdir((0, import_node_path5.dirname)(this.dir), { recursive: true });
    const r = await this.git.exec(["init", "--bare", "-q", this.dir], { cwd: (0, import_node_path5.dirname)(this.dir) });
    if (r.exitCode !== 0) throw gitFailure2("RELEASE_FETCH_FAILED", "init release cache", r);
  }
  async fetch(ref, signal) {
    if (!isSafeRef(ref)) throw new ReleaseError("RELEASE_MANIFEST_UNSAFE", "releaseRef");
    await this.ensureRepo();
    const local = `refs/tkv/${ref.slice("refs/tags/".length)}`;
    const opts = { cwd: this.dir, timeoutMs: NETWORK_GIT_TIMEOUT_MS, ...signal ? { signal } : {} };
    const r = await this.git.exec(["fetch", "--depth", "1", "--no-tags", "--no-write-fetch-head", "--", this.url, `+${ref}:${local}`], opts);
    if (r.exitCode !== 0) throw gitFailure2("RELEASE_FETCH_FAILED", `fetch ${ref}`, r);
    const rev = await this.git.exec(["rev-parse", "--verify", "--quiet", `${local}^{commit}`], { cwd: this.dir });
    const oid = rev.stdout.trim();
    if (rev.exitCode !== 0 || !/^[0-9a-f]{40,64}$/.test(oid)) throw gitFailure2("RELEASE_FETCH_FAILED", `resolve ${ref}`, rev);
    return oid;
  }
  /** Exact bytes of `<commit>:<repoPath>` (equivalent to extracting it with `git archive`). */
  async readBlob(commit, repoPath) {
    if (!/^[0-9a-f]{40,64}$/.test(commit) || !isSafeRelPath(repoPath)) {
      throw new ReleaseError("RELEASE_MANIFEST_UNSAFE", `blob path ${repoPath}`);
    }
    const r = await this.git.exec(["cat-file", "blob", `${commit}:${repoPath}`], {
      cwd: this.dir,
      maxBufferBytes: MAX_RELEASE_BLOB_BYTES
    });
    if (r.exitCode !== 0) throw gitFailure2("RELEASE_ASSET_MISSING", repoPath, r);
    return r.stdoutBuffer;
  }
};

// ../plugin/src/release/installed.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs7 = require("node:fs");
var import_node_path6 = require("node:path");
async function readJsonObject(path4) {
  try {
    const v = JSON.parse(await import_node_fs7.promises.readFile(path4, "utf8"));
    return v !== null && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}
var versionOrNull = (v) => typeof v === "string" && parseVersion(v) ? v : null;
async function readInstalledPair(appData, pluginDir) {
  const plugin = await readJsonObject((0, import_node_path6.join)(pluginDir, "manifest.json"));
  const runtime = await readJsonObject((0, import_node_path6.join)(swapPaths(appData).publisherCurrent, RUNTIME_MARKER));
  return { plugin: versionOrNull(plugin?.version), publisher: versionOrNull(runtime?.version) };
}
async function enableCommunityPlugins(vaultDir, ids) {
  const path4 = (0, import_node_path6.join)(vaultDir, ".obsidian", "community-plugins.json");
  let list = [];
  try {
    const raw = JSON.parse(await import_node_fs7.promises.readFile(path4, "utf8"));
    if (!Array.isArray(raw) || raw.some((x) => typeof x !== "string")) return { changed: [], skipped: "malformed" };
    list = raw;
  } catch (e) {
    if (e.code !== "ENOENT") return { changed: [], skipped: "malformed" };
  }
  const missing = ids.filter((id) => !list.includes(id));
  if (missing.length === 0) return { changed: [] };
  await writeFileAtomic(path4, `${JSON.stringify([...list, ...missing], null, 2)}
`, 420);
  return { changed: missing };
}
async function findCorruptPluginAssets(pluginDir, assets) {
  const bad = [];
  for (const [name, a] of Object.entries(assets)) {
    try {
      if (sha256Hex(await import_node_fs7.promises.readFile((0, import_node_path6.join)(pluginDir, name))) !== a.sha256) bad.push(name);
    } catch {
      bad.push(name);
    }
  }
  return bad;
}
async function activePublisherEntrypoint(appData) {
  const cur = swapPaths(appData).publisherCurrent;
  const m = await readJsonObject((0, import_node_path6.join)(cur, RUNTIME_MARKER));
  const entry = m?.entrypoint;
  if (typeof entry !== "string" || !isSafeRelPath(entry)) return null;
  return (0, import_node_path6.join)(cur, ...entry.split("/"));
}

// ../plugin/src/release/reconciler.ts
init_define_TKV_TRUST_ANCHORS();
async function reconcileRelease(manifestFile, d) {
  const now = d.now ?? (() => /* @__PURE__ */ new Date());
  const journal = await readJournal(d.appData).catch((e) => {
    throw asReleaseError(e, "UPDATE_JOURNAL_CORRUPT");
  });
  if (journal && !isTerminal(journal.phase)) return { status: "deferred", reason: "JOURNAL_PENDING" };
  const state = await d.trustStore.readAntiReplay();
  const verified = verifyPluginManifest({ file: manifestFile, channel: d.channel, anchors: d.anchors, state, now: now() });
  if (!verified.ok) return { status: "rejected", code: verified.code, ...verified.detail ? { detail: verified.detail } : {} };
  await d.trustStore.writeAntiReplay(verified.state);
  const pluginDir = pluginDirFor(d.vaultDir, d.pluginId);
  const installed = await readInstalledPair(d.appData, pluginDir);
  const plan = planReconcile({
    manifest: verified.manifest,
    pluginId: d.pluginId,
    installed,
    platform: platformKey(d.platform ?? process.platform, d.arch ?? process.arch),
    policy: d.policy,
    pin: d.overridePin ? null : pinFromJournal(journal)
  });
  if (!plan.ok) return { status: "failed", code: plan.code, detail: plan.detail };
  if (plan.action === "ignored") return { status: "ignored", reason: "rolled-back-pin" };
  let rec;
  if (plan.action === "none") {
    if (!d.force) return { status: "up-to-date" };
    rec = { ok: true, action: "reconcile", target: plan.target, installed, direction: "reinstall", major: false, autoApply: true };
  } else {
    rec = plan;
  }
  if (!rec.autoApply && !(d.confirm && await d.confirm(rec))) return { status: "confirmation-required", plan: rec };
  if (!await d.publisherIdle()) return { status: "deferred", reason: "PUBLISHER_BUSY" };
  let staged;
  try {
    staged = await stageRelease({
      cache: d.releaseCache ?? ReleaseCache.forAppData(d.git, d.appData, d.anchors),
      appData: d.appData,
      target: rec.target,
      extractArchive: d.extractArchive ?? systemTarExtractor,
      healthCheck: d.healthCheck ?? spawnHealthCheck,
      ...d.signal ? { signal: d.signal } : {}
    });
  } catch (e) {
    const err = asReleaseError(e, "RELEASE_FETCH_FAILED");
    return { status: "failed", code: err.code, detail: err.detail };
  }
  if (!await d.publisherIdle()) {
    await rmrf(staged.dir);
    return { status: "deferred", reason: "PUBLISHER_BUSY" };
  }
  try {
    await applyStagedRelease(staged, {
      appData: d.appData,
      vaultDir: d.vaultDir,
      channel: d.channel,
      manifestSequence: rec.target.manifestSequence,
      previousVersion: installed,
      now,
      ...d.crash ? { crash: d.crash } : {}
    });
  } catch (e) {
    if (e instanceof SimulatedCrash) throw e;
    const err = asReleaseError(e, "RELEASE_SWAP_FAILED");
    return { status: "failed", code: err.code, detail: err.detail };
  }
  const enabled = rec.target.pluginRequired ? await enableCommunityPlugins(d.vaultDir, [d.pluginId]) : { changed: [] };
  return {
    status: "updated",
    plugin: { from: installed.plugin, to: rec.target.pluginVersion },
    publisher: { from: installed.publisher, to: rec.target.publisherVersion },
    reloadRequired: installed.plugin !== rec.target.pluginVersion,
    enabled: enabled.changed
  };
}

// ../plugin/src/settings/obsidian-settings.ts
init_define_TKV_TRUST_ANCHORS();
var fs8 = __toESM(require("node:fs/promises"), 1);
var path2 = __toESM(require("node:path"), 1);

// ../plugin/src/logging/metrics.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_crypto6 = require("node:crypto");
var fs7 = __toESM(require("node:fs/promises"), 1);
var path = __toESM(require("node:path"), 1);
var MS_PER_DAY = 24 * 60 * 60 * 1e3;
async function writeJsonAtomic(filePath, payload) {
  const dir = path.dirname(filePath);
  await fs7.mkdir(dir, { recursive: true, mode: 448 });
  const tmpName = `${path.basename(filePath)}.${process.pid}.${(0, import_node_crypto6.randomBytes)(6).toString("hex")}.tmp`;
  const tmpPath = path.join(dir, tmpName);
  const serialized2 = `${JSON.stringify(payload, null, 2)}
`;
  let handle;
  try {
    handle = await fs7.open(tmpPath, "w", 384);
    await handle.writeFile(serialized2, "utf8");
    await handle.sync();
    await handle.close();
    handle = void 0;
    await fs7.rename(tmpPath, filePath);
  } catch (err) {
    if (handle) {
      await handle.close().catch(() => void 0);
    }
    await fs7.unlink(tmpPath).catch(() => void 0);
    throw err;
  }
}

// ../plugin/src/settings/obsidian-settings.ts
var ENFORCED_OBSIDIAN_SETTINGS_KEYS = [
  "newLinkFormat",
  "useMarkdownLinks",
  "attachmentFolderPath",
  "alwaysUpdateLinks"
];
async function seedObsidianAppJson(vaultRoot, desired) {
  const appJsonPath = path2.join(vaultRoot, ".obsidian", "app.json");
  let existing = {};
  try {
    const raw = await fs8.readFile(appJsonPath, "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error(`${appJsonPath} must contain a JSON object`);
    }
    existing = parsed;
  } catch (err) {
    if (err.code !== "ENOENT") {
      throw err;
    }
  }
  const changedKeys = [];
  const next = { ...existing };
  for (const k of ENFORCED_OBSIDIAN_SETTINGS_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(desired, k) || desired[k] === void 0) {
      continue;
    }
    if (next[k] !== desired[k]) {
      next[k] = desired[k];
      changedKeys.push(k);
    }
  }
  if (changedKeys.length > 0) {
    await writeJsonAtomic(appJsonPath, next);
    return { appJsonPath, changedKeys, written: true };
  }
  try {
    await fs8.access(appJsonPath);
    return { appJsonPath, changedKeys: [], written: false };
  } catch {
    await writeJsonAtomic(appJsonPath, next);
    return { appJsonPath, changedKeys: [], written: true };
  }
}
async function ensureCommunityPluginEnabled(vaultRoot, pluginId = "team-knowledge-vault") {
  const filePath = path2.join(vaultRoot, ".obsidian", "community-plugins.json");
  let existing = [];
  try {
    const raw = await fs8.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === "string")) {
      throw new Error(`${filePath} must contain a JSON array of plugin IDs`);
    }
    existing = parsed;
  } catch (err) {
    if (err.code !== "ENOENT") {
      throw err;
    }
  }
  if (existing.includes(pluginId)) {
    return { filePath, plugins: [...existing], added: false };
  }
  const updated = [...existing, pluginId];
  await writeJsonAtomic(filePath, updated);
  return { filePath, plugins: updated, added: true };
}

// ../plugin/src/trust/index.ts
init_define_TKV_TRUST_ANCHORS();

// ../plugin/src/trust/state-store.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs8 = require("node:fs");
var import_node_os = require("node:os");
var import_node_path7 = require("node:path");
var VAULT_ID2 = /^[a-z0-9][a-z0-9-]{2,63}$/;
function resolveTkvAppData(env = process.env, platform = process.platform) {
  if (platform === "win32") {
    const local = env.LOCALAPPDATA;
    if (!local) throw new Error("LOCALAPPDATA is not set");
    return (0, import_node_path7.join)(local, "TeamKnowledgeVault");
  }
  if (platform === "darwin") return (0, import_node_path7.join)((0, import_node_os.homedir)(), "Library", "Application Support", "TeamKnowledgeVault");
  return (0, import_node_path7.join)(env.XDG_DATA_HOME ?? (0, import_node_path7.join)((0, import_node_os.homedir)(), ".local", "share"), "TeamKnowledgeVault");
}
var queues = /* @__PURE__ */ new Map();
async function serialized(key, fn) {
  const prev = queues.get(key) ?? Promise.resolve();
  const run3 = prev.then(fn, fn);
  const tail = run3.catch(() => void 0);
  queues.set(key, tail);
  try {
    return await run3;
  } finally {
    if (queues.get(key) === tail) queues.delete(key);
  }
}
async function writeAtomic(path4, data) {
  const tmp = `${path4}.${process.pid}.${Date.now()}.tmp`;
  const fh = await import_node_fs8.promises.open(tmp, "w", 384);
  try {
    await fh.writeFile(data, "utf8");
    await fh.sync();
  } finally {
    await fh.close();
  }
  await import_node_fs8.promises.rename(tmp, path4);
}
async function readJson(path4) {
  try {
    return JSON.parse(await import_node_fs8.promises.readFile(path4, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return null;
    if (e instanceof SyntaxError) return null;
    throw e;
  }
}
var TrustStateStore = class {
  constructor(appData, vaultId) {
    this.vaultId = vaultId;
    if (!VAULT_ID2.test(vaultId)) throw new Error(`invalid vaultId: ${vaultId}`);
    this.dir = (0, import_node_path7.join)(appData, "state");
  }
  vaultId;
  dir;
  get statePath() {
    return (0, import_node_path7.join)(this.dir, `${this.vaultId}.json`);
  }
  get lkgPath() {
    return (0, import_node_path7.join)(this.dir, `${this.vaultId}-lkg-config.json`);
  }
  async readAntiReplay() {
    const raw = await readJson(this.statePath);
    return parseAntiReplayState(raw?.antiReplay);
  }
  /**
   * Monotonic merge: re-reads the file and keeps, per key set and field, the max of the stored
   * and supplied marks, so a write based on a stale read can never lower a mark (R-3, R-18).
   * Writes to the same file are serialized within the process; one plugin instance per vault is
   * enforced by the advisory lock (T-004).
   */
  async writeAntiReplay(state) {
    await serialized(this.statePath, async () => {
      await import_node_fs8.promises.mkdir(this.dir, { recursive: true });
      const raw = await readJson(this.statePath);
      const base = raw !== null && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
      const merged = mergeAntiReplay(parseAntiReplayState(base.antiReplay), state);
      await writeAtomic(this.statePath, `${JSON.stringify({ ...base, antiReplay: merged }, null, 2)}
`);
    });
  }
  async readLkg() {
    const raw = await readJson(this.lkgPath);
    if (!raw || typeof raw.configBase64 !== "string" || typeof raw.sig !== "string") return null;
    return { bytes: Buffer.from(raw.configBase64, "base64"), sigText: raw.sig };
  }
  async writeLkg(file) {
    if (file.sigText === null) throw new Error("LKG must be signed");
    await import_node_fs8.promises.mkdir(this.dir, { recursive: true });
    const body = { schemaVersion: 1, configBase64: Buffer.from(file.bytes).toString("base64"), sig: file.sigText.trim() };
    await writeAtomic(this.lkgPath, `${JSON.stringify(body, null, 2)}
`);
  }
  async deleteLkg() {
    await import_node_fs8.promises.rm(this.lkgPath, { force: true });
  }
};

// ../plugin/src/trust/index.ts
async function loadAndPersistVaultConfig(pulled, anchors, store) {
  const result = loadVaultConfig({
    pulled,
    lkg: await store.readLkg(),
    anchors,
    state: await store.readAntiReplay()
  });
  if (result.source === "pulled") await store.writeAntiReplay(result.state);
  if (result.newLkg) await store.writeLkg(result.newLkg);
  if (result.discardLkg) await store.deleteLkg();
  return result;
}

// src/prereqs.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs9 = require("node:fs");

// ../plugin/src/settings/vault-path.ts
init_define_TKV_TRUST_ANCHORS();
var path3 = __toESM(require("node:path"), 1);
var MAX_VAULT_ROOT_LENGTH = 100;
function pathApi(platform) {
  return platform === "win32" ? path3.win32 : path3.posix;
}
function stripTrailingSeparators(p, platform) {
  const api = pathApi(platform);
  const root = api.parse(p).root;
  let out = p;
  while (out.length > root.length && (out.endsWith("/") || out.endsWith("\\"))) {
    out = out.slice(0, -1);
  }
  return out;
}
function normalizeForPlatform(rawPath, platform) {
  const trimmed = rawPath.trim();
  if (trimmed === "") return "";
  const api = pathApi(platform);
  const slashed = platform === "win32" ? trimmed.replace(/\//g, "\\") : trimmed;
  return stripTrailingSeparators(api.normalize(slashed), platform);
}
function isFullyQualified(p, platform) {
  if (platform !== "win32") return p.startsWith("/");
  return /^[A-Za-z]:\\/.test(p) || /^\\\\[^\\]+\\[^\\]+/.test(p);
}
function homeFor(platform, env, homeDir) {
  const h = homeDir ?? (platform === "win32" ? env["USERPROFILE"] ?? env["HOME"] : env["HOME"]);
  return h && h.trim() !== "" ? h : void 0;
}
function resolveVaultRoot(rawPath, platform, env, homeDir) {
  let input = rawPath.trim();
  if (input === "~" || input.startsWith("~/") || input.startsWith("~\\")) {
    const home = homeFor(platform, env, homeDir);
    if (home === void 0) return { resolved: input, absolute: false };
    input = home + (platform === "win32" ? "\\" : "/") + input.slice(1);
  }
  const resolved = normalizeForPlatform(input, platform);
  return {
    resolved,
    absolute: resolved !== "" && isFullyQualified(resolved, platform)
  };
}
function isInsideRoot(candidate, root, platform) {
  const normCandidate = normalizeForPlatform(candidate, platform);
  const normRoot = normalizeForPlatform(root, platform);
  if (!normRoot || normRoot === "/" || normRoot === "\\") return false;
  const sep2 = platform === "win32" ? "\\" : "/";
  const a = platform === "win32" || platform === "darwin" ? normCandidate.toLowerCase() : normCandidate;
  const b = platform === "win32" || platform === "darwin" ? normRoot.toLowerCase() : normRoot;
  return a === b || a.startsWith(`${b}${sep2}`);
}
function detectCloudSyncProvider(normalizedPath, platform, env, homeDir) {
  const envRoots = [
    { key: "OneDrive", provider: "OneDrive" },
    { key: "OneDriveCommercial", provider: "OneDrive" },
    { key: "OneDriveConsumer", provider: "OneDrive" },
    { key: "Dropbox", provider: "Dropbox" }
  ];
  for (const { key, provider } of envRoots) {
    const val = env[key];
    if (val && isInsideRoot(normalizedPath, val, platform)) {
      return provider;
    }
  }
  const effectiveHome = homeFor(platform, env, homeDir);
  if (effectiveHome) {
    const macICloud = `${normalizeForPlatform(effectiveHome, platform)}/Library/Mobile Documents`;
    if (isInsideRoot(normalizedPath, macICloud, platform)) {
      return "iCloud";
    }
    const macCloudStorage = `${normalizeForPlatform(effectiveHome, platform)}/Library/CloudStorage`;
    if (isInsideRoot(normalizedPath, macCloudStorage, platform)) {
      const lower = normalizedPath.toLowerCase();
      if (lower.includes("onedrive")) return "OneDrive";
      if (lower.includes("dropbox")) return "Dropbox";
      if (lower.includes("googledrive")) return "GoogleDrive";
      return "CloudStorage";
    }
  }
  const segments = normalizedPath.split(/[\\/]+/).filter((s) => s.length > 0);
  for (let i = 0; i < segments.length; i += 1) {
    const lower = segments[i].toLowerCase();
    if (lower === "onedrive" || lower.startsWith("onedrive - ") || lower.startsWith("onedrive-")) {
      return "OneDrive";
    }
    if (lower === "sharepoint" || lower.startsWith("sharepoint - ")) {
      return "SharePoint";
    }
    if (lower === "dropbox" || lower.startsWith("dropbox (")) {
      return "Dropbox";
    }
    if (lower === "google drive" || lower === "googledrive") {
      return "GoogleDrive";
    }
    if (lower === "iclouddrive" || lower === "icloud drive") {
      return "iCloud";
    }
    if (lower === "mobile documents" && i > 0 && segments[i - 1]?.toLowerCase() === "library") {
      return "iCloud";
    }
    if (lower === "cloudstorage" && i > 0 && segments[i - 1]?.toLowerCase() === "library") {
      return "CloudStorage";
    }
  }
  return null;
}
function validateVaultRootPath(vaultPath, options) {
  const platform = options?.platform ?? process.platform;
  const env = options?.env ?? process.env;
  const maxRootLength = options?.maxRootLength ?? MAX_VAULT_ROOT_LENGTH;
  const { resolved: normalizedPath, absolute } = resolveVaultRoot(
    vaultPath,
    platform,
    env,
    options?.homeDir
  );
  const rootLength = normalizedPath.length;
  const tooLong = rootLength > maxRootLength;
  const cloudSyncProvider = detectCloudSyncProvider(
    normalizedPath,
    platform,
    env,
    options?.homeDir
  );
  const reasons = [];
  if (!absolute) {
    reasons.push(
      `Vault root path "${vaultPath.trim()}" is not an absolute path (after ~ expansion); its real length cannot be measured.`
    );
  }
  if (tooLong) {
    reasons.push(
      `Vault root path is ${rootLength} characters, exceeding the ${maxRootLength}-character limit required for Windows MAX_PATH headroom.`
    );
  }
  if (cloudSyncProvider !== null) {
    reasons.push(
      `Vault path resides inside a cloud-synced folder (${cloudSyncProvider}), which can corrupt .git/index during concurrent syncs.`
    );
  }
  return {
    ok: absolute && !tooLong && cloudSyncProvider === null,
    normalizedPath,
    absolute,
    rootLength,
    maxRootLength,
    tooLong,
    cloudSyncProvider,
    reasons
  };
}

// src/prereqs.ts
var pass = (step, name, detail) => ({ step, name, status: "pass", detail });
var fail2 = (step, name, detail, remediation) => ({ step, name, status: "fail", detail, remediation });
var warn = (step, name, detail, remediation) => ({ step, name, status: "warn", detail, remediation });
function checkPlatform(sys) {
  const key = platformKey(sys.platform, sys.arch);
  return key ? pass(1, "OS & arch", key) : fail2(1, "OS & arch", `${sys.platform}-${sys.arch}`, "Supported: Windows 10/11 x64, macOS 13+ (Apple silicon or Intel).");
}
async function checkObsidian(sys) {
  for (const p of sys.obsidianCandidates) {
    try {
      await import_node_fs9.promises.access(p);
      return pass(2, "Obsidian Desktop", p);
    } catch {
    }
  }
  return warn(2, "Obsidian Desktop", "not found in the standard install locations", "Install Obsidian (1.6.0 or later) from the IT software center before opening the vault.");
}
async function checkCredentialManager(git, cwd) {
  const helpers = await git.exec(["config", "--get-all", "credential.helper"], { cwd, includeBaseConfig: false, timeoutMs: LOCAL_GIT_TIMEOUT_MS });
  const values = helpers.exitCode === 0 ? helpers.stdout.split(/\r?\n/).map((l) => l.trim()).filter(Boolean) : [];
  if (!values.some((v) => /manager/i.test(v))) {
    return fail2(
      4,
      "Git Credential Manager",
      values.length ? `credential.helper = ${values.join(", ")}` : "no credential.helper configured",
      "Install or enable Git Credential Manager per the IT knowledge-base article. tkv-bootstrap does not change your global Git config."
    );
  }
  const ver = await git.exec(["credential-manager", "--version"], { cwd, includeBaseConfig: false, timeoutMs: LOCAL_GIT_TIMEOUT_MS });
  if (ver.exitCode !== 0) {
    return fail2(4, "Git Credential Manager", "credential.helper names GCM but `git credential-manager` is not runnable", "Reinstall Git Credential Manager (macOS: it is not bundled with Apple Git).");
  }
  return pass(4, "Git Credential Manager", ver.stdout.trim().split(/\r?\n/)[0] ?? "ok");
}
async function checkIdentity(git, cwd, local) {
  const get = async (k) => {
    const r = await git.exec(["config", "--get", k], { cwd, includeBaseConfig: false, timeoutMs: LOCAL_GIT_TIMEOUT_MS });
    return r.exitCode === 0 ? r.stdout.trim() : "";
  };
  const name = local.name ?? await get("user.name");
  const email = local.email ?? await get("user.email");
  if (!name || !email || !email.includes("@")) {
    return { ...fail2(5, "Git identity", `user.name=${name || "(unset)"} user.email=${email || "(unset)"}`, 'Pass --git-name "First Last" --git-email you@corp.example to set them for this vault only.') };
  }
  return { ...pass(5, "Git identity", `${name} <${email}>`), name, email };
}
async function checkRemote(git, cwd, label, url) {
  const r = await git.exec(["ls-remote", "--", url, "HEAD"], { cwd, mode: "interactive", timeoutMs: RECONNECT_GIT_TIMEOUT_MS });
  if (r.exitCode === 0) return pass(7, `Access: ${label}`, url);
  const f = gitFailure(r, "ls-remote");
  const step = ["NETWORK_UNREACHABLE", "PROXY_ERROR", "CAPTIVE_PORTAL_DETECTED", "TLS_CERT_ERROR"].includes(f.code) ? 6 : 7;
  return fail2(step, `Access: ${label}`, `${f.code}: ${f.summary}`, f.remediation);
}
function releaseUrlFor(sys) {
  return sys.releaseRepoOverride ?? releaseRepoUrl(sys.anchors);
}
function checkVaultPath(sys, vault, allowCloudSync) {
  const v = validateVaultRootPath(vault, { platform: sys.platform, env: sys.env, homeDir: sys.homeDir });
  const base = { normalizedPath: v.normalizedPath };
  if (!v.absolute || v.tooLong) return { ...fail2(8, "Vault path", v.reasons.join("; ") || v.normalizedPath, "Choose a local folder such as ~/Vaults/team-knowledge-vault (\u2264 100 characters)."), ...base };
  if (v.cloudSyncProvider) {
    if (!allowCloudSync) return { ...fail2(8, "Vault path", `inside ${v.cloudSyncProvider}`, "Cloud-synced folders corrupt Git repositories. Choose a local folder, or pass --allow-cloud-sync-path to accept the risk."), ...base };
    return { ...warn(8, "Vault path", `inside ${v.cloudSyncProvider} (override accepted)`, "Expect Git corruption from concurrent cloud sync."), ...base };
  }
  if (!v.ok) return { ...fail2(8, "Vault path", v.reasons.join("; "), "Choose a different folder."), ...base };
  return { ...pass(8, "Vault path", v.normalizedPath), ...base };
}
async function checkWriteAccess(git, vault) {
  const r = await git.exec(["push", "--dry-run", "--no-verify", "--porcelain", "origin", "HEAD:refs/heads/main"], {
    cwd: vault,
    mode: "interactive",
    timeoutMs: RECONNECT_GIT_TIMEOUT_MS
  });
  if (r.exitCode === 0) return pass(7, "Write access: vault repo", "push --dry-run accepted");
  const f = gitFailure(r, "push");
  return fail2(7, "Write access: vault repo", `${f.code}: ${f.summary}`, "Request write access to the vault repository (GHE access request), then re-run install; it resumes.");
}

// src/state.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs10 = require("node:fs");
var import_node_path8 = require("node:path");
var onboardingPath = (appData) => (0, import_node_path8.join)(appData, "state", "onboarding.json");
async function readOnboarding(appData) {
  try {
    const s = JSON.parse(await import_node_fs10.promises.readFile(onboardingPath(appData), "utf8"));
    return s.schemaVersion === 1 && Array.isArray(s.completed) ? s : null;
  } catch {
    return null;
  }
}
async function markStep(appData, base, step, now) {
  const prev = await readOnboarding(appData);
  const same = prev && prev.vaultPath === base.vaultPath && prev.repo === base.repo;
  const completed = same ? prev.completed : [];
  if (!completed.includes(step)) completed.push(step);
  const next = { schemaVersion: 1, ...base, completed, updatedAt: now.toISOString() };
  await writeFileAtomic(onboardingPath(appData), `${JSON.stringify(next, null, 2)}
`);
}

// src/install.ts
var CLONE_TIMEOUT_MS = 30 * 6e4;
var LOCAL_FOLDERS = ["_drafts", "personal"];
function report(sys, c) {
  const tag = c.status === "pass" ? "ok  " : c.status === "warn" ? "warn" : "FAIL";
  sys.log(`[${tag}] ${c.step}. ${c.name}: ${c.detail}`);
  if (c.status !== "pass" && c.remediation) sys.log(`       ${c.remediation}`);
}
function haltOn(sys, c, checks) {
  checks.push(c);
  report(sys, c);
  if (c.status === "fail") throw new BootstrapError(EXIT.PREREQ, `PREREQ_STEP_${c.step}`, `${c.name}: ${c.detail}`);
}
async function isEmptyDir(p) {
  try {
    return (await import_node_fs11.promises.readdir(p)).length === 0;
  } catch (e) {
    if (e.code === "ENOENT") return true;
    throw e;
  }
}
async function cloneVault(sys, git, url, vault) {
  if (await exists((0, import_node_path9.join)(vault, ".git"))) {
    const r2 = await git.exec(["remote", "get-url", "origin"], { cwd: vault });
    if (r2.exitCode === 0 && r2.stdout.trim() === url) return "existing";
    throw new BootstrapError(EXIT.CLONE, "VAULT_PATH_IN_USE", `${vault} is a different Git repository. Choose an empty folder.`);
  }
  if (!await isEmptyDir(vault)) throw new BootstrapError(EXIT.CLONE, "VAULT_PATH_NOT_EMPTY", `${vault} is not empty. Choose an empty folder.`);
  const created = !await exists(vault);
  const parent = (0, import_node_path9.join)(vault, "..");
  await import_node_fs11.promises.mkdir(parent, { recursive: true });
  const r = await git.exec(["clone", "--branch", "main", "--", url, vault], { cwd: parent, mode: "interactive", timeoutMs: CLONE_TIMEOUT_MS });
  if (r.exitCode !== 0) {
    if (created) await rmrf(vault);
    else for (const n of await import_node_fs11.promises.readdir(vault).catch(() => [])) await rmrf((0, import_node_path9.join)(vault, n));
    throw new BootstrapError(EXIT.CLONE, "CLONE_FAILED", `git clone failed (exit ${String(r.exitCode)}). Retry install; it resumes.`);
  }
  return "cloned";
}
async function verifyVaultConfig(sys, vault, allowLkg) {
  const pulled = await readSignedFile(configPath(vault));
  const vaultId = peekVaultId(pulled) ?? (allowLkg ? await lastVaultId(vault) : null);
  if (!vaultId) throw new BootstrapError(EXIT.TRUST, "CONFIG_INVALID", ".team-vault/config.json is missing or has no valid vaultId");
  const store = new TrustStateStore(sys.appData, vaultId);
  const r = await loadAndPersistVaultConfig(pulled, sys.anchors, store);
  if (!r.config || !allowLkg && r.source !== "pulled") {
    throw new BootstrapError(EXIT.TRUST, r.alert?.code ?? "CONFIG_INVALID", `vault config rejected: ${r.alert?.reason ?? "no valid signed config"}`);
  }
  if (r.source === "lkg") sys.log(`[warn] pulled config rejected (${r.alert?.code ?? "CONFIG_INVALID"}); using last-known-good config`);
  return { config: r.config, store };
}
async function lastVaultId(vault) {
  const v = (await readDataJson(vault)).lastVaultId;
  return typeof v === "string" && /^[a-z0-9][a-z0-9-]{2,63}$/.test(v) ? v : null;
}
function publisherIdle(sys) {
  return async () => !await sys.isProcessRunning("tkv-publisher");
}
function releaseCacheFor(sys, git) {
  return new ReleaseCache(git, (0, import_node_path9.join)(sys.appData, "release-cache"), releaseUrlFor(sys));
}
async function install(sys, o) {
  const checks = [];
  const progress = { vaultPath: o.vault, repo: o.repo, channel: o.channel };
  const mark = (step) => markStep(sys.appData, progress, step, sys.now());
  haltOn(sys, checkPlatform(sys), checks);
  const obs = await checkObsidian(sys);
  checks.push(obs);
  report(sys, obs);
  const vp = checkVaultPath(sys, o.vault, o.allowCloudSyncPath ?? false);
  const vault = vp.normalizedPath;
  progress.vaultPath = vault;
  let gitBinaryPath;
  try {
    const g = await sys.resolveGit({ vaultRoot: vault });
    gitBinaryPath = g.gitBinaryPath;
    haltOn(sys, { step: 3, name: "System Git", status: "pass", detail: `${g.gitBinaryPath} (${g.version.raw.trim()})` }, checks);
  } catch (e) {
    haltOn(sys, { step: 3, name: "System Git", status: "fail", detail: e instanceof Error ? e.message : String(e), remediation: "Install or upgrade Git to 2.38 or later from the IT software center." }, checks);
    throw e;
  }
  const git = sys.gitRunner(gitBinaryPath);
  haltOn(sys, await checkCredentialManager(git, sys.homeDir), checks);
  const id = await checkIdentity(git, sys.homeDir, { ...o.gitName ? { name: o.gitName } : {}, ...o.gitEmail ? { email: o.gitEmail } : {} });
  haltOn(sys, id, checks);
  const url = vaultRepoUrl(sys, o.repo);
  haltOn(sys, await checkRemote(git, sys.homeDir, "vault repo", url), checks);
  haltOn(sys, await checkRemote(git, sys.homeDir, "release repo", releaseUrlFor(sys)), checks);
  haltOn(sys, vp, checks);
  await mark("prerequisites");
  const how = await cloneVault(sys, git, url, vault);
  for (const f of LOCAL_FOLDERS) await import_node_fs11.promises.mkdir((0, import_node_path9.join)(vault, f), { recursive: true });
  if (o.gitName || o.gitEmail) {
    if (o.gitName) await git.exec(["config", "--local", "user.name", o.gitName], { cwd: vault });
    if (o.gitEmail) await git.exec(["config", "--local", "user.email", o.gitEmail], { cwd: vault });
  }
  sys.log(`[ok  ] 9. Clone: ${how === "cloned" ? "cloned" : "existing clone reused"} at ${vault}`);
  haltOn(sys, await checkWriteAccess(git, vault), checks);
  await mark("clone");
  await requireObsidianClosed(sys);
  const { config, store } = await verifyVaultConfig(sys, vault, false);
  if (config.repository.expectedHost.toLowerCase() !== sys.anchors.allowedGitHost.toLowerCase() || config.repository.expectedRepoPath.toLowerCase() !== o.repo.replace(/\.git$/, "").toLowerCase()) {
    throw new BootstrapError(EXIT.TRUST, "CONFIG_REPO_MISMATCH", `signed config names ${config.repository.expectedHost}/${config.repository.expectedRepoPath}, not ${o.repo}`);
  }
  const manifest = await readSignedFile(manifestPath(vault, o.channel));
  if (!manifest) throw new BootstrapError(EXIT.TRUST, "MANIFEST_SIGNATURE_INVALID", `.team-vault/plugin-manifest.${o.channel}.json or its .sig is missing`);
  const out = await reconcileRelease(manifest, {
    git,
    appData: sys.appData,
    vaultDir: vault,
    pluginId: PLUGIN_ID,
    channel: o.channel,
    anchors: sys.anchors,
    trustStore: store,
    policy: config.updates,
    publisherIdle: publisherIdle(sys),
    confirm: async () => true,
    // running the installer is the confirmation
    platform: sys.platform,
    arch: sys.arch,
    now: sys.now,
    extractArchive: sys.extractArchive,
    healthCheck: sys.healthCheck,
    releaseCache: releaseCacheFor(sys, git)
  });
  let pluginVersion;
  let publisherVersion;
  if (out.status === "updated") {
    pluginVersion = out.plugin.to;
    publisherVersion = out.publisher.to;
  } else if (out.status === "up-to-date") {
    const pair = await readInstalledPair(sys.appData, pluginDirFor(vault, PLUGIN_ID));
    pluginVersion = pair.plugin ?? "?";
    publisherVersion = pair.publisher ?? "?";
  } else if (out.status === "rejected") {
    throw new BootstrapError(EXIT.TRUST, out.code, `plugin manifest rejected${out.detail ? `: ${out.detail}` : ""}`);
  } else if (out.status === "failed") {
    throw new BootstrapError(EXIT.RELEASE, out.code, out.detail);
  } else if (out.status === "deferred") {
    throw new BootstrapError(EXIT.RELEASE, out.reason, out.reason === "PUBLISHER_BUSY" ? "tkv-publisher is running; close Obsidian and retry" : "an update was interrupted; run tkv-bootstrap repair --vault <path>");
  } else {
    throw new BootstrapError(EXIT.RELEASE, "RELEASE_IGNORED", `release not applied (${out.status})`);
  }
  await seedObsidianAppJson(vault, { ...config.obsidianSettings });
  await ensureCommunityPluginEnabled(vault, PLUGIN_ID);
  await mergeDataJson(vault, { updateChannel: o.channel, gitBinaryPath, lastVaultId: config.vaultId });
  sys.log(`[ok  ] 10. Verified & installed plugin ${pluginVersion} + tkv-publisher ${publisherVersion}`);
  await mark("install");
  sys.log("");
  sys.log("Next, in Obsidian:");
  sys.log(`  1. Open folder as vault: ${vault}`);
  sys.log("  2. Settings \u2192 Community plugins \u2192 Turn on community plugins (leaves Restricted Mode).");
  sys.log('  3. Click "Trust author and enable plugins". The status bar should show "Vault: Synced".');
  return { vaultPath: vault, checks, pluginVersion, publisherVersion };
}

// src/repair.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_fs13 = require("node:fs");
var import_node_path11 = require("node:path");

// ../plugin/src/release/managed.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_crypto7 = require("node:crypto");
var import_node_fs12 = require("node:fs");
var import_node_path10 = require("node:path");
var PHASES2 = ["STAGED", "SWAPPING", "COMPLETE", "ROLLING_BACK", "ROLLED_BACK"];
var ID = /^[a-z0-9-]+$/;
var PRESERVED2 = /* @__PURE__ */ new Set(["data.json"]);
var INCOMING = ".tkv-incoming";
var RESTORE = ".tkv-restore";
var MAX_ROLLBACKS = 2;
function vaultKey(vaultDir) {
  return (0, import_node_crypto7.createHash)("sha256").update((0, import_node_path10.resolve)(vaultDir)).digest("hex").slice(0, 16);
}
var journalDir = (appData, vaultDir) => (0, import_node_path10.join)(appData, "state", "managed", vaultKey(vaultDir));
var journalPath = (appData, vaultDir, id) => (0, import_node_path10.join)(journalDir(appData, vaultDir), `${id}.json`);
var rollbackRoot = (appData, vaultDir, id) => (0, import_node_path10.join)(appData, "rollback", "managed", vaultKey(vaultDir), id);
var stagedDir = (j) => (0, import_node_path10.join)(j.stagingDir, "plugin");
function validate(j, appData, vaultDir, expectedId) {
  const bad = (why) => {
    throw new ReleaseError("UPDATE_JOURNAL_CORRUPT", `managed/${expectedId}.json: ${why}`);
  };
  if (j === null || typeof j !== "object" || j.schemaVersion !== 1) bad("schemaVersion");
  if (!PHASES2.includes(j.phase)) bad("phase");
  if (j.pluginId !== expectedId) bad("pluginId");
  if (typeof j.pluginDir !== "string" || (0, import_node_path10.resolve)(j.pluginDir) !== (0, import_node_path10.resolve)(pluginDirFor(vaultDir, expectedId))) bad("pluginDir names another vault");
  if (typeof j.targetVersion !== "string" || !parseVersion(j.targetVersion)) bad("targetVersion");
  if (typeof j.manifestSequence !== "number" || !Number.isSafeInteger(j.manifestSequence)) bad("manifestSequence");
  const staging = (0, import_node_path10.join)(appData, "staging");
  if (typeof j.stagingDir !== "string" || !isInside(staging, j.stagingDir) || j.stagingDir === staging) bad("stagingDir");
  const rb = rollbackRoot(appData, vaultDir, j.pluginId);
  if (typeof j.rollbackDir !== "string" || !isInside(rb, j.rollbackDir) || j.rollbackDir === rb) bad("rollbackDir");
  if (j.rollbackFrom !== void 0 && !PHASES2.includes(j.rollbackFrom)) bad("rollbackFrom");
  if (typeof j.assets !== "object" || j.assets === null) bad("assets");
  for (const name of Object.keys(j.assets)) if (!isSafeAssetName(name)) bad(`asset ${name}`);
}
async function readManagedJournal(appData, vaultDir, id) {
  if (!ID.test(id)) throw new ReleaseError("UPDATE_JOURNAL_CORRUPT", `managed journal id ${id}`);
  let raw;
  try {
    raw = await import_node_fs12.promises.readFile(journalPath(appData, vaultDir, id), "utf8");
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
  let j;
  try {
    j = JSON.parse(raw);
  } catch {
    throw new ReleaseError("UPDATE_JOURNAL_CORRUPT", `managed/${id}.json is not JSON`);
  }
  validate(j, appData, vaultDir, id);
  return j;
}
async function save2(c, j, phase) {
  j.phase = phase;
  j.updatedAt = c.now().toISOString();
  await writeFileAtomic(journalPath(c.appData, c.vaultDir, j.pluginId), `${JSON.stringify(j, null, 2)}
`);
}
async function assertPluginDir(pluginDir) {
  const st = await import_node_fs12.promises.lstat(pluginDir).catch(() => null);
  if (st && !st.isDirectory()) throw new ReleaseError("RELEASE_SWAP_FAILED", `${(0, import_node_path10.basename)(pluginDir)} is not a plain directory`);
}
async function backup(j, c) {
  const tmp = `${j.rollbackDir}.tmp-${j.id}`;
  await rmrf(tmp);
  await import_node_fs12.promises.mkdir(tmp, { recursive: true });
  if (await exists(c.pluginDir)) await copyTree(c.pluginDir, tmp, (n) => PRESERVED2.has(n) || n.startsWith(".tkv-"));
  await c.crash("managed:backup-copied");
  await rmrf(j.rollbackDir);
  await import_node_fs12.promises.mkdir((0, import_node_path10.dirname)(j.rollbackDir), { recursive: true });
  await import_node_fs12.promises.rename(tmp, j.rollbackDir);
}
async function replaceEntries(c, source, scratch, label) {
  await import_node_fs12.promises.mkdir(c.pluginDir, { recursive: true });
  const work = (0, import_node_path10.join)(c.pluginDir, scratch);
  if (!await exists(work)) {
    const tmp = `${work}-tmp`;
    await rmrf(tmp);
    await copyTree(source, tmp, (n) => PRESERVED2.has(n) || n.startsWith(".tkv-"));
    await import_node_fs12.promises.rename(tmp, work);
  }
  const wanted = new Set(await import_node_fs12.promises.readdir(source));
  for (const name of await import_node_fs12.promises.readdir(work)) {
    const dest = (0, import_node_path10.join)(c.pluginDir, name);
    const st = await import_node_fs12.promises.lstat((0, import_node_path10.join)(work, name));
    const cur = await import_node_fs12.promises.lstat(dest).catch(() => null);
    if (st.isDirectory() || cur?.isDirectory()) await rmrf(dest);
    await import_node_fs12.promises.rename((0, import_node_path10.join)(work, name), dest);
    await c.crash(`${label}:${name}`);
  }
  for (const name of await import_node_fs12.promises.readdir(c.pluginDir)) {
    if (PRESERVED2.has(name) || name.startsWith(".tkv-") || wanted.has(name)) continue;
    await rmrf((0, import_node_path10.join)(c.pluginDir, name));
  }
  await rmrf(work);
}
async function verifyStaged(j) {
  for (const [name, sha] of Object.entries(j.assets)) {
    let bytes;
    try {
      bytes = await import_node_fs12.promises.readFile((0, import_node_path10.join)(stagedDir(j), name));
    } catch {
      throw new ReleaseError("RELEASE_SWAP_FAILED", `staged asset missing: ${name}`);
    }
    if (sha256Hex(bytes) !== sha) throw new ReleaseError("RELEASE_HASH_MISMATCH", `staged asset changed: ${name}`);
  }
}
async function prune(j) {
  const root = (0, import_node_path10.dirname)(j.rollbackDir);
  const names = await import_node_fs12.promises.readdir(root).catch(() => []);
  const stats = await Promise.all(
    names.map(async (n) => {
      const st = await import_node_fs12.promises.stat((0, import_node_path10.join)(root, n)).catch(() => null);
      return st ? { n, p: (0, import_node_path10.join)(root, n), t: st.mtimeMs } : null;
    })
  );
  const dirs = stats.filter((d) => d !== null);
  dirs.sort((a, b) => b.t - a.t);
  let kept = 0;
  for (const d of dirs) {
    if (d.n.includes(".tmp-")) await rmrf(d.p);
    else if (d.p === j.rollbackDir) continue;
    else if (kept < MAX_ROLLBACKS - 1) kept++;
    else await rmrf(d.p);
  }
}
async function runForward2(j, c) {
  if (j.phase === "STAGED") {
    await assertPluginDir(c.pluginDir);
    await backup(j, c);
    await save2(c, j, "SWAPPING");
    await c.crash("managed:journal:SWAPPING");
  }
  if (j.phase === "SWAPPING") {
    await assertPluginDir(c.pluginDir);
    await verifyStaged(j);
    await rmrf((0, import_node_path10.join)(c.pluginDir, RESTORE));
    await replaceEntries(c, stagedDir(j), INCOMING, "managed");
    await save2(c, j, "COMPLETE");
    await c.crash("managed:journal:COMPLETE");
  }
  if (j.phase === "COMPLETE") {
    await rmrf(j.stagingDir);
    await prune(j);
  }
}
async function runRollback2(j, c, reason, pinTarget) {
  if (j.phase !== "ROLLING_BACK") {
    j.rollbackFrom = j.phase;
    j.failure = reason;
    j.pinTarget = pinTarget;
    await save2(c, j, "ROLLING_BACK");
    await c.crash("managed:journal:ROLLING_BACK");
  }
  if (j.rollbackFrom === "SWAPPING" || j.rollbackFrom === "COMPLETE") {
    if (!await exists(j.rollbackDir)) throw new ReleaseError("RELEASE_SWAP_FAILED", "managed plugin backup missing");
    await assertPluginDir(c.pluginDir);
    await rmrf((0, import_node_path10.join)(c.pluginDir, INCOMING));
    await replaceEntries(c, j.rollbackDir, RESTORE, "managed-restore");
  }
  await rmrf(j.stagingDir);
  await rmrf(`${j.rollbackDir}.tmp-${j.id}`);
  await save2(c, j, "ROLLED_BACK");
}
async function recoverManagedPlugins(o) {
  const names = await import_node_fs12.promises.readdir(journalDir(o.appData, o.vaultDir)).catch(() => []);
  const out = [];
  for (const name of names.sort()) {
    const id = name.endsWith(".json") ? name.slice(0, -".json".length) : "";
    if (!ID.test(id)) continue;
    const j = await readManagedJournal(o.appData, o.vaultDir, id);
    if (!j || j.phase === "ROLLED_BACK") continue;
    const c = { appData: o.appData, vaultDir: o.vaultDir, pluginDir: pluginDirFor(o.vaultDir, id), now: o.now ?? (() => /* @__PURE__ */ new Date()), crash: o.crash ?? (() => void 0) };
    if (j.phase === "COMPLETE") {
      await runForward2(j, c);
      continue;
    }
    if (j.phase === "ROLLING_BACK") {
      await runRollback2(j, c, j.failure ?? "resumed", j.pinTarget ?? true);
      out.push({ id, action: "rolled-back", reason: j.failure ?? "resumed" });
      continue;
    }
    if (j.phase === "SWAPPING") {
      try {
        await runForward2(j, c);
        out.push({ id, action: "completed" });
        continue;
      } catch (e) {
        if (e instanceof SimulatedCrash) throw e;
        const reason2 = `resume failed: ${e instanceof Error ? e.message : String(e)}`;
        await runRollback2(j, c, reason2, true);
        out.push({ id, action: "rolled-back", reason: reason2 });
        continue;
      }
    }
    const reason = `interrupted in ${j.phase}`;
    await runRollback2(j, c, reason, false);
    out.push({ id, action: "rolled-back", reason });
  }
  return out;
}

// src/repair.ts
async function publisherHealthy(sys, pluginDir) {
  const entry = await activePublisherEntrypoint(sys.appData);
  if (!entry) return "tkv-publisher marker missing";
  try {
    const h = await sys.healthCheck(entry);
    const pair = await readInstalledPair(sys.appData, pluginDir);
    return h.adapterVersion === pair.publisher ? null : `health reports ${h.adapterVersion}, marker says ${String(pair.publisher)}`;
  } catch (e) {
    return `health failed: ${e instanceof Error ? e.message : String(e)}`;
  }
}
async function repair(sys, o) {
  const vault = o.vault;
  try {
    await import_node_fs13.promises.access((0, import_node_path11.join)(vault, ".obsidian"));
  } catch {
    throw new BootstrapError(EXIT.USAGE, "NOT_A_VAULT", `${vault} has no .obsidian folder`);
  }
  await requireObsidianClosed(sys);
  const pluginDir = pluginDirFor(vault, PLUGIN_ID);
  const reasons = [];
  let rec;
  try {
    rec = await recoverUpdateJournal({ appData: sys.appData, expectedPluginDir: pluginDir, mode: o.rollback ? "rollback" : "auto" });
  } catch (e) {
    throw new BootstrapError(EXIT.JOURNAL, "UPDATE_JOURNAL_CORRUPT", `cannot recover update-journal.json: ${e instanceof Error ? e.message : String(e)}`);
  }
  sys.log(`[ok  ] update journal: ${rec.action}${rec.action === "rolled-back" ? ` (${rec.reason})` : ""}`);
  try {
    for (const m of await recoverManagedPlugins({ appData: sys.appData, vaultDir: vault })) {
      sys.log(`[ok  ] managed plugin ${m.id}: ${m.action}${m.reason ? ` (${m.reason})` : ""}`);
    }
  } catch (e) {
    throw new BootstrapError(EXIT.JOURNAL, "UPDATE_JOURNAL_CORRUPT", `cannot recover a managed plugin journal: ${e instanceof Error ? e.message : String(e)}`);
  }
  let reinstall = "skipped";
  if (!(o.rollback && rec.action === "rolled-back")) {
    const data = await readDataJson(vault);
    const channel = data.updateChannel === "pilot" ? "pilot" : "stable";
    const { config, store } = await verifyVaultConfig(sys, vault, true);
    const manifest = await readSignedFile(manifestPath(vault, channel));
    if (!manifest) throw new BootstrapError(EXIT.TRUST, "MANIFEST_SIGNATURE_INVALID", `.team-vault/plugin-manifest.${channel}.json or its .sig is missing`);
    let force = o.rollback;
    if (o.rollback) reasons.push("--rollback with no completed update to undo: reinstalling the signed pair");
    const installed = await readInstalledPair(sys.appData, pluginDir);
    const target = signedPluginAssets(manifest, sys);
    if (target && installed.plugin === target.version) {
      const bad = await findCorruptPluginAssets(pluginDir, target.assets);
      if (bad.length) {
        force = true;
        reasons.push(`plugin files differ from the signed manifest: ${bad.join(", ")}`);
      }
    }
    let overridePin = false;
    const damaged = target ? await damagedRollback(sys, pluginDir, installed.plugin, target.version) : null;
    if (damaged !== null) {
      const restored = await restoreRolledBackPlugin({ appData: sys.appData, expectedPluginDir: pluginDir });
      if (restored.status === "restored") {
        reasons.push(`rolled-back plugin was damaged (${damaged}); restored ${restored.version} from its verified backup`);
      } else if (o.allowPinned) {
        force = true;
        overridePin = true;
        reasons.push(`rolled-back plugin is damaged (${damaged}) and its backup is unusable (${restored.status === "backup-invalid" ? restored.detail : restored.reason}); --allow-pinned: reinstalling the pinned ${target.version}`);
      } else {
        throw new BootstrapError(
          EXIT.RELEASE,
          "ROLLBACK_BACKUP_INVALID",
          `rolled-back plugin is damaged (${damaged}) and its backup is unusable (${restored.status === "backup-invalid" ? restored.detail : restored.reason}). The only signed release is ${target.version}, which was rolled back. Re-run with --allow-pinned to install it anyway, or wait for a newer signed release.`
        );
      }
    }
    const unhealthy = await publisherHealthy(sys, pluginDir);
    if (unhealthy) {
      const pinned = target ? await pinnedRollback(sys, pluginDir, target.version) : false;
      const restored = pinned && !overridePin ? await restoreRolledBackPublisher({ appData: sys.appData, extractArchive: sys.extractArchive, healthCheck: sys.healthCheck }) : null;
      if (restored?.status === "restored") {
        reasons.push(`rolled-back tkv-publisher was unhealthy (${unhealthy}); restored ${restored.version} from its verified archive`);
      } else if (restored !== null && !o.allowPinned) {
        throw new BootstrapError(
          EXIT.RELEASE,
          "ROLLBACK_BACKUP_INVALID",
          `rolled-back tkv-publisher is unhealthy (${unhealthy}) and its archive is unusable (${restored.status === "backup-invalid" ? restored.detail : restored.reason}). The only signed release is ${target.version}, which was rolled back. Re-run with --allow-pinned to install it anyway, or wait for a newer signed release.`
        );
      } else {
        force = true;
        if (restored !== null) {
          overridePin = true;
          reasons.push(`rolled-back tkv-publisher is unhealthy (${unhealthy}) and its archive is unusable; --allow-pinned: reinstalling the pinned ${target.version}`);
        } else reasons.push(unhealthy);
      }
    }
    const git = sys.gitRunner((await sys.resolveGit({ ...typeof data.gitBinaryPath === "string" ? { configuredPath: data.gitBinaryPath } : {}, vaultRoot: vault })).gitBinaryPath);
    const out = await reconcileRelease(manifest, {
      git,
      appData: sys.appData,
      vaultDir: vault,
      pluginId: PLUGIN_ID,
      channel,
      anchors: sys.anchors,
      trustStore: store,
      policy: config.updates,
      publisherIdle: publisherIdle(sys),
      confirm: async () => true,
      force,
      overridePin,
      platform: sys.platform,
      arch: sys.arch,
      now: sys.now,
      extractArchive: sys.extractArchive,
      healthCheck: sys.healthCheck,
      releaseCache: releaseCacheFor(sys, git)
    });
    reinstall = out.status;
    if (out.status === "rejected") throw new BootstrapError(EXIT.TRUST, out.code, `plugin manifest rejected${out.detail ? `: ${out.detail}` : ""}`);
    if (out.status === "failed") throw new BootstrapError(EXIT.RELEASE, out.code, out.detail);
    if (out.status === "deferred") throw new BootstrapError(EXIT.RELEASE, out.reason, "tkv-publisher is running; quit Obsidian and retry");
    sys.log(`[ok  ] signed release: ${out.status}${reasons.length ? ` (${reasons.join("; ")})` : ""}`);
  }
  await ensureCommunityPluginEnabled(vault, PLUGIN_ID);
  const finalHealth = await publisherHealthy(sys, pluginDir);
  if (finalHealth) throw new BootstrapError(EXIT.HEALTH, "PUBLISHER_UNHEALTHY", finalHealth);
  const pair = await readInstalledPair(sys.appData, pluginDir);
  sys.log(`[ok  ] plugin ${String(pair.plugin)} + tkv-publisher ${String(pair.publisher)} healthy; data.json preserved`);
  return { journal: rec.action, reinstall, reasons, pluginVersion: pair.plugin, publisherVersion: pair.publisher };
}
async function pinnedRollback(sys, pluginDir, targetVersion) {
  const j = await readJournal(sys.appData).catch(() => null);
  const pin = pinFromJournal(j);
  return !!j && !!pin && pin.pluginVersion === targetVersion && (0, import_node_path11.resolve)(j.pluginDir) === (0, import_node_path11.resolve)(pluginDir);
}
async function damagedRollback(sys, pluginDir, installed, targetVersion) {
  const j = await readJournal(sys.appData).catch(() => null);
  const pin = pinFromJournal(j);
  if (!j || !pin || pin.pluginVersion !== targetVersion || (0, import_node_path11.resolve)(j.pluginDir) !== (0, import_node_path11.resolve)(pluginDir)) return null;
  if (installed !== j.previousVersion.plugin) return `installed version ${String(installed)}, expected ${String(j.previousVersion.plugin)}`;
  const recorded = j.previousPluginAssets;
  if (!recorded || !Object.keys(recorded).every(isSafeAssetName)) {
    sys.log(`[warn] cannot verify rolled-back plugin ${String(installed)}: no signed hashes recorded`);
    return null;
  }
  const assets = {};
  for (const [name, sha256] of Object.entries(recorded)) assets[name] = { sha256 };
  const bad = await findCorruptPluginAssets(pluginDir, assets);
  return bad.length > 0 ? `files differ from signed ${String(installed)}: ${bad.join(", ")}` : null;
}
function signedPluginAssets(file, sys) {
  if (!verifyDetachedSignature(file.bytes, file.sigText, sys.anchors)) return null;
  try {
    const m = JSON.parse(Buffer.from(file.bytes).toString("utf8"));
    const p = m.managedPlugins.find((x) => x.id === PLUGIN_ID);
    if (!p || typeof p.version !== "string" || typeof p.assets !== "object" || p.assets === null) return null;
    const assets = p.assets;
    if (!Object.keys(assets).every(isSafeAssetName)) return null;
    return { version: p.version, assets };
  } catch {
    return null;
  }
}

// src/system.ts
init_define_TKV_TRUST_ANCHORS();
var import_node_child_process3 = require("node:child_process");
var import_node_os2 = require("node:os");
var import_node_path12 = require("node:path");
function run2(file, args) {
  return new Promise((resolve6) => {
    (0, import_node_child_process3.execFile)(file, args, { windowsHide: true, timeout: 1e4 }, (err, stdout) => {
      const code = err ? typeof err.code === "number" ? err.code : 1 : 0;
      resolve6({ code, stdout: String(stdout) });
    });
  });
}
async function defaultIsProcessRunning(name, platform = process.platform) {
  if (platform === "win32") {
    const tasklist = (0, import_node_path12.join)(process.env.SystemRoot ?? "C:\\Windows", "System32", "tasklist.exe");
    const r2 = await run2(tasklist, ["/FI", `IMAGENAME eq ${name}.exe`, "/NH", "/FO", "CSV"]);
    return r2.stdout.toLowerCase().includes(`"${name.toLowerCase()}.exe"`);
  }
  const r = await run2("/usr/bin/pgrep", ["-x", name]);
  return r.code === 0;
}
function obsidianCandidates(platform, env, home) {
  if (platform === "win32") {
    const out = [];
    if (env.LOCALAPPDATA) out.push((0, import_node_path12.join)(env.LOCALAPPDATA, "Programs", "Obsidian", "Obsidian.exe"));
    if (env.ProgramFiles) out.push((0, import_node_path12.join)(env.ProgramFiles, "Obsidian", "Obsidian.exe"));
    return out;
  }
  if (platform === "darwin") return ["/Applications/Obsidian.app", (0, import_node_path12.join)(home, "Applications", "Obsidian.app")];
  return [];
}
function defaultSystem() {
  const home = (0, import_node_os2.homedir)();
  return {
    platform: process.platform,
    arch: process.arch,
    env: process.env,
    homeDir: home,
    appData: resolveTkvAppData(),
    anchors: compiledTrustAnchors(),
    now: () => /* @__PURE__ */ new Date(),
    log: (l) => process.stdout.write(`${l}
`),
    resolveGit: (o) => resolveGitBinary(o),
    gitRunner: (p) => new GitRunner(p),
    isProcessRunning: (n) => defaultIsProcessRunning(n),
    obsidianCandidates: obsidianCandidates(process.platform, process.env, home),
    extractArchive: systemTarExtractor,
    healthCheck: spawnHealthCheck
  };
}

// src/cli.ts
var VERSION2 = "0.1.0";
async function main(argv, sysFactory = defaultSystem) {
  try {
    const cmd = parseArgs(argv);
    switch (cmd.mode) {
      case "help":
        process.stdout.write(`${USAGE}
`);
        return EXIT.OK;
      case "version":
        process.stdout.write(`${VERSION2}
`);
        return EXIT.OK;
      case "install": {
        const sys = sysFactory();
        await install(sys, {
          vault: cmd.vault ?? (0, import_node_path13.join)(sys.homeDir, "Vaults", "team-knowledge-vault"),
          repo: cmd.repo,
          channel: cmd.channel,
          ...cmd.gitName ? { gitName: cmd.gitName } : {},
          ...cmd.gitEmail ? { gitEmail: cmd.gitEmail } : {},
          allowCloudSyncPath: cmd.allowCloudSyncPath
        });
        return EXIT.OK;
      }
      case "repair":
        await repair(sysFactory(), { vault: cmd.vault, rollback: cmd.rollback, allowPinned: cmd.allowPinned });
        return EXIT.OK;
    }
  } catch (e) {
    if (e instanceof UsageError) {
      process.stderr.write(`${e.message}
${USAGE}
`);
      return EXIT.USAGE;
    }
    if (e instanceof BootstrapError) {
      process.stderr.write(`tkv-bootstrap: ${e.code}: ${e.message}
`);
      return e.exitCode;
    }
    throw e;
  }
}
if (require.main === module) {
  void main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  main
});

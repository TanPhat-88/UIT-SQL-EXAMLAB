/**
 * T-SQL (SQL Server) -> SQLite Compatibility Transpiler v2
 * Upgraded for UIT IT004 ExamLab (32 Exams: LT01-LT12 + HC01-HC20)
 * Supports:
 * - N'...', DD/MM/YYYY [HH:MM[:SS]], SET DATEFORMAT, GO, CREATE DATABASE, USE
 * - YEAR, MONTH, DAY, HOUR, MINUTE, QUARTER, DATEPART, DATEDIFF (year/month/day/hour/minute/second)
 * - CAST(x AS DATE), CONVERT(DATE, x), ISNULL, LEN, GETDATE, CONCAT
 * - SELECT TOP (n) [WITH TIES] both standalone AND after CTE (WITH ... AS (...) SELECT TOP ...)
 * - >= ALL, <= ALL, > ALL, < ALL, = ANY / SOME
 * - ALTER TABLE ... ADD [CONSTRAINT ...] CHECK / FOREIGN KEY / PRIMARY KEY / UNIQUE (single & composite)
 * - T-SQL UPDATE alias SET ... FROM Table alias [JOIN ...] [WHERE ...]
 */

export function parseFlexibleDate(val) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim();
  if (!s) return null;

  // ISO: YYYY-MM-DD [HH:MM[:SS]] or YYYY/MM/DD
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (m) {
    const year = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const day = parseInt(m[3], 10);
    const hour = m[4] !== undefined ? parseInt(m[4], 10) : 0;
    const minute = m[5] !== undefined ? parseInt(m[5], 10) : 0;
    const second = m[6] !== undefined ? parseInt(m[6], 10) : 0;
    const hasTime = m[4] !== undefined;
    const datePart = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const timePart = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
    const iso = hasTime ? `${datePart} ${timePart}` : datePart;
    return { year, month, day, hour, minute, second, hasTime, datePart, iso };
  }

  // Vietnamese DMY: DD/MM/YYYY [HH:MM[:SS]] or DD-MM-YYYY
  m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (m) {
    const day = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const year = parseInt(m[3], 10);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const hour = m[4] !== undefined ? parseInt(m[4], 10) : 0;
      const minute = m[5] !== undefined ? parseInt(m[5], 10) : 0;
      const second = m[6] !== undefined ? parseInt(m[6], 10) : 0;
      const hasTime = m[4] !== undefined;
      const datePart = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const timePart = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
      const iso = hasTime ? `${datePart} ${timePart}` : datePart;
      return { year, month, day, hour, minute, second, hasTime, datePart, iso };
    }
  }

  // Time first then DMY: HH:MM[:SS] DD/MM/YYYY
  m = s.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s+(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (m) {
    const hour = parseInt(m[1], 10);
    const minute = parseInt(m[2], 10);
    const second = m[3] ? parseInt(m[3], 10) : 0;
    const day = parseInt(m[4], 10);
    const month = parseInt(m[5], 10);
    const year = parseInt(m[6], 10);
    const datePart = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const timePart = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;
    return { year, month, day, hour, minute, second, hasTime: true, datePart, iso: `${datePart} ${timePart}` };
  }

  return null;
}

export function registerTsqlFunctions(db) {
  db.create_function('YEAR', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? parsed.year : null;
  });

  db.create_function('MONTH', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? parsed.month : null;
  });

  db.create_function('DAY', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? parsed.day : null;
  });

  db.create_function('HOUR', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? parsed.hour : null;
  });

  db.create_function('MINUTE', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? parsed.minute : null;
  });

  db.create_function('QUARTER', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? Math.ceil(parsed.month / 3) : null;
  });

  db.create_function('TO_DATE_PART', (d) => {
    const parsed = parseFlexibleDate(d);
    return parsed ? parsed.datePart : null;
  });

  db.create_function('ISNULL', (a, b) => {
    return a !== null && a !== undefined ? a : b;
  });

  db.create_function('LEN', (s) => {
    if (s === null || s === undefined) return null;
    return String(s).replace(/\s+$/, '').length;
  });

  db.create_function('GETDATE', () => '2025-12-20 09:00:00');

  db.create_function('DATEDIFF', (unit, d1, d2) => {
    const p1 = parseFlexibleDate(d1);
    const p2 = parseFlexibleDate(d2);
    if (!p1 || !p2) return null;
    const u = String(unit || '').toLowerCase();
    if (u === 'year' || u === 'yy' || u === 'yyyy') {
      return p2.year - p1.year;
    }
    if (u === 'quarter' || u === 'qq' || u === 'q') {
      return (p2.year - p1.year) * 4 + (Math.ceil(p2.month / 3) - Math.ceil(p1.month / 3));
    }
    if (u === 'month' || u === 'mm' || u === 'm') {
      return (p2.year - p1.year) * 12 + (p2.month - p1.month);
    }
    if (u === 'day' || u === 'dd' || u === 'd') {
      const t1 = Date.UTC(p1.year, p1.month - 1, p1.day);
      const t2 = Date.UTC(p2.year, p2.month - 1, p2.day);
      return Math.round((t2 - t1) / 86400000);
    }
    const ms1 = Date.UTC(p1.year, p1.month - 1, p1.day, p1.hour, p1.minute, p1.second);
    const ms2 = Date.UTC(p2.year, p2.month - 1, p2.day, p2.hour, p2.minute, p2.second);
    if (u === 'hour' || u === 'hh') {
      return Math.trunc((ms2 - ms1) / 3600000);
    }
    if (u === 'minute' || u === 'mi' || u === 'n') {
      return Math.trunc((ms2 - ms1) / 60000);
    }
    if (u === 'second' || u === 'ss' || u === 's') {
      return Math.trunc((ms2 - ms1) / 1000);
    }
    const t1 = Date.UTC(p1.year, p1.month - 1, p1.day);
    const t2 = Date.UTC(p2.year, p2.month - 1, p2.day);
    return Math.round((t2 - t1) / 86400000);
  });

  db.create_function('CONCAT', (...args) => {
    return args.map((x) => (x === null || x === undefined ? '' : String(x))).join('');
  });
}

export function maskStringsAndComments(sql) {
  const strings = [];
  let out = '';
  let i = 0;
  const n = sql.length;

  while (i < n) {
    if (sql[i] === '-' && sql[i + 1] === '-') {
      while (i < n && sql[i] !== '\n') i++;
      continue;
    }
    if (sql[i] === '/' && sql[i + 1] === '*') {
      i += 2;
      while (i < n && !(sql[i] === '*' && sql[i + 1] === '/')) {
        if (sql[i] === '\n') out += '\n';
        i++;
      }
      i += 2;
      continue;
    }
    if (
      (sql[i] === 'N' || sql[i] === 'n') &&
      sql[i + 1] === "'" &&
      (i === 0 || !/[A-Za-z0-9_]/.test(sql[i - 1]))
    ) {
      i++;
    }
    if (sql[i] === "'") {
      let raw = '';
      i++;
      while (i < n) {
        if (sql[i] === "'" && sql[i + 1] === "'") {
          raw += "''";
          i += 2;
        } else if (sql[i] === "'") {
          i++;
          break;
        } else {
          raw += sql[i];
          i++;
        }
      }
      let normalized = raw;
      if (/^\d{1,2}\/\d{1,2}\/\d{4}(?:\s+\d{1,2}:\d{2}(?::\d{2})?)?$/.test(raw.trim())) {
        const parsed = parseFlexibleDate(raw.trim());
        if (parsed) normalized = parsed.iso;
      } else if (/^\d{4}-\d{1,2}-\d{1,2}(?:\s+\d{1,2}:\d{2}(?::\d{2})?)?$/.test(raw.trim())) {
        const parsed = parseFlexibleDate(raw.trim());
        if (parsed) normalized = parsed.iso;
      }
      const token = `__UIT_STR_${strings.length}__`;
      strings.push(`'${normalized}'`);
      out += token;
      continue;
    }

    out += sql[i];
    i++;
  }

  return { masked: out, strings };
}

export function unmaskStrings(maskedSql, strings) {
  return maskedSql.replace(/__UIT_STR_(\d+)__/g, (_, idx) => strings[Number(idx)]);
}

function splitTopLevelCommas(str) {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function extractOuterColumnList(selectCols) {
  const cols = splitTopLevelCommas(selectCols);
  if (cols.length === 1 && cols[0] === '*') return '*';
  const names = cols.map((col) => {
    const asMatch = col.match(/\bAS\s+(\[[^\]]+\]|"[^"]+"|[A-Za-z_][A-Za-z0-9_]*)\s*$/i);
    if (asMatch) return asMatch[1];
    const eqAlias = col.match(/^(\[[^\]]+\]|"[^"]+"|[A-Za-z_][A-Za-z0-9_]*)\s*=/);
    if (eqAlias) return eqAlias[1];
    const dotMatch = col.match(/(?:^|\.)(\[[^\]]+\]|"[^"]+"|[A-Za-z_][A-Za-z0-9_]*)\s*$/);
    if (dotMatch && !/\)$/.test(col.trim())) {
      const trimmed = col.trim();
      if (/^(?:[A-Za-z_][A-Za-z0-9_]*|\[[^\]]+\])\.(?:[A-Za-z_][A-Za-z0-9_]*|\[[^\]]+\])$/.test(trimmed)) {
        return dotMatch[1];
      }
      if (/^(?:[A-Za-z_][A-Za-z0-9_]*|\[[^\]]+\])$/.test(trimmed)) {
        return trimmed;
      }
    }
    const trailingAlias = col.match(/\)\s+(\[[^\]]+\]|"[^"]+"|[A-Za-z_][A-Za-z0-9_]*)\s*$/);
    if (trailingAlias && !/^(ASC|DESC|END)$/i.test(trailingAlias[1])) {
      return trailingAlias[1];
    }
    return null;
  });

  if (names.some((x) => x === null)) return null;
  // Check duplicate output names (e.g. a.HoTen, b.HoTen)
  const lowerSet = new Set(names.map((n) => n.toLowerCase()));
  if (lowerSet.size !== names.length) return null;
  return names.join(', ');
}

/**
 * Find the index where the main SELECT starts after a leading `WITH ... AS (...), ... AS (...)` CTE block.
 * Returns -1 if sql does not start with WITH.
 */
function findPostCteSelectIndex(sql) {
  const m = sql.match(/^\s*WITH\b(?:\s+RECURSIVE\b)?/i);
  if (!m) return -1;
  let i = m[0].length;
  let depth = 0;
  let sawParen = false;
  const upper = sql.toUpperCase();
  while (i < sql.length) {
    const ch = sql[i];
    if (ch === '(') {
      depth++;
      sawParen = true;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
    } else if (depth === 0 && sawParen) {
      if (/^SELECT\b/.test(upper.slice(i)) && /\s|\)/.test(sql[i - 1])) {
        return i;
      }
    }
    i++;
  }
  return -1;
}

/**
 * Transform SELECT [DISTINCT] TOP (n) [WITH TIES] ... recursively,
 * INCLUDING inside CTE definitions AND on the main SELECT following a CTE!
 */
function transformTopRecursive(sql) {
  // 1. Recursively process parenthesized sub-expressions first
  let res = '';
  let i = 0;
  while (i < sql.length) {
    if (sql[i] === '(') {
      let depth = 1;
      let j = i + 1;
      while (j < sql.length && depth > 0) {
        if (sql[j] === '(') depth++;
        else if (sql[j] === ')') depth--;
        j++;
      }
      const inner = sql.slice(i + 1, j - 1);
      res += '(' + transformTopRecursive(inner) + ')';
      i = j;
    } else {
      res += sql[i];
      i++;
    }
  }

  // 2. If starts with WITH ..., split prefix CTEs and transform the trailing main SELECT!
  const postCteIdx = findPostCteSelectIndex(res);
  if (postCteIdx !== -1) {
    const ctePrefix = res.slice(0, postCteIdx);
    const mainSelect = res.slice(postCteIdx);
    return ctePrefix + transformSingleSelectTop(mainSelect);
  }

  return transformSingleSelectTop(res);
}

function transformSingleSelectTop(res) {
  const topRegex = /^(\s*SELECT\s+(?:DISTINCT\s+)?)TOP\s*(?:\(\s*(\d+)\s*\)|(\d+))\s*(WITH\s+TIES\b)?\s*([\s\S]+)$/i;
  const m = res.match(topRegex);
  if (!m) return res;

  const selectPrefix = m[1];
  const limitNum = m[2] || m[3];
  const withTies = Boolean(m[4]);
  const remainder = m[5];

  if (!withTies) {
    const semiMatch = remainder.match(/^([\s\S]*?)(;\s*)?$/);
    const body = semiMatch[1].trimEnd();
    const semi = semiMatch[2] || '';
    return `${selectPrefix}${body} LIMIT ${limitNum}${semi}`;
  }

  // WITH TIES: find top-level FROM and top-level ORDER BY
  let depth = 0;
  let fromIdx = -1;
  let orderIdx = -1;
  const upper = remainder.toUpperCase();

  for (let k = 0; k < remainder.length; k++) {
    const ch = remainder[k];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0) {
      if (fromIdx === -1 && /^\bFROM\b/.test(upper.slice(k)) && (k === 0 || /\s/.test(upper[k - 1]))) {
        fromIdx = k;
      }
      if (/^\bORDER\s+BY\b/.test(upper.slice(k)) && (k === 0 || /\s|\)/.test(upper[k - 1]))) {
        orderIdx = k;
      }
    }
  }

  if (fromIdx === -1 || orderIdx === -1 || orderIdx < fromIdx) {
    const semiMatch = remainder.match(/^([\s\S]*?)(;\s*)?$/);
    return `${selectPrefix}${semiMatch[1].trimEnd()} LIMIT ${limitNum}${semiMatch[2] || ''}`;
  }

  const selectCols = remainder.slice(0, fromIdx).trim();
  const fromAndWhere = remainder.slice(fromIdx, orderIdx).trim();
  const afterOrder = remainder.slice(orderIdx).replace(/^ORDER\s+BY\s+/i, '');
  const semiMatch = afterOrder.match(/^([\s\S]*?)(;\s*)?$/);
  const orderExpr = semiMatch[1].trim();
  const semi = semiMatch[2] || '';

  let outerCols = extractOuterColumnList(selectCols);
  let innerSelectCols = selectCols;
  if (!outerCols) {
    const parts = splitTopLevelCommas(selectCols);
    const outerNames = [];
    innerSelectCols = parts
      .map((p, idx) => {
        const alias = `__col_${idx}__`;
        outerNames.push(alias);
        return `${p} AS ${alias}`;
      })
      .join(', ');
    outerCols = outerNames.join(', ');
  }

  return `SELECT ${outerCols} FROM (${selectPrefix}${innerSelectCols}, RANK() OVER (ORDER BY ${orderExpr}) AS __uit_tie_rnk__ ${fromAndWhere}) AS __uit_ties_sub__ WHERE __uit_tie_rnk__ <= ${limitNum}${semi}`;
}

function transformAllAnyOperators(sql) {
  const pattern = /(>=|<=|>|<|=)\s*(ALL|ANY|SOME)\s*\(/gi;
  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(sql)) !== null) {
    const op = match[1];
    const kw = match[2].toUpperCase();
    const openParenIdx = pattern.lastIndex - 1;

    let depth = 1;
    let j = openParenIdx + 1;
    while (j < sql.length && depth > 0) {
      if (sql[j] === '(') depth++;
      else if (sql[j] === ')') depth--;
      j++;
    }
    if (depth !== 0) continue;

    const rawSubquery = sql.slice(openParenIdx + 1, j - 1).trim();
    const innerTransformed = transformAllAnyOperators(rawSubquery);

    result += sql.slice(lastIndex, match.index);

    if ((kw === 'ANY' || kw === 'SOME') && op === '=') {
      result += `IN (${innerTransformed})`;
    } else {
      const aliasedSub = aliasFirstSelectColumn(innerTransformed, '__all_val__');
      if (kw === 'ALL') {
        if (op === '>=' || op === '>') {
          result += `${op} (SELECT MAX(__all_val__) FROM (${aliasedSub}))`;
        } else if (op === '<=' || op === '<') {
          result += `${op} (SELECT MIN(__all_val__) FROM (${aliasedSub}))`;
        } else {
          result += `${op} (${innerTransformed})`;
        }
      } else {
        if (op === '>=' || op === '>') {
          result += `${op} (SELECT MIN(__all_val__) FROM (${aliasedSub}))`;
        } else if (op === '<=' || op === '<') {
          result += `${op} (SELECT MAX(__all_val__) FROM (${aliasedSub}))`;
        } else {
          result += `IN (${innerTransformed})`;
        }
      }
    }

    lastIndex = j;
    pattern.lastIndex = j;
  }

  result += sql.slice(lastIndex);
  return result;
}

function aliasFirstSelectColumn(subquery, aliasName) {
  const m = subquery.match(/^(\s*SELECT\s+(?:DISTINCT\s+)?)([\s\S]+)$/i);
  if (!m) return subquery;
  const prefix = m[1];
  const rest = m[2];
  let depth = 0;
  let fromIdx = -1;
  const upper = rest.toUpperCase();
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '(') depth++;
    else if (rest[i] === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && /^\bFROM\b/.test(upper.slice(i)) && (i === 0 || /\s/.test(upper[i - 1]))) {
      fromIdx = i;
      break;
    }
  }
  if (fromIdx === -1) return `${prefix}${rest} AS ${aliasName}`;
  const expr = rest.slice(0, fromIdx).trim().replace(/\s+AS\s+(?:\[[^\]]+\]|"[^"]+"|[A-Za-z_][A-Za-z0-9_]*)$/i, '');
  const tail = rest.slice(fromIdx);
  return `${prefix}${expr} AS ${aliasName} ${tail}`;
}

export function mergeAlterTableConstraints(maskedSql) {
  const alterRegex =
    /ALTER\s+TABLE\s+(\[?[A-Za-z_][A-Za-z0-9_]*\]?)\s+(?:WITH\s+(?:NO)?CHECK\s+)?ADD\s+(?:CONSTRAINT\s+(\[?[A-Za-z_][A-Za-z0-9_]*\]?)\s+)?(CHECK|FOREIGN\s+KEY|PRIMARY\s+KEY|UNIQUE)\b/gi;

  const constraintsByTable = new Map();
  let cleaned = '';
  let lastIdx = 0;
  let m;

  while ((m = alterRegex.exec(maskedSql)) !== null) {
    const rawTable = m[1].replace(/^\[|\]$/g, '').toUpperCase();
    const cName = m[2] || '';
    const cType = m[3];
    const startOfAlter = m.index;
    let cursor = alterRegex.lastIndex;

    let depth = 0;
    while (cursor < maskedSql.length) {
      const ch = maskedSql[cursor];
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        if (ch === ';') {
          cursor++;
          break;
        }
        const ahead = maskedSql.slice(cursor);
        if (
          /^\s*\b(?:ALTER\s+TABLE|CREATE\s+TABLE|CREATE\s+TRIGGER|INSERT\s+INTO|SELECT\b|DROP\s+TABLE|UPDATE\b|DELETE\b)/i.test(
            ahead
          ) &&
          cursor > alterRegex.lastIndex + 2
        ) {
          break;
        }
      }
      cursor++;
    }

    const clauseBody = maskedSql
      .slice(alterRegex.lastIndex, cursor)
      .replace(/;\s*$/, '')
      .trim();

    const fullConstraint = cName ? `CONSTRAINT ${cName} ${cType} ${clauseBody}` : `${cType} ${clauseBody}`;
    if (!constraintsByTable.has(rawTable)) constraintsByTable.set(rawTable, []);
    constraintsByTable.get(rawTable).push(fullConstraint);

    cleaned += maskedSql.slice(lastIdx, startOfAlter);
    lastIdx = cursor;
    alterRegex.lastIndex = cursor;
  }
  cleaned += maskedSql.slice(lastIdx);

  if (constraintsByTable.size === 0) return maskedSql;

  for (const [tblUpper, cList] of constraintsByTable.entries()) {
    const createRegex = new RegExp(`(CREATE\\s+TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?\\[?${tblUpper}\\]?\\s*\\()`, 'i');
    const cm = createRegex.exec(cleaned);
    if (cm) {
      const openParenPos = cm.index + cm[0].length - 1;
      let depth = 1;
      let p = openParenPos + 1;
      while (p < cleaned.length && depth > 0) {
        if (cleaned[p] === '(') depth++;
        else if (cleaned[p] === ')') depth--;
        p++;
      }
      if (depth === 0) {
        const closeParenPos = p - 1;
        const injection = ',\n  ' + cList.join(',\n  ');
        cleaned = cleaned.slice(0, closeParenPos) + injection + cleaned.slice(closeParenPos);
      }
    }
  }

  return cleaned;
}

export function transformUpdateFrom(maskedSql) {
  return maskedSql
    .split(';')
    .map((stmt) => {
      const updRegex =
        /^(\s*UPDATE\s+)([A-Za-z_][A-Za-z0-9_]*)\s+SET\s+([\s\S]+?)\s+FROM\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+(?:AS\s+)?([A-Za-z_][A-Za-z0-9_]*))?(?:\s+((?:INNER\s+|LEFT\s+)?JOIN\s+[\s\S]+?))?(?:\s+WHERE\s+([\s\S]+))?$/i;
      const m = stmt.match(updRegex);
      if (!m) return stmt;
      const [, leadingUpdate, target, setClause, fromTable, fromAlias, joins, whereClause] = m;

      let depth = 0;
      for (let i = 0; i < setClause.length; i++) {
        if (setClause[i] === '(') depth++;
        else if (setClause[i] === ')') depth--;
      }
      if (depth !== 0) return stmt;

      const alias = fromAlias || fromTable;
      if (
        target.toUpperCase() !== alias.toUpperCase() &&
        target.toUpperCase() !== fromTable.toUpperCase()
      ) {
        return stmt;
      }

      const leadingWs = leadingUpdate.match(/^\s*/)?.[0] || '';
      const cleanSet = setClause.replace(
        new RegExp(`\\b${target}\\.([A-Za-z_][A-Za-z0-9_]*)\\s*=`, 'gi'),
        '$1 ='
      );
      if (!joins) {
        const w = whereClause ? ` WHERE ${whereClause}` : '';
        return `${leadingWs}UPDATE ${fromTable} AS ${alias} SET ${cleanSet}${w}`;
      }
      const jm = joins
        .trim()
        .match(
          /^(?:INNER\s+)?JOIN\s+([A-Za-z_][A-Za-z0-9_]*(?:\s+(?:AS\s+)?[A-Za-z_][A-Za-z0-9_]*)?)\s+ON\s+([\s\S]+)$/i
        );
      if (jm && !/\bJOIN\b/i.test(jm[2])) {
        const otherTbl = jm[1];
        const onCond = jm[2].trim();
        const combinedWhere = whereClause ? `(${onCond}) AND (${whereClause})` : onCond;
        return `${leadingWs}UPDATE ${fromTable} AS ${alias} SET ${cleanSet} FROM ${otherTbl} WHERE ${combinedWhere}`;
      }
      return stmt;
    })
    .join(';');
}

/**
 * Transform CAST(expr AS DATE) and CONVERT(DATE, expr) into TO_DATE_PART(expr)
 */
function transformCastDate(sql) {
  let out = sql.replace(/\bCAST\s*\(([^()]+?)\s+AS\s+DATE\s*\)/gi, 'TO_DATE_PART($1)');
  out = out.replace(/\bCONVERT\s*\(\s*DATE\s*,\s*([^(),]+?)(?:\s*,\s*\d+)?\s*\)/gi, 'TO_DATE_PART($1)');
  return out;
}

export function transpileTsqlToSqlite(rawSql, options = {}) {
  if (!rawSql || !rawSql.trim()) return '';

  const { masked: step0, strings } = maskStringsAndComments(rawSql);
  let sql = step0;

  // 1. Remove batch / session T-SQL directives
  sql = sql.replace(/^\s*GO\s*;?\s*$/gim, '');
  sql = sql.replace(/\bSET\s+DATEFORMAT\s+\w+\s*;?/gi, '');
  sql = sql.replace(/\bSET\s+NOCOUNT\s+(?:ON|OFF)\s*;?/gi, '');
  sql = sql.replace(/\bCREATE\s+DATABASE\s+(?:\[[^\]]+\]|[A-Za-z_][A-Za-z0-9_]*)\s*;?/gi, '');
  sql = sql.replace(/\bUSE\s+(?:\[[^\]]+\]|[A-Za-z_][A-Za-z0-9_]*)\s*;?/gi, '');

  // 2. Built-in T-SQL functions & inline FK syntax
  sql = sql.replace(/\bISNULL\s*\(/gi, 'IFNULL(');
  sql = sql.replace(/\bFOREIGN\s+KEY\s+REFERENCES\b/gi, 'REFERENCES');
  sql = sql.replace(/\bDATEPART\s*\(\s*(?:YEAR|YY|YYYY)\s*,/gi, 'YEAR(');
  sql = sql.replace(/\bDATEPART\s*\(\s*(?:MONTH|MM|M)\s*,/gi, 'MONTH(');
  sql = sql.replace(/\bDATEPART\s*\(\s*(?:DAY|DD|D)\s*,/gi, 'DAY(');
  sql = sql.replace(/\bDATEPART\s*\(\s*(?:HOUR|HH)\s*,/gi, 'HOUR(');
  sql = sql.replace(/\bDATEPART\s*\(\s*(?:MINUTE|MI|N)\s*,/gi, 'MINUTE(');
  sql = sql.replace(/\bDATEPART\s*\(\s*(?:QUARTER|QQ|Q)\s*,/gi, 'QUARTER(');
  sql = sql.replace(
    /\bDATEDIFF\s*\(\s*(YEAR|YY|YYYY|QUARTER|QQ|Q|MONTH|MM|M|DAY|DD|D|HOUR|HH|MINUTE|MI|N|SECOND|SS|S)\s*,/gi,
    (_, unit) => {
      const token = `__UIT_STR_${strings.length}__`;
      strings.push(`'${unit.toLowerCase()}'`);
      return `DATEDIFF(${token},`;
    }
  );
  sql = transformCastDate(sql);

  // 3. Data types mapping for DDL
  sql = sql.replace(/\bNVARCHAR\s*\(\s*(?:MAX|\d+)\s*\)/gi, 'TEXT');
  sql = sql.replace(/\bNVACHAR\s*\(\s*\d+\s*\)/gi, 'TEXT');
  sql = sql.replace(/\bVARCHAR\s*\(\s*(?:MAX|\d+)\s*\)/gi, 'TEXT');
  sql = sql.replace(/\bNCHAR\s*\(\s*\d+\s*\)/gi, 'TEXT');
  sql = sql.replace(/\bCHAR\s*\(\s*\d+\s*\)/gi, 'TEXT');
  sql = sql.replace(/\bSMALLDATETIME\b/gi, 'TEXT');
  sql = sql.replace(/\bDATETIME2?\b/gi, 'TEXT');
  sql = sql.replace(/\bSMALLMONEY\b/gi, 'NUMERIC');
  sql = sql.replace(/\bMONEY\b/gi, 'NUMERIC');
  sql = sql.replace(/\bBIT\b/gi, 'INTEGER');
  sql = sql.replace(/\b(?:TINYINT|SMALLINT|BIGINT)\b/gi, 'INTEGER');
  sql = sql.replace(/\bIDENTITY\s*\(\s*\d+\s*,\s*\d+\s*\)/gi, '');

  // 4. Merge ALTER TABLE ... ADD CONSTRAINT into CREATE TABLE
  if (options.mergeAlter !== false) {
    sql = mergeAlterTableConstraints(sql);
  }

  // 5. Transform ALL / ANY / SOME subquery comparisons
  sql = transformAllAnyOperators(sql);

  // 6. Transform SELECT TOP (n) [WITH TIES] (including after WITH CTE!)
  sql = transformTopRecursive(sql);

  // 7. Transform T-SQL UPDATE ... FROM
  sql = transformUpdateFrom(sql);

  return unmaskStrings(sql, strings).trim();
}

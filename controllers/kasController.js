const pool = require('../db');

// CREATE kas (tambah kas)
exports.createKas = async (req, res) => {
  try {
    const { user_id, tanggal, jumlah, keterangan, status } = req.body;
    if (!user_id || !tanggal || !jumlah) {
      return res.status(400).json({ message: 'user_id, tanggal, jumlah wajib' });
    }

    const [result] = await pool.query(
      'INSERT INTO kas (user_id, tanggal, jumlah, keterangan, status) VALUES (?,?,?,?,?)',
      [user_id, tanggal, jumlah, keterangan || '', status || 'belum']
    );

    res.status(201).json({
      message: 'Kas berhasil ditambahkan',
      id: result.insertId,
    });
  } catch (err) {
    console.error('Create kas error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// READ all kas (opsional filter by user_id via query ?user_id=)
exports.getKas = async (req, res) => {
  try {
    const { user_id } = req.query;
    let sql =
      'SELECT k.*, u.name, u.email FROM kas k JOIN users u ON k.user_id = u.id';
    const params = [];

    if (user_id) {
      sql += ' WHERE k.user_id = ?';
      params.push(user_id);
    }

    sql += ' ORDER BY k.tanggal DESC, k.id DESC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('Get kas error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// READ kas by id
exports.getKasById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT * FROM kas WHERE id = ?',
      [id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: 'Kas tidak ditemukan' });
    res.json(rows[0]);
  } catch (err) {
    console.error('Get kas by id error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// UPDATE kas
exports.updateKas = async (req, res) => {
  try {
    const { id } = req.params;
    const { tanggal, jumlah, keterangan, status } = req.body;

    const [rows] = await pool.query('SELECT * FROM kas WHERE id = ?', [id]);
    if (rows.length === 0)
      return res.status(404).json({ message: 'Kas tidak ditemukan' });

    const kas = rows[0];

    await pool.query(
      'UPDATE kas SET tanggal = ?, jumlah = ?, keterangan = ?, status = ? WHERE id = ?',
      [
        tanggal || kas.tanggal,
        jumlah ?? kas.jumlah,
        keterangan ?? kas.keterangan,
        status || kas.status,
        id,
      ]
    );

    res.json({ message: 'Kas berhasil diupdate' });
  } catch (err) {
    console.error('Update kas error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE kas
exports.deleteKas = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM kas WHERE id = ?', [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Kas tidak ditemukan' });
    res.json({ message: 'Kas berhasil dihapus' });
  } catch (err) {
    console.error('Delete kas error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// COUNT kas per user
exports.countKasByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const [rows] = await pool.query(
      'SELECT COUNT(*) AS total_transaksi, COALESCE(SUM(jumlah),0) AS total_jumlah FROM kas WHERE user_id = ?',
      [user_id]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error('Count kas by user error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// COUNT semua kas
exports.countAllKas = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT COUNT(*) AS total_transaksi, COALESCE(SUM(jumlah),0) AS total_jumlah FROM kas'
    );
    res.json(rows[0]);
  } catch (err) {
    console.error('Count all kas error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

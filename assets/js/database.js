/* IPHONFY database adapter.
 * Uses Supabase when supabase-config.js is present.
 * Falls back to localStorage until cloud configuration is added.
 */

window.IPHONFYDatabase = {
  supabase: null,
  isCloudEnabled: false,

  async init() {
    const config = window.SUPABASE_CONFIG;
    if (!config?.url || !config?.publishableKey || !window.supabase) return false;

    this.supabase = window.supabase.createClient(config.url, config.publishableKey);
    this.isCloudEnabled = true;
    return true;
  },

  async getProducts() {
    if (this.isCloudEnabled) {
      const { data, error } = await this.supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) return data || [];
    }
    return JSON.parse(localStorage.getItem('iphonfy_products') || 'null') || [];
  },

  async saveProducts(products) {
    if (this.isCloudEnabled) {
      const records = products.map((product) => ({
        id: product.id,
        name: product.name,
        model: product.model,
        storage: product.storage,
        price: product.price,
        category: product.category,
        status: product.status,
        battery: product.battery,
        variant: product.variant,
        color: product.color,
        images: product.images || []
      }));
      const { error } = await this.supabase
        .from('products')
        .upsert(records, { onConflict: 'id' });
      if (error) throw error;
    }
    localStorage.setItem('iphonfy_products', JSON.stringify(products));
  },

  async deleteProduct(id) {
    if (this.isCloudEnabled) {
      const { error } = await this.supabase.from('products').delete().eq('id', id);
      if (error) throw error;
    }
  },

  async getAppointments() {
    if (this.isCloudEnabled) {
      const { data, error } = await this.supabase
        .from('appointments')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error) return data || [];
    }
    return JSON.parse(localStorage.getItem('iphonfy_appointments') || '[]');
  },

  async addAppointment(appointment) {
    if (this.isCloudEnabled) {
      const record = {
        id: appointment.id,
        name: appointment.name,
        phone: appointment.phone,
        model: appointment.model,
        date: appointment.date,
        time: appointment.time,
        issue: appointment.issue,
        status: appointment.status || 'Pending',
        created_at: appointment.createdAt || new Date().toISOString()
      };
      const { error } = await this.supabase.from('appointments').insert([record]);
      if (error) throw error;
    }
    const appointments = JSON.parse(localStorage.getItem('iphonfy_appointments') || '[]');
    appointments.unshift(appointment);
    localStorage.setItem('iphonfy_appointments', JSON.stringify(appointments));
  },

  async updateAppointmentStatus(id, status) {
    if (this.isCloudEnabled) {
      const { error } = await this.supabase.from('appointments').update({ status }).eq('id', id);
      if (error) throw error;
    }
  },

  async getSetting(key) {
    if (this.isCloudEnabled) {
      const { data, error } = await this.supabase.from('settings').select('value').eq('key', key).maybeSingle();
      if (!error && data) return data.value;
    }
    return localStorage.getItem(`iphonfy_${key}`);
  },

  async setSetting(key, value) {
    if (this.isCloudEnabled) {
      const { error } = await this.supabase.from('settings').upsert({ key, value }, { onConflict: 'key' });
      if (error) throw error;
    }
    localStorage.setItem(`iphonfy_${key}`, value);
  }
};

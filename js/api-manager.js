// API Manager para FitClub
class APIManager {
    constructor() {
        this.baseURL = window.location.origin + window.location.pathname.replace('index.html', '');
        this.apiURL = this.baseURL + 'api/';
    }

    // Método genérico para hacer peticiones
    async request(endpoint, method = 'GET', data = null) {
        const url = this.apiURL + endpoint;
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data && (method === 'POST' || method === 'PUT')) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            
            if (!response.ok) {
                throw new Error(result.message || 'Error en la petición');
            }
            
            return result;
        } catch (error) {
            console.error('Error en API:', error);
            throw error;
        }
    }

    // APIs para Planes
    async getPlanes() {
        return await this.request('planes.php');
    }

    async createPlan(planData) {
        return await this.request('planes.php', 'POST', planData);
    }

    async updatePlan(planData) {
        return await this.request('planes.php', 'PUT', planData);
    }

    async deletePlan(id) {
        return await this.request(`planes.php?id=${id}`, 'DELETE');
    }

    // APIs para Gimnasios
    async getGimnasios() {
        return await this.request('gimnasios.php');
    }

    async createGimnasio(gimnasioData) {
        return await this.request('gimnasios.php', 'POST', gimnasioData);
    }

    async updateGimnasio(gimnasioData) {
        return await this.request('gimnasios.php', 'PUT', gimnasioData);
    }

    async deleteGimnasio(id) {
        return await this.request(`gimnasios.php?id=${id}`, 'DELETE');
    }

    // APIs para Clases
    async getClases() {
        return await this.request('clases.php');
    }

    async createClase(claseData) {
        return await this.request('clases.php', 'POST', claseData);
    }

    async updateClase(claseData) {
        return await this.request('clases.php', 'PUT', claseData);
    }

    async deleteClase(id) {
        return await this.request(`clases.php?id=${id}`, 'DELETE');
    }

    // APIs para Blog
    async getBlog() {
        return await this.request('blog.php');
    }

    async createBlog(blogData) {
        return await this.request('blog.php', 'POST', blogData);
    }

    async updateBlog(blogData) {
        return await this.request('blog.php', 'PUT', blogData);
    }

    async deleteBlog(id) {
        return await this.request(`blog.php?id=${id}`, 'DELETE');
    }

    // APIs para Testimonios
    async getTestimonios() {
        return await this.request('testimonios.php');
    }

    async createTestimonio(testimonioData) {
        return await this.request('testimonios.php', 'POST', testimonioData);
    }

    async updateTestimonio(testimonioData) {
        return await this.request('testimonios.php', 'PUT', testimonioData);
    }

    async deleteTestimonio(id) {
        return await this.request(`testimonios.php?id=${id}`, 'DELETE');
    }
}

// Instancia global del API Manager
window.apiManager = new APIManager();

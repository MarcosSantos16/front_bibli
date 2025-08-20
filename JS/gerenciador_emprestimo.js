document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const tabs = document.querySelectorAll('.tab');
    const emprestimosBody = document.getElementById('emprestimos-body');
    const editModal = document.getElementById('edit-modal');
    const closeModal = document.querySelector('.close');
    const editForm = document.getElementById('edit-form');
    
    let currentStatus = 'Ativo';
    let emprestimos = [];
    let currentEditId = null;

    // Event Listeners
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentStatus = tab.dataset.status;
            loadEmprestimos();
        });
    });

    closeModal.addEventListener('click', () => {
        editModal.style.display = 'none';
    });

    editForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const status = document.getElementById('edit-status').value;
        const dataDevolucao = document.getElementById('edit-devolucao').value;
        
        try {
            const response = await fetch(`http://localhost:3000/emprestimo/${currentEditId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    status,
                    data_devolucao: dataDevolucao
                })
            });
            
            if (!response.ok) {
                throw new Error('Erro ao atualizar empréstimo');
            }
            
            editModal.style.display = 'none';
            loadEmprestimos();
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao atualizar empréstimo');
        }
    });

    async function loadEmprestimos() {
        try {
            const response = await fetch(`http://localhost:3000/emprestimo?status=${currentStatus}`);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.erro || 'Erro ao carregar empréstimos');
            }
            
            emprestimos = data;
            renderEmprestimos();
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao carregar empréstimos');
        }
    }

    function renderEmprestimos() {
        emprestimosBody.innerHTML = '';
        
        if (emprestimos.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = `<td colspan="6" style="text-align: center;">Nenhum empréstimo encontrado</td>`;
            emprestimosBody.appendChild(row);
            return;
        }
        
        emprestimos.forEach(emp => {
            const row = document.createElement('tr');
            
            // Determinar classe de status
            const statusClass = `status-${emp.status.toLowerCase()}`;
            
            row.innerHTML = `
                <td>${emp.id}</td>
                <td>${emp.usuario_id}</td>
                <td>${emp.livro_id}</td>
                <td>${formatDate(emp.data_emprestimo)}</td>
                <td>${formatDate(emp.data_devolucao)}</td>
                <td class="actions">
                    <button class="btn btn-edit" data-id="${emp.id}">Editar</button>
                    <button class="btn btn-delete" data-id="${emp.id}">Excluir</button>
                </td>
            `;
            
            // Adicionar classe de status à linha
            row.classList.add(statusClass);
            
            emprestimosBody.appendChild(row);
        });
        
        // Adicionar event listeners aos botões
        document.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', () => openEditModal(btn.dataset.id));
        });
        
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', () => deleteEmprestimo(btn.dataset.id));
        });
    }

    // Função para abrir modal de edição
    function openEditModal(id) {
        const emprestimo = emprestimos.find(emp => emp.id == id);
        if (!emprestimo) return;
        
        currentEditId = id;
        document.getElementById('edit-id').value = id;
        document.getElementById('edit-status').value = emprestimo.status;
        document.getElementById('edit-devolucao').value = emprestimo.data_devolucao;
        
        editModal.style.display = 'block';
    }

    // Função para excluir empréstimo
    async function deleteEmprestimo(id) {
        if (!confirm('Tem certeza que deseja excluir este empréstimo?')) return;
        
        try {
            const response = await fetch(`http://localhost:3000/gerenciador_emprestimo/${id}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error('Erro ao excluir empréstimo');
            }
            
            loadEmprestimos();
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao excluir empréstimo');
        }
    }

    function formatDate(dateString) {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }

    loadEmprestimos();
});
// Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.add('hidden'));

        btn.classList.add('active');
        document.querySelector(`[data-content="${btn.dataset.tab}"]`).classList.remove('hidden');
    });
});


// Modal editar perfil
const editModal = document.getElementById("editModal");
const openEditBtn = document.getElementById("openEditBtn");
const closeEditModal = document.getElementById("closeEditModal");
const cancelEdit = document.getElementById("cancelEdit");

function openModal() { editModal.classList.remove("hidden"); editModal.classList.add("flex"); }
function closeModal() { editModal.classList.add("hidden"); editModal.classList.remove("flex"); }

openEditBtn.addEventListener("click", openModal);
closeEditModal.addEventListener("click", closeModal);
cancelEdit.addEventListener("click", closeModal);


// Avatar preview
const avatarInput = document.getElementById("avatarInput");
const avatarPreview = document.getElementById("avatarPreview");
const profileAvatar = document.getElementById("profileAvatar");

avatarInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
        alert("La imagen supera 2 MB.");
        avatarInput.value = "";
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        avatarPreview.src = reader.result;
        profileAvatar.src = reader.result;
    };
    reader.readAsDataURL(file);
});


// Guardar cambios del modal
document.getElementById("editProfileForm").addEventListener("submit", e => {
    e.preventDefault();

    document.getElementById("displayName").textContent =
        document.getElementById("fullName").value;

    document.getElementById("bio").textContent =
        document.getElementById("bioInput").value;

    closeModal();
    alert("Perfil actualizado.");
});
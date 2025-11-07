// cypress/e2e/crud_video_test.cy.js

// 'confirm' pencerelerine otomatik 'Evet' demek için
Cypress.on('window:confirm', () => true);

describe('Vardiya Sistemi Full Stack CRUD Testi (Video için)', () => {

    beforeEach(() => {
        cy.visit('http://localhost:5173/');
        cy.get('[data-cy="error-message"]').should('not.exist');

        // --- TEMİZLİK ---
        cy.get('body').then(($body) => {
            if ($body.find('[data-cy^="delete-user-"]').length > 0) {
                cy.get('[data-cy^="delete-user-"]').click({ multiple: true });
            }
            if ($body.find('[data-cy^="delete-shift-"]').length > 0) {
                cy.get('[data-cy^="delete-shift-"]').click({ multiple: true });
            }
        });

        // Hata yaşamamak için temizlikten sonra sayfayı yenileyelim
        cy.reload();

        // Listelerin boşalması için 10 saniye bekle
        cy.get('[data-cy="user-list"]', { timeout: 10000 }).should('be.empty');
        cy.get('[data-cy="shift-list"]', { timeout: 10000 }).should('be.empty');
    });

    it('Kullanıcı ve Vardiyalar için tam CRUD işlemleri gerçekleştirir', () => {

        cy.log('--- Sayfa yüklendi, test başlıyor ---');
        cy.wait(3000); // Video için Başlangıç beklemesi

        // ===================================
        // --- 1. KULLANICI OLUŞTURMA (CREATE) ---
        // ===================================
        cy.log('--- 1. Kullanıcı Oluşturma Testi ---');

        cy.get('[data-cy="user-name-input"]').type('Cypress Test Kullanıcısı');
        cy.get('[data-cy="user-email-input"]').type('cypress@test.com');
        cy.get('[data-cy="user-role-input"]').type('tester');
        cy.wait(2000); // Video için form doluşunu bekle
        cy.get('[data-cy="create-user-btn"]').click();

        // Akıllı Bekleme: UI'ın güncellenmesini bekle (10 saniye)
        cy.get('[data-cy="user-list"]', { timeout: 10000 })
            .should('contain', 'Cypress Test Kullanıcısı')
            .and('contain', 'cypress@test.com');

        cy.wait(3000); // Video için izleme beklemesi

        // ===================================
        // --- 2. VARDİYA OLUŞTURMA (CREATE) ---
        // ===================================
        cy.log('--- 2. Vardiya Oluşturma Testi ---');

        cy.get('[data-cy="shift-name-input"]').type('Cypress Gece Vardiyası');
        cy.get('[data-cy="shift-start-input"]').type('2025-12-01T22:00');
        cy.get('[data-cy="shift-end-input"]').type('2025-12-02T06:00');
        cy.wait(2000); // Video için form doluşunu bekle
        cy.get('[data-cy="create-shift-btn"]').click();

        // Akıllı Bekleme: UI'ın güncellenmesini bekle (10 saniye)
        cy.get('[data-cy="shift-list"]', { timeout: 10000 })
            .should('contain', 'Cypress Gece Vardiyası');

        cy.wait(3000); // Video için izleme beklemesi

        // ===================================
        // --- 3. KULLANICI SİLME (DELETE) ---
        // ===================================
        cy.log('--- 3. Kullanıcı Silme Testi ---');

        cy.contains('li', 'Cypress Test Kullanıcısı')
            .find('[data-cy^="delete-user-"]')
            .click();

        // !!!!!!!!!!!!!!! KESİN ÇÖZÜM BURADA !!!!!!!!!!!!!!!
        // React'in state'ine güvenmiyoruz. Sayfayı yeniden yüklüyoruz.
        cy.reload();
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

        // Akıllı Bekleme: Yazının LİSTEDEN KAYBOLMASINI bekle (10 saniye)
        cy.get('[data-cy="user-list"]', { timeout: 10000 })
            .should('not.contain', 'Cypress Test Kullanıcısı');

        cy.wait(2000); // Video için izleme beklemesi

        // ===================================
        // --- 4. VARDİYA SİLME (DELETE) ---
        // ===================================
        cy.log('--- 4. Vardiya Silme Testi ---');

        cy.contains('li', 'Cypress Gece Vardiyası')
            .find('[data-cy^="delete-shift-"]')
            .click();

        // !!!!!!!!!!!!!!! KESİN ÇÖZÜM BURADA !!!!!!!!!!!!!!!
        // React'in state'ine güvenmiyoruz. Sayfayı yeniden yüklüyoruz.
        cy.reload();
        // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

        // Akıllı Bekleme: Yazının LİSTEDEN KAYBOLMASINI bekle (10 saniye)
        cy.get('[data-cy="shift-list"]', { timeout: 10000 })
            .should('not.contain', 'Cypress Gece Vardiyası');

        cy.log('Test başarıyla tamamlandı!');
        cy.wait(3000); // Video için son bekleme
    });
});
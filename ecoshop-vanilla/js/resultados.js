//CARREGAR E EXIBIR RESULTADOS
document.addEventListener('DOMContentLoaded', function() {
    loadResults();
});

function loadResults() {
    const results = sessionStorage.getItem('pegadaEcologica');
    
    if (results) {
        const data = JSON.parse(results);
        displayResults(data);
    } else {
        // Se não houver resultados, redirecionar para calculadora
        window.location.href = 'calculadora.html';
    }
}

function displayResults(data) {
    const pegada = parseFloat(data.pegadaTotal);
    
    // Atualizar número principal
    document.getElementById('pegadaTotal').textContent = pegada.toFixed(1);
    
    // Animar o número
    animateNumber(pegada);
}

function animateNumber(finalValue) {
    const element = document.getElementById('pegadaTotal');
    let currentValue = 0;
    const increment = finalValue / 30;
    
    const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue.toFixed(1);
            clearInterval(interval);
        } else {
            element.textContent = currentValue.toFixed(1);
        }
    }, 30);
}

//DOWNLOAD RELATÓRIO 
function downloadResults() {
    const results = sessionStorage.getItem('pegadaEcologica');
    
    if (!results) {
        alert('Nenhum resultado disponível para download.');
        return;
    }
    
    const data = JSON.parse(results);
    const pegada = parseFloat(data.pegadaTotal);
    
    // Criar conteúdo do relatório
    let reportContent = `
RELATÓRIO DE PEGADA ECOLÓGICA
==============================

Data: ${new Date(data.data).toLocaleDateString('pt-BR')}

RESULTADO PRINCIPAL
-------------------
Pegada Ecológica Anual: ${pegada.toFixed(1)} toneladas de CO₂

INFORMAÇÕES PESSOAIS
--------------------
Nome: ${data.formData.nome || 'Não informado'}
Email: ${data.formData.email || 'Não informado'}
Idade: ${data.formData.idade || 'Não informado'}
País: ${data.formData.pais || 'Não informado'}
Pessoas na casa: ${data.formData.pessoasNaCasa || 'Não informado'}

HÁBITOS DE CONSUMO
------------------
Compras online por mês: ${data.formData.comprasOnline || 'Não informado'}
Tipos de produtos: ${data.formData.tiposProdutos || 'Não informado'}
Taxa de devolução: ${data.formData.devolucoes || 'Não informado'}
Compras sustentáveis: ${data.formData.comprasSustentaveis || 'Não informado'}

TRANSPORTE
----------
Transporte principal: ${data.formData.transportePrincipal || 'Não informado'}
Km semanais: ${data.formData.kmSemanal || 'Não informado'}
Uso de transporte público: ${data.formData.transportePublico || 'Não informado'}
Viagens aéreas por ano: ${data.formData.viagensAereas || 'Não informado'}

ENERGIA E RESÍDUOS
------------------
Consumo mensal (kWh): ${data.formData.consumoMensal || 'Não informado'}
Energia renovável: ${data.formData.energiaRenovavel || 'Não informado'}
Lixo semanal (kg): ${data.formData.lixoSemanal || 'Não informado'}
Recicla: ${data.formData.recicla || 'Não informado'}

RECOMENDAÇÕES
--------------
1. Reduzir uso de carro e optar por transporte público
2. Consumir de forma mais consciente e sustentável
3. Aumentar eficiência energética em casa
4. Reciclar mais e reduzir resíduos
5. Considerar alimentação mais sustentável

PRÓXIMOS PASSOS
---------------
- Visite nossa loja de produtos sustentáveis
- Implemente as recomendações personalizadas
- Recalcule sua pegada em 3 meses para acompanhar progresso
- Compartilhe com amigos e familiares

Gerado por EcoShop - Consumo Responsável para um Planeta Melhor
    `;
    
    // Criar blob e fazer download
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-pegada-ecologica-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    
    alert('Relatório baixado com sucesso!');
}

//COMPARTILHAR RESULTADOS
function shareResults() {
    const results = sessionStorage.getItem('pegadaEcologica');
    
    if (!results) {
        alert('Nenhum resultado para compartilhar.');
        return;
    }
    
    const data = JSON.parse(results);
    const pegada = parseFloat(data.pegadaTotal);
    
    const shareText = `Descobri minha pegada ecológica com EcoShop! Meu impacto anual é de ${pegada.toFixed(1)} toneladas de CO₂. Você também quer calcular a sua? Acesse: ${window.location.origin}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Minha Pegada Ecológica',
            text: shareText,
            url: window.location.href
        }).catch(err => console.log('Erro ao compartilhar:', err));
    } else {
        // Fallback para copiar para clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Texto copiado para a área de transferência!');
        });
    }
}

//LIMPAR RESULTADOS
function clearResults() {
    if (confirm('Tem certeza que deseja limpar os resultados e voltar para a calculadora?')) {
        sessionStorage.removeItem('pegadaEcologica');
        window.location.href = 'calculadora.html';
    }
}

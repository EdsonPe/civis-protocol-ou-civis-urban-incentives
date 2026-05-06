# Especificação Técnica: Civis - Plataforma de Incentivos Urbanos

## 1. PROPOSTA DE VALOR
### Problemas Urbanos Atacados
- **Degradação de Infraestrutura (Quantificado):** Redução de 30% no tempo médio de resposta para reparos de micro-infraestrutura (buracos, calçadas, iluminação) através de crowdsourcing verificado.
- **Micro-Descartes Irregulares:** Diminuição em 25% do descarte de resíduos em pontos críticos identificados via análise espacial-temporal.
- **Engajamento Cidadão:** Aumento de 400% na participação cívica ativa fora do ciclo eleitoral.

### Benefícios Econômicos
- **Governo:** Redução de custos operacionais (OPEX) na fiscalização física; otimização de rotas de manutenção baseada em demanda real.
- **Cidadão:** Monetização do capital social; descontos diretos em tributos (IPTU) e serviços (transporte público).

---

## 2. EXPERIÊNCIA DO USUÁRIO
### Fluxos Principais
1. **Onboarding:** Autenticação via Gov.br + Prova de Vida (Bio-Liveness) + Geofencing residencial.
2. **Ação:** Identificação de problema ou ação positiva (ex: plantação, limpeza) -> Captura multimídia georreferenciada.
3. **Validação:** IA de borda (Edge AI) para pré-validação + Consenso Comunitário Dinâmico.
4. **Recompensa:** Créditos Civis depositados em carteira digital integrada.

### Gamificação e Anti-Fraude
- **Reputação Dinâmica:** Usuários com alta precisão histórica multiplicam seus ganhos; novos usuários passam por período de "sandbox".
- **Anti-Distorsão:** Teto de recompensas por zona geográfica para evitar "profissionalização" da denúncia em detrimento da ação.
- **Anti-Fraude UX:** Captura forçada in-app (sem uploads de galeria) com timestamp encriptado e validação de sensores (acelerômetro/bússola) para evitar falsificação de GPS.

---

## 3. MODELO DE INCENTIVOS
### Estrutura de Conversão
- **Tokens Civis (CVS):** Stablecoin interna pareada à moeda local para fins contábeis, mas com liquidez restrita.
- **Resgate:**
    - **Nível 1:** Desconto direto em passagens de ônibus/metrô (Liquidez imediata).
    - **Nível 2:** Abatimento em impostos (IPTU/ISS) por CPF.
    - **Nível 3:** Vouchers para micro-empreendedores locais (fomento à economia de bairro).

### Regras de Validação
- **Prova de Evidência:** IA analisa se a foto é atual e corresponde às coordenadas.
- **Contestação:** Sistema de arbitragem por usuários de elite (Nível de Reputação > 90).

---

## 4. ARQUITETURA DE SISTEMA
### Componentes
- **Frontend:** React Native (Mobile) + React (Admin Dashboard).
- **Backend:** Arquitetura Orientada a Eventos (EDA).
    - **API Gateway:** Auth, Rate Limiting, Fingerprinting.
    - **Ingestão:** NATS/Kafka para streaming de evidências.
    - **Core Engine:** Elixir/Go para alta concorrência.
- **Storage:**
    - **PostgreSQL (TimescaleDB):** Dados relacionais e séries temporais.
    - **PostGIS:** Consultas geoespaciais avançadas.
    - **Redis:** Cache de reputação e hot-zones.

### Escalabilidade e Disponibilidade
- **Sharding Geográfico:** Bancos de dados particionados por distritos urbanos.
- **Estratégia Multi-Cloud / On-Prem:** Infraestrutura híbrida para soberania de dados governamentais.

---

## 5. IA E ANALYTICS
### Casos de Uso
- **Visão Computacional:** Modelos YOLOv10 para detecção de anomalias (buracos, lixo, vandalismo).
- **OCR:** Extração de IDs de ativos urbanos (placas de postes, bueiros).
- **Feature Engineering:** `distância_centro`, `índice_vulnerabilidade_zona`, `decay_reputação`, `frequência_temporal_anomalia`.

### Estratégias Adversariais
- **Generative Adversarial Detection:** Modelos treinados para detectar fotos geradas por IA ou manipuladas (Deepfakes de infraestrutura).

---

## 6. PRIVACIDADE E CONFORMIDADE (LGPD By Design)
- **Minimização:** Faces e placas são borradas via IA localmente no dispositivo antes do upload.
- **Anonimização:** Dados de impacto urbano são agregados em clusters de 100m x 100m para relatórios públicos.
- **Consentimento:** Dashboard de transparência do usuário permitindo revogação total (Delete My Data) com expurgo físico em 48h.

---

## 7. SEGURANÇA
- **Threat Model:** Injeção de falsos positivos, ataques de negação de serviço geoespacial.
- **Mitigação:** Mutual TLS (mTLS) para comunicação dispositivo-servidor; Hardware Security Module (HSM) para assinatura de recompensas.
- **Criptografia:** AES-256 (Repouso) e TLS 1.3 (Trânsito).

---

## 8. GOVERNANÇA PÚBLICA
- **Arranjo Institucional:** Parceria Público-Privada (PPP) ou Consórcio Intermunicipal.
- **Conselho Independente:** Academia (Acadêmicos de Urbanismo), Sociedade Civil e Ministério Público.
- **Transparência:** Auditoria de código (Open Source das regras de recompensa) e logs via Immutability Ledger (Hyperledger).

---

## 9. MVP DE 90 DIAS
- **Sprint 1-4:** Core Auth (Gov.br) + Ingestão Geo-Multimídia básica.
- **Sprint 5-8:** Integrador IA (Detecção de Buracos/Iluminação) + Carteira Digital.
- **Sprint 9-12:** Portal Admin de Gestão de Crise Urbanas + Projeto Piloto (1 Distrito).
- **Custo Est.:** Infra (Cloud) $5k/mês + Core Team (6 devs).

---

## 10. MODELO ECONÔMICO
- **Custo por Usuário Ativo:** Estimado em R$ 1,20/ano (infra + manutenção).
- **ROI:** Redução de 15% em gastos com "tapa-buracos" reativos e 10% em logística de resíduos sólidos.

---

## 11. MÉTRICAS (KPIs)
- **Urbano:** Tempo de Resolução (MTTR), Índice de Qualidade da Calçada (IQC).
- **Qualidade de Dados:** Precisão da IA (Target > 94%), Falso Positivo Rate (FPR < 2%).
- **Impacto:** Coeficiente de Gini de Incentivo (Distribuição equitativa de recompensas por renda).

---

## 12. RISCOS E MITIGAÇÕES
- **Risco Reputacional:** Acusações de "vigilantismo". Mitigação: Foco estrito em infraestrutura e ativos inertes, proibindo denúncias interpessoais.
- **Risco Técnico:** Colapso da rede móvel em áreas remotas. Mitigação: Modo Offline com sincronização diferida e prova de posse temporal.

# Usa uma imagem oficial do Nginx como base
FROM nginx:alpine

# Copia todos os arquivos estáticos para o diretório padrão do Nginx
COPY . /usr/share/nginx/html/

# Expõe a porta 80
EXPOSE 80
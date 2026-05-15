# Usa uma imagem oficial do Nginx como base
FROM nginx:alpine

# Copia o arquivo index.html para o diretório padrão do Nginx
COPY index.html /usr/share/nginx/html/index.html

# Expõe a porta 80
EXPOSE 8003
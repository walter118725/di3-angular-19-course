#!/bin/bash

# Script para crear un nuevo repositorio de GitHub con el código de Veterinaria ATE

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Crear Nuevo Repositorio en GitHub${NC}"
echo -e "${BLUE}  Veterinaria ATE - Sistema de Gestión${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Solicitar nombre del repositorio
echo -e "${YELLOW}Ingresa el nombre para el nuevo repositorio:${NC}"
echo -e "${YELLOW}(Presiona Enter para usar: veterinaria-ate)${NC}"
read -p "Nombre del repositorio: " REPO_NAME

if [ -z "$REPO_NAME" ]; then
    REPO_NAME="veterinaria-ate"
fi

# Solicitar descripción
echo ""
echo -e "${YELLOW}Ingresa una descripción para el repositorio:${NC}"
echo -e "${YELLOW}(Presiona Enter para usar la descripción por defecto)${NC}"
read -p "Descripción: " REPO_DESC

if [ -z "$REPO_DESC" ]; then
    REPO_DESC="Sistema completo de gestión de clínica veterinaria ATE desarrollado en Angular 19 con TypeScript, Bootstrap 5 y RxJS"
fi

# Solicitar visibilidad
echo ""
echo -e "${YELLOW}¿El repositorio será público o privado?${NC}"
echo "1) Público"
echo "2) Privado"
read -p "Selecciona una opción (1/2): " VISIBILITY

if [ "$VISIBILITY" == "2" ]; then
    VISIBILITY_FLAG="--private"
else
    VISIBILITY_FLAG="--public"
fi

echo ""
echo -e "${GREEN}Creando repositorio '$REPO_NAME' en GitHub...${NC}"

# Crear el repositorio
gh repo create "$REPO_NAME" $VISIBILITY_FLAG --description "$REPO_DESC" --source=. --remote=origin-new

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ Repositorio creado exitosamente!${NC}"
    echo ""

    # Mostrar información del nuevo repositorio
    echo -e "${BLUE}Información del repositorio:${NC}"
    echo "Nombre: $REPO_NAME"
    echo "Descripción: $REPO_DESC"
    echo ""

    echo -e "${GREEN}Subiendo código al nuevo repositorio...${NC}"

    # Push al nuevo repositorio (usar el branch actual y empujar a main)
    git push origin-new claude/vet-clinic-management-app-011CUeapEgGT1DnAyPusxSba:main --force

    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ Código subido exitosamente!${NC}"
        echo ""
        echo -e "${BLUE}El repositorio está disponible en:${NC}"
        echo "https://github.com/$(gh api user -q .login)/$REPO_NAME"
        echo ""
        echo -e "${YELLOW}Puedes abrir el repositorio en tu navegador ejecutando:${NC}"
        echo "gh repo view $REPO_NAME --web"
    else
        echo ""
        echo -e "${YELLOW}⚠️  Hubo un problema al subir el código${NC}"
        exit 1
    fi
else
    echo ""
    echo -e "${YELLOW}⚠️  Error al crear el repositorio${NC}"
    echo "Verifica que tienes permisos y que el nombre no esté en uso"
    exit 1
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  ¡Proceso completado exitosamente!${NC}"
echo -e "${GREEN}========================================${NC}"

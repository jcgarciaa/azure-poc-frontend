#!/bin/sh

#---------------------------------------
# internal functions
#---------------------------------------

function validate_environment() {
  if [[ "$1" != "dev" && "$1" != "test" && "$1" != "prod" ]]; then
    echo -e "\e[1;33mError: Invalid environment name. Allowed values: [dev, test, prod]\e[0m"
    exit 1
  fi
}

function check_required() {
  if [ "$ENVIRONMENT" == "" ]; then
    echo -e "\e[1;33mError: Required argument missing. Argument: [-e | --environment].\e[0m"
    exit 1
  fi
  if [[ "$INCLUDE_SETUP" == "" && "$INCLUDE_APPLICATION" == "" ]]; then
    echo -e "\e[1;33mError: Required argument missing. Specify at least one of the following arguments: [-i | --initial-setup], [-a | --application].\e[0m"
    exit 1
  fi
}

function wait_for_service {
  echo -n -e "\e[1;33mWaiting for pod '$3' on namespace '$1' to be available."
  until kubectl get pods --namespace $1 -l $2=$3 | grep --quiet Running; do
    echo -n "."
    sleep 1
  done
  echo -e " Done!\e[0m"
}

function print_stats() {
  local duration=$1
  local shiff=$duration
  local secs=$((shiff % 60)); shiff=$((shiff / 60));
  local mins=$((shiff % 60)); shiff=$((shiff / 60));
  local hours=$shiff
  local splur; if [ $secs  -eq 1 ]; then splur=''; else splur='s'; fi
  local mplur; if [ $mins  -eq 1 ]; then mplur=''; else mplur='s'; fi
  local hplur; if [ $hours -eq 1 ]; then hplur=''; else hplur='s'; fi

  if [[ $hours -gt 0 ]]; then
    txt="$hours hour$hplur, $mins minute$mplur, $secs second$splur"
  elif [[ $mins -gt 0 ]]; then
    txt="$mins minute$mplur, $secs second$splur"
  else
    txt="$secs second$splur"
  fi
  echo "Elapsed time: $txt"
}
#---------------------------------------
# command line interface options
#---------------------------------------

for arg in "$@"; do
  case $arg in
    -e|--environment)
      validate_environment $2
      ENVIRONMENT=$2
      shift; shift
      ;;
    -i|--initial-setup)
      INCLUDE_SETUP=1
      shift
      ;;
    -a|--application)
      INCLUDE_APPLICATION=1
      shift
      ;;
    *)
      OTHER_ARGUMENTS+=("$1") # not used arguments
      shift
      ;;
  esac
done

check_required

#---------------------------------------
# environment variables (import from another file?)
#---------------------------------------

DEPLOY_DATE=$(date -Iseconds)
PROJECT_ROOT_DIR=$(dirname `pwd`)
PROJECT_K8S_DIR="${PROJECT_ROOT_DIR}/kubernetes/${ENVIRONMENT}"

AKS_CLUSTER="poc-aks-cluster"
AKS_NAMESPACE="poc"

ACR_SERVER="samplecr.azurecr.io"
# use credentials stored in ~/.docker/config.json
#ACR_USER="samplecr"
#ACR_PASSWORD="ba55lxwEyhUY+Ko03+Fv7hjl6r4LbvVu"

DOCKER_IMAGE_NAME="poc-frontend"
DOCKER_IMAGE_TAG="dev"

if [ "$HTTP_PROXY" != "" ]; then
  DOCKER_BUILD_ARGS="--build-arg HTTP_PROXY=$HTTP_PROXY"
else
  DOCKER_BUILD_ARGS=""
fi

echo -e "\e[1;33m--------------------------------------------------"
echo "Building docker image..."
echo -e "--------------------------------------------------\e[0m"

cd "$PROJECT_ROOT_DIR"

docker build --rm -t $ACR_SERVER/$DOCKER_IMAGE_NAME:$DOCKER_IMAGE_TAG $DOCKER_BUILD_ARGS .
if [ $? -ne "0" ]; then
  echo -e "\e[1;33mError: Failed to build docker image. Check logs above for details.\e[0m"
  exit 1
fi

# use credentials stored in ~/.docker/config.json
#echo -n "$ACR_PASSWORD" | docker login --username=$ACR_USER --password-stdin $ACR_SERVER
docker login $ACR_SERVER
if [ $? -ne "0" ]; then
  echo -e "\e[1;33mError: Failed to login into Azure Container Registry. Check logs above for details.\e[0m"
  exit 1
fi

docker push $ACR_SERVER/$DOCKER_IMAGE_NAME:$DOCKER_IMAGE_TAG
if [ $? -ne "0" ]; then
  echo -e "\e[1;33mError: Failed to push image into Azure Container Registry. Check logs above for details.\e[0m"
  exit 1
fi

echo
echo -e "\e[1;33mDocker image built and published successfully.\e[0m"
echo

echo -e "\e[1;33m--------------------------------------------------"
echo "Deploying application on '${ENVIRONMENT}' environment..."
echo -e "--------------------------------------------------\e[0m"

kubectl config use-context $AKS_CLUSTER
if [ $? -ne "0" ]; then
  echo -e "\e[1;33mError: Failed to set context for Azure Kubernetes Service cluster. Check logs above for details.\e[0m"
  exit 1
fi

if [ "$INCLUDE_SETUP" != "1" ]; then
  echo -e "\e[1;33mWarning: Initial setup deployment ignored. Add argument [-i | --initial-setup] to the command line options to include the initial setup.\e[0m"
else
  kubectl apply -f $PROJECT_K8S_DIR/env-setup.yaml
  if [ $? -ne "0" ]; then
    echo -e "\e[1;33mError: Failed to deploy the initial setup into Azure Kubernetes Service. Check logs above for details.\e[0m"
    exit 1
  fi
fi

if [ "$INCLUDE_APPLICATION" != "1" ]; then
  echo -e "\e[1;33mWarning: Application deployment ignored. Add argument [-a | --application] to the command line options to include the application.\e[0m"
else
  sed -e "s/{{date}}/$DEPLOY_DATE/g" -i "" $PROJECT_K8S_DIR/env-frontend.yaml
  kubectl apply -f $PROJECT_K8S_DIR/env-frontend.yaml
  if [ $? -ne "0" ]; then
    echo -e "\e[1;33mError: Failed to deploy the application into Azure Kubernetes Service. Check logs above for details.\e[0m"
    exit 1
  else
    wait_for_service $AKS_NAMESPACE "name" "poc-frontend"
  fi
fi

echo
echo -e "\e[1;33mApplication deployment finished successfully.\e[0m"
echo

echo -e "\e[1;32m--------------------------------------------------"
echo "Script executed successfully."
print_stats $SECONDS
echo -e "--------------------------------------------------\e[0m"
echo

exit 0


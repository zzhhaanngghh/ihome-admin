<template>
  <div class="building-container">
    <el-form
      ref="buildingInfoForm"
      :model="buildingInfoFormData"
      :rules="buildingInfoFormRules"
      size="small"
      label-width="100px"
      label-position="right"
    >
      <el-card class="card-form" shadow="hover">
        <el-divider>基本信息</el-divider>
        <el-col :span="6">
          <el-form-item label="开盘时间" prop="openingQuotation">
            <el-date-picker
              v-model="buildingInfoFormData.openingQuotation"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              :style="{ width: '100%' }"
              placeholder="请选择开盘时间"
              clearable
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="装修情况" prop="renovationCondition">
            <el-input
              v-model="buildingInfoFormData.renovationCondition"
              placeholder="请输入装修情况"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="地产状态" prop="estateStatus">
            <el-radio-group
              v-model="buildingInfoFormData.estateStatus"
              size="medium"
            >
              <el-radio
                v-for="(item, index) in estateStatusOptions"
                :key="index"
                :label="item.value"
                :disabled="item.disabled"
              >
                {{ item.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="物业类型" prop="propertyType">
            <el-input
              v-model="buildingInfoFormData.propertyType"
              placeholder="请输入物业类型"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="建筑类别" prop="buildingCategory">
            <el-input
              v-model="buildingInfoFormData.buildingCategory"
              placeholder="请输入建筑类别"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="售楼地址" prop="salesAddress">
            <el-input
              v-model="buildingInfoFormData.salesAddress"
              placeholder="请输入售楼地址"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="预售证" prop="preSaleCertificate">
            <el-input
              v-model="buildingInfoFormData.preSaleCertificate"
              placeholder="请输入预售证"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目地址" prop="address">
            <el-input
              v-model="buildingInfoFormData.address"
              placeholder="请输入项目地址"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="地产名称" prop="floorName">
            <el-input
              v-model="buildingInfoFormData.floorName"
              placeholder="请输入地产名称"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="地产ID" prop="floorId">
            <el-input
              v-model="buildingInfoFormData.floorId"
              placeholder="请输入地产ID"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-card>
      <el-card class="card-form" shadow="hover">
        <el-divider>建筑规划</el-divider>
        <el-col :span="12">
          <el-form-item label="周边商业" prop="peripheralBusiness">
            <el-input
              v-model="buildingInfoFormData.peripheralBusiness"
              type="textarea"
              placeholder="请输入周边商业"
              :autosize="{ minRows: 4, maxRows: 4 }"
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="周边交通" prop="trafficAround">
            <el-input
              v-model="buildingInfoFormData.trafficAround"
              type="textarea"
              placeholder="请输入周边交通"
              :autosize="{ minRows: 4, maxRows: 4 }"
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="周边医院" prop="surroundHospitals">
            <el-input
              v-model="buildingInfoFormData.surroundHospitals"
              type="textarea"
              placeholder="请输入周边医院"
              :autosize="{ minRows: 4, maxRows: 4 }"
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="周边学校" prop="schoolAround">
            <el-input
              v-model="buildingInfoFormData.schoolAround"
              type="textarea"
              placeholder="请输入周边学校"
              :autosize="{ minRows: 4, maxRows: 4 }"
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-card>
      <el-card class="card-form" shadow="hover">
        <el-divider>销售信息</el-divider>
        <el-col :span="6">
          <el-form-item label="开放商ID" prop="developerId">
            <el-input
              v-model="buildingInfoFormData.developerId"
              placeholder="请输入开放商ID"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="开发商" prop="developerName">
            <el-input
              v-model="buildingInfoFormData.developerName"
              placeholder="请输入开发商"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="建筑面积" prop="floorSpace">
            <el-input
              v-model="buildingInfoFormData.floorSpace"
              placeholder="请输入建筑面积"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="绿化率" prop="greeningRate">
            <el-input
              v-model="buildingInfoFormData.greeningRate"
              placeholder="请输入绿化率"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="占地面积" prop="constructionArea">
            <el-input
              v-model="buildingInfoFormData.constructionArea"
              placeholder="请输入占地面积"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="户数" prop="houseHoldsNum">
            <el-input
              v-model="buildingInfoFormData.houseHoldsNum"
              placeholder="请输入户数"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="产权" prop="property">
            <el-input
              v-model="buildingInfoFormData.property"
              placeholder="请输入产权"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="容积数" prop="volume">
            <el-input
              v-model="buildingInfoFormData.volume"
              placeholder="请输入容积数"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-card>
      <el-form-item class="btn">
        <el-button type="primary" @click="createBuildingInfo()">
          立即创建
        </el-button>
        <el-button @click="resetForm()">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
  import { createBuilding } from '@/api/building'
  export default {
    name: 'Add',
    data() {
      return {
        buildingInfoFormData: {
          // base: {
          openingQuotation: new Date(),
          renovationCondition: '',
          propertyType: '',
          buildingCategory: '',
          salesAddress: '',
          preSaleCertificate: '',
          address: '',
          estateStatus: 0,
          floorName: '',
          floorId: '',
          // planing: {
          peripheralBusiness: '',
          trafficAround: '',
          surroundHospitals: '',
          schoolAround: '',

          // sellInfo: {
          developerId: '',
          developerName: '',
          floorSpace: '',
          greeningRate: '',
          constructionArea: '',
          houseHoldsNum: '',
          property: '',
          volume: '',
        },
        formatFormData: {
          base: {
            openingQuotation: new Date(),
            renovationCondition: '',
            propertyType: '',
            buildingCategory: '',
            salesAddress: '',
            preSaleCertificate: '',
            address: '',
          },
          estateStatus: 0,
          floorName: '',
          floorId: '',
          planing: {
            peripheralBusiness: '',
            trafficAround: '',
            surroundHospitals: '',
            schoolAround: '',
          },
          sellInfo: {
            developerId: 0,
            developerName: '',
            floorSpace: 0,
            greeningRate: 0,
            constructionArea: '',
            houseHoldsNum: 0,
            property: '',
            volume: 0,
          },
        },
        buildingInfoFormRules: {
          openingQuotation: [
            {
              required: true,
              message: '请选择开盘时间',
              trigger: 'change',
            },
          ],
          renovationCondition: [
            {
              required: true,
              message: '请输入装修情况',
              trigger: 'blur',
            },
          ],
          estateStatus: [
            {
              required: true,
              message: '地产状态不能为空',
              trigger: 'change',
            },
          ],
          propertyType: [
            {
              required: true,
              message: '请输入物业类型',
              trigger: 'blur',
            },
          ],
          buildingCategory: [
            {
              required: true,
              message: '请输入建筑类别',
              trigger: 'blur',
            },
          ],
          salesAddress: [
            {
              required: true,
              message: '请输入售楼地址',
              trigger: 'blur',
            },
          ],
          preSaleCertificate: [
            {
              required: true,
              message: '请输入预售证',
              trigger: 'blur',
            },
          ],
          address: [
            {
              required: true,
              message: '请输入项目地址',
              trigger: 'blur',
            },
          ],
          floorName: [
            {
              required: true,
              message: '请输入地产名称',
              trigger: 'blur',
            },
          ],
          floorId: [
            {
              required: true,
              message: '请输入地产ID',
              trigger: 'blur',
            },
          ],
          peripheralBusiness: [
            {
              required: true,
              message: '请输入周边商业',
              trigger: 'blur',
            },
          ],
          trafficAround: [
            {
              required: true,
              message: '请输入周边交通',
              trigger: 'blur',
            },
          ],
          surroundHospitals: [
            {
              required: true,
              message: '请输入周边医院',
              trigger: 'blur',
            },
          ],
          schoolAround: [
            {
              required: true,
              message: '请输入周边学校',
              trigger: 'blur',
            },
          ],
          developerId: [
            {
              required: true,
              message: '请输入开放商ID',
              trigger: 'blur',
            },
          ],
          developerName: [
            {
              required: true,
              message: '请输入开发商',
              trigger: 'blur',
            },
          ],
          floorSpace: [
            {
              required: true,
              message: '请输入建筑面积',
              trigger: 'blur',
            },
          ],
          greeningRate: [
            {
              required: true,
              message: '请输入绿化率',
              trigger: 'blur',
            },
          ],
          constructionArea: [
            {
              required: true,
              message: '请输入占地面积',
              trigger: 'blur',
            },
          ],
          houseHoldsNum: [
            {
              required: true,
              message: '请输入户数',
              trigger: 'blur',
            },
          ],
          property: [
            {
              required: true,
              message: '请输入产权',
              trigger: 'blur',
            },
          ],
          volume: [
            {
              required: true,
              message: '请输入容积数',
              trigger: 'blur',
            },
          ],
        },
        estateStatusOptions: [
          {
            label: '未开售',
            value: 0,
          },
          {
            label: '销售中',
            value: 1,
          },
          {
            label: '已售罄',
            value: 2,
          },
        ],
      }
    },
    created() {},
    mounted() {},
    methods: {
      createBuildingInfo() {
        this.$refs['buildingInfoForm'].validate((valid) => {
          if (valid) {
            // this.temp.id = parseInt(Math.random() * 100) + 1024 // mock a id
            // this.temp.author = 'vue-element-admin'
            this.formatFormData.base.openingQuotation =
              this.buildingInfoFormData.openingQuotation
            this.formatFormData.base.renovationCondition =
              this.buildingInfoFormData.renovationCondition
            this.formatFormData.base.propertyType =
              this.buildingInfoFormData.propertyType
            this.formatFormData.base.buildingCategory =
              this.buildingInfoFormData.buildingCategory
            this.formatFormData.base.salesAddress =
              this.buildingInfoFormData.salesAddress
            this.formatFormData.base.preSaleCertificate =
              this.buildingInfoFormData.preSaleCertificate
            this.formatFormData.base.address = this.buildingInfoFormData.address
            this.formatFormData.estateStatus =
              this.buildingInfoFormData.estateStatus
            this.formatFormData.floorId = this.buildingInfoFormData.floorId
            this.formatFormData.floorName = this.buildingInfoFormData.floorName
            this.formatFormData.planing.peripheralBusiness =
              this.buildingInfoFormData.peripheralBusiness
            this.formatFormData.planing.trafficAround =
              this.buildingInfoFormData.trafficAround
            this.formatFormData.planing.surroundHospitals =
              this.buildingInfoFormData.surroundHospitals
            this.formatFormData.planing.schoolAround =
              this.buildingInfoFormData.schoolAround
            this.formatFormData.sellInfo.developerId =
              this.buildingInfoFormData.developerId
            this.formatFormData.sellInfo.developerName =
              this.buildingInfoFormData.developerName
            this.formatFormData.sellInfo.floorSpace = Number()
            this.buildingInfoFormData.floorSpace
            this.formatFormData.sellInfo.greeningRate = Number()
            this.buildingInfoFormData.greeningRate
            this.formatFormData.sellInfo.constructionArea = Number(
              this.buildingInfoFormData.constructionArea
            )
            this.formatFormData.sellInfo.houseHoldsNum = Number(
              this.buildingInfoFormData.houseHoldsNum
            )
            this.formatFormData.sellInfo.property =
              this.buildingInfoFormData.property
            this.formatFormData.sellInfo.volume = Number(
              this.buildingInfoFormData.volume
            )

            createBuilding(this.formatFormData).then(() => {
              this.$notify({
                title: 'Success',
                message: 'Created Successfully',
                type: 'success',
                duration: 2000,
              })
            })
          }
        })
      },
      onOpen() {},
      resetForm() {
        this.$refs['buildingInfoForm'].resetFields()
      },
      // close() {
      //   // this.$emit('update:visible', false)
      // },
    },
  }
</script>
<style lang="scss" scoped>
  .card-form {
    margin-top: 5px;
    border: 1px solid #efefef;
    border-radius: 10px;
  }
  .btn {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
</style>

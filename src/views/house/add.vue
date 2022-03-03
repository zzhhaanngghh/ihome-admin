<template>
  <div class="suggest-container">
    <el-form
      ref="houseInfoForm"
      :model="houseInfoFormData"
      :rules="houseInfoFormRules"
      size="medium"
      label-width="100px"
      label-position="right"
    >
      <el-card class="card-form" shadow="hover">
        <el-divider>基本信息</el-divider>
        <el-col :span="12">
          <el-form-item label="地产名称" prop="building">
            <el-input
              v-model.trim="houseInfoFormData.estateName"
              placeholder="请输入地产名称"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目名称" prop="projectName">
            <el-input
              v-model.trim="houseInfoFormData.projectName"
              placeholder="请输入项目名称"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="住址" prop="address">
            <el-input
              v-model.trim="houseInfoFormData.address"
              placeholder="请输入住址"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="楼栋" prop="building">
            <el-input
              v-model.trim="houseInfoFormData.building"
              placeholder="请输入楼栋"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="房产ID" prop="estateId">
            <el-input
              v-model.trim="houseInfoFormData.estateId"
              placeholder="请输入房产ID"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="房型" prop="estateType">
            <el-input
              v-model.trim="houseInfoFormData.estateType"
              placeholder="请输入房型"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="房号" prop="num">
            <el-input
              v-model.trim="houseInfoFormData.num"
              placeholder="请输入房号"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单元" prop="unit">
            <el-input
              v-model.trim="houseInfoFormData.unit"
              placeholder="请输入单元"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-card>
      <el-form-item class="btn">
        <el-button type="primary" @click="createHouse()">立即创建</el-button>
        <el-button @click="resetForm()">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
  import { createHouseInfo } from '@/api/house'

  export default {
    name: 'Add',
    data() {
      return {
        houseInfoFormData: {
          building: 0,
          projectName: '',
          address: '',
          estateName: '',
          estateId: '',
          estateType: '',
          num: 0,
          unit: 0,
        },
        houseInfoFormRules: {
          building: [
            {
              required: true,
              message: '请输入地产名称',
              trigger: 'blur',
            },
          ],
          projectName: [
            {
              required: true,
              message: '请输入项目名称',
              trigger: 'blur',
            },
          ],
          address: [
            {
              required: true,
              message: '请输入住址',
              trigger: 'blur',
            },
          ],
          building: [
            {
              required: true,
              message: '请输入楼栋',
              trigger: 'blur',
            },
          ],
          estateId: [
            {
              required: true,
              message: '请输入房产ID',
              trigger: 'blur',
            },
          ],
          estateType: [
            {
              required: true,
              message: '请输入房型',
              trigger: 'blur',
            },
          ],
          num: [
            {
              required: true,
              message: '请输入房号',
              trigger: 'blur',
            },
          ],
          unit: [
            {
              required: true,
              message: '请输入单元',
              trigger: 'blur',
            },
          ],
        },
      }
    },
    created() {},
    mounted() {},
    methods: {
      createHouse() {
        this.$refs['houseInfoForm'].validate((valid) => {
          if (valid) {
            this.houseInfoFormData.unit = Number(this.houseInfoFormData.unit)
            this.houseInfoFormData.num = Number(this.houseInfoFormData.num)
            this.houseInfoFormData.building = Number(
              this.houseInfoFormData.building
            )
            createHouseInfo(this.houseInfoFormData).then(() => {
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
      resetForm() {
        this.$refs['houseInfoForm'].resetFields()
      },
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

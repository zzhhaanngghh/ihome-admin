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
          <el-form-item label="地产名称" prop="estateName">
            <el-input
              v-model.trim="houseInfoFormData.estateName"
              placeholder="请输入地产名称"
              clearable
              :style="{ width: '100%' }"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="销售状态" prop="saleStatus">
            <el-radio-group
              v-model.trim="houseInfoFormData.saleStatus"
              size="medium"
            >
              <el-radio
                v-for="(item, index) in saleStatusOptions"
                :key="index"
                :label="item.value"
                :disabled="item.disabled"
              >
                {{ item.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目名称" prop="projectName">
            <el-select
              v-model.trim="houseInfoFormData.projectName"
              placeholder="请选择项目名称"
              clearable
              :style="{ width: '100%' }"
            >
              <div v-for="(item, index) in optionProject" :key="index">
                <el-option
                  :label="item.projectName"
                  :value="item.projectName"
                ></el-option>
              </div>
            </el-select>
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
        <el-col :span="6">
          <el-form-item label="房型" prop="estateType">
            <el-select
              v-model.trim="houseInfoFormData.estateType"
              placeholder="请选择房型"
              clearable
              :style="{ width: '100%' }"
            >
              <div v-for="(item, index) in optionHouseType" :key="index">
                <el-option
                  :label="item.typeName"
                  :value="item.typeName"
                ></el-option>
              </div>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="楼栋" prop="building">
            <el-input-number
              v-model.trim="houseInfoFormData.building"
              placeholder="请输入楼栋"
              clearable
              :min="0"
              :style="{ width: '100%' }"
            ></el-input-number>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="房号" prop="num">
            <el-input-number
              v-model.trim="houseInfoFormData.num"
              placeholder="请输入房号"
              clearable
              :style="{ width: '100%' }"
            ></el-input-number>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="单元" prop="unit">
            <el-input-number
              v-model.trim="houseInfoFormData.unit"
              placeholder="请输入单元"
              clearable
              :min="0"
              :max="100"
              :style="{ width: '100%' }"
            ></el-input-number>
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
  import { getProjectList } from '@/api/project'
  import { getHouseType } from '@/api/tag'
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
          saleStatus: 1,
        },
        houseInfoFormRules: {
          estateName: [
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
        saleStatusOptions: [
          {
            label: '未售',
            value: 1,
          },
          {
            label: '在售',
            value: 2,
          },
          {
            label: '已售',
            value: 3,
          },
        ],
        optionProject: [],
        optionHouseType: [],
      }
    },
    created() {
      this.getDefaultData()
    },
    mounted() {},
    methods: {
      async getDefaultData() {
        const { data } = await getProjectList()
        this.optionProject = data.body
        const { data: res } = await getHouseType()
        this.optionHouseType = res.body
      },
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

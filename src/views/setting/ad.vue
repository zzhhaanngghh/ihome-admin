<template>
  <div class="container">
    <el-card shadow="hover" class="card">
      <el-divider content-position="left">首页广告位配置</el-divider>
      <!-- <div class="ad-banner"> -->
      <el-row type="flex" class="row-bg" justify="space-around">
        <el-col :span="8">
          <div class="grid-content bg-purple">
            <el-input
              v-model="link1"
              placeholder="请输入外链1"
              clearable
              prefix-icon="el-icon-link"
              :style="{ width: '100%' }"
            ></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content bg-purple-light">
            <el-upload
              ref="field111"
              :file-list="field111fileList"
              :action="field111Action"
              :auto-upload="false"
              :before-upload="field111BeforeUpload"
            >
              <el-button size="small" type="primary" icon="el-icon-upload">
                点击上传
              </el-button>
            </el-upload>
          </div>
        </el-col>
      </el-row>
      <el-row type="flex" class="row-bg" justify="space-around">
        <el-col :span="8">
          <div class="grid-content bg-purple">
            <el-input
              v-model="link2"
              placeholder="请输入外链2"
              clearable
              prefix-icon="el-icon-link"
              :style="{ width: '100%' }"
            ></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content bg-purple-light">
            <el-upload
              ref="field111"
              :file-list="field111fileList"
              :action="field111Action"
              :auto-upload="false"
              :before-upload="field111BeforeUpload"
            >
              <el-button size="small" type="primary" icon="el-icon-upload">
                点击上传
              </el-button>
            </el-upload>
          </div>
        </el-col>
      </el-row>
      <el-row type="flex" class="row-bg" justify="space-around">
        <el-col :span="8">
          <div class="grid-content bg-purple">
            <el-input
              v-model="link3"
              placeholder="请输入外链3"
              clearable
              prefix-icon="el-icon-link"
              :style="{ width: '100%' }"
            ></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content bg-purple-light">
            <el-upload
              ref="field111"
              :file-list="field111fileList"
              :action="field111Action"
              :auto-upload="false"
              :before-upload="field111BeforeUpload"
            >
              <el-button size="small" type="primary" icon="el-icon-upload">
                点击上传
              </el-button>
            </el-upload>
          </div>
        </el-col>
      </el-row>
      <el-row type="flex" class="row-bg" justify="space-around">
        <el-col :span="8">
          <div class="grid-content bg-purple">
            <el-input
              v-model="link4"
              placeholder="请输入外链4"
              clearable
              prefix-icon="el-icon-link"
              :style="{ width: '100%' }"
            ></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content bg-purple-light">
            <el-upload
              ref="field111"
              :file-list="field111fileList"
              :action="field111Action"
              :auto-upload="false"
              :before-upload="field111BeforeUpload"
            >
              <el-button size="small" type="primary" icon="el-icon-upload">
                点击上传
              </el-button>
            </el-upload>
          </div>
        </el-col>
      </el-row>
      <el-row type="flex" class="row-bg" justify="space-around">
        <el-col :span="8">
          <div class="grid-content bg-purple">
            <el-input
              v-model="link5"
              placeholder="请输入外链5"
              clearable
              prefix-icon="el-icon-link"
              :style="{ width: '100%' }"
            ></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content bg-purple-light">
            <el-upload
              ref="field111"
              :file-list="field111fileList"
              :action="field111Action"
              :auto-upload="false"
              :before-upload="field111BeforeUpload"
            >
              <el-button size="small" type="primary" icon="el-icon-upload">
                点击上传
              </el-button>
            </el-upload>
          </div>
        </el-col>
      </el-row>
      <el-row type="flex" class="row-bg" justify="space-around">
        <el-col :span="8">
          <div class="grid-content bg-purple">
            <el-input
              v-model="link6"
              placeholder="请输入外链6"
              clearable
              prefix-icon="el-icon-link"
              :style="{ width: '100%' }"
            ></el-input>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content bg-purple-light">
            <el-upload
              ref="field111"
              :file-list="field111fileList"
              :action="field111Action"
              :auto-upload="false"
              :before-upload="field111BeforeUpload"
            >
              <el-button size="small" type="primary" icon="el-icon-upload">
                点击上传
              </el-button>
            </el-upload>
          </div>
        </el-col>
      </el-row>
      <!-- </div> -->
    </el-card>
    <!-- <el-card shadow="hover" class="card">
      <el-divider content-position="left">产品价值观等配置</el-divider>
      <el-form
        ref="ruleForm"
        :model="ruleForm"
        :rules="rules"
        label-width="100px"
        class="demo-ruleForm"
      >
        <el-form-item label="平台信息ID" prop="baseId" required>
          <el-input v-model.trim="ruleForm.baseId"></el-input>
        </el-form-item>

        <el-form-item label="使命" prop="productMission" required="">
          <el-input
            v-model.trim="ruleForm.productMission"
            type="textarea"
          ></el-input>
        </el-form-item>
        <el-form-item label="价值" prop="values" required>
          <el-input v-model.trim="ruleForm.values" type="textarea"></el-input>
        </el-form-item>
        <el-form-item label="愿景" prop="vision" required>
          <el-input v-model.trim="ruleForm.vision" type="textarea"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm('ruleForm')">
            配置
          </el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card> -->
  </div>
</template>
<script>
  import { getInfo, setInfo } from '@/api/info'
  export default {
    name: 'Ad',
    data() {
      return {
        show: true,
        link1: '',
        link2: '',
        link3: '',
        link4: '',
        link5: '',
        link6: '',
        ruleForm: {
          baseId: '',
          productMission: '',
          values: '',
          vision: '',
        },
        rules: {
          baseId: [
            { required: true, message: '请输入平台ID', trigger: 'blur' },
          ],
          productMission: [
            { required: true, message: '请输入产品使命', trigger: 'blur' },
          ],
          values: [
            { required: true, message: '请输入产品价值', trigger: 'blur' },
          ],
          vision: [
            { required: true, message: '请输入产品愿景', trigger: 'blur' },
          ],
        },
      }
    },
    created() {},
    mounted() {},
    methods: {
      submitForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            setInfo(this.ruleForm).then(() => {
              this.$notify({
                title: 'Success',
                message: 'Created Successfully',
                type: 'success',
                duration: 2000,
              })
            })
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      resetForm(formName) {
        this.$refs[formName].resetFields()
      },
    },
  }
</script>
<style lang="scss" scoped>
  .ad-banner {
    display: block;
    overflow: auto;
  }
  .row-bg {
    padding: 10px 0;
    background-color: #f9fafc;
  }
  .card {
    border-radius: 20px;
    transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
  }
</style>

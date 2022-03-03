<template>
  <div class="list-container">
    <el-card>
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
      <!-- </div> -->
    </el-card>
  </div>
</template>
<script>
  export default {
    name: 'Ad',
    data() {
      return { show: true, link1: '' }
    },
    created() {},
    mounted() {},
    methods: {},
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
</style>
